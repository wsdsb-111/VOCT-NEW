"use strict";

const { Worker, isMainThread, parentPort, workerData } = require("node:worker_threads");
const { normalizeProviderUsage } = require("../providers/usage-normalization");
const { projectPairMemoryMetrics, projectMemoryBudgetPlan, projectMemoryTokenMetrics, projectContextDiagnostics, projectMemoryAttemptDiagnostics } = require("../memory-system/player-memory-diagnostics");

const DURABLE_ORIGINS = new Set(["finalization", "recovery", "legacy_recompression", "letter_finalization", "other"]);
const DURABLE_SCOPE_HASH_FIELDS = ["ownerScopeHash", "campaignScopeHash", "endpointHash", "effectiveParameterHash", "policyHash"];
const DURABLE_HASH_PATTERN = /^[a-f0-9]{64}$/i;
const DURABLE_ATTEMPT_ID_PATTERN = /^[a-f0-9]{8}-[a-f0-9]{4}-[1-8][a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i;

function projectProviderUsage(usage) {
  if (!usage || typeof usage !== "object") return null;
  const nativeFields = ["inputTokens", "outputTokens", "cachedInputTokens", "cacheMissTokens", "reasoningTokens", "totalTokens"];
  const safeCount = value => Number.isSafeInteger(value) && value >= 0 ? value : null;
  const provenance = usage.provenance || {};
  return {
    native: Object.fromEntries(nativeFields.map(key => [key, safeCount(usage.native?.[key])])),
    estimated: Object.fromEntries(["inputTokens", "outputTokens"].map(key => [key, safeCount(usage.estimated?.[key])])),
    provenance: {
      status: ["REPORTED", "PARTIAL", "NOT_REPORTED", "UNKNOWN", "INCONSISTENT"].includes(provenance.status) ? provenance.status : "UNKNOWN",
      cacheStatus: ["REPORTED_ZERO", "REPORTED_POSITIVE", "NOT_REPORTED", "INCONSISTENT"].includes(provenance.cacheStatus) ? provenance.cacheStatus : "NOT_REPORTED",
      ...(provenance.providerUsageShape === "gemini_metadata" ? {
        providerUsageShape: "gemini_metadata",
        fieldSources: Object.fromEntries([...nativeFields, "toolUsePromptTokens"].map(key => [key,
          ["PROVIDER_REPORTED", "NOT_REPORTED", "INVALID", "DERIVED"].includes(provenance.fieldSources?.[key]) ? provenance.fieldSources[key] : "NOT_REPORTED"])),
        providerComponents: { toolUsePromptTokens: safeCount(provenance.providerComponents?.toolUsePromptTokens) },
        accountingStatus: ["RECONCILED", "UNRECONCILED", "INCONSISTENT", "UNKNOWN"].includes(provenance.accountingStatus) ? provenance.accountingStatus : "UNKNOWN",
        derived: { cacheMissTokens: safeCount(provenance.derived?.cacheMissTokens) },
        inconsistentFields: Array.isArray(provenance.inconsistentFields) ? provenance.inconsistentFields.filter(key => [...nativeFields, "toolUsePromptTokens"].includes(key)) : []
      } : {})
    }
  };
}

function projectDurableTrace(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const projected = {
    durableAttemptId: typeof value.durableAttemptId === "string" && DURABLE_ATTEMPT_ID_PATTERN.test(value.durableAttemptId) ? value.durableAttemptId.toLowerCase() : null,
    origin: DURABLE_ORIGINS.has(value.origin) ? value.origin : "UNKNOWN",
    inputReported: value.inputReported === true,
    hitReported: value.hitReported === true,
    missReported: value.missReported === true,
    outputReported: value.outputReported === true
  };
  for (const field of DURABLE_SCOPE_HASH_FIELDS) {
    projected[field] = typeof value[field] === "string" && DURABLE_HASH_PATTERN.test(value[field]) ? value[field].toLowerCase() : null;
  }
  return projected;
}

function buildDurableComparisonKey(entry) {
  if (entry?.requestType !== "memory4_durable") return null;
  const trace = entry.durableTrace;
  if (!trace || !DURABLE_SCOPE_HASH_FIELDS.every((field) => typeof trace[field] === "string" && DURABLE_HASH_PATTERN.test(trace[field]))) return null;
  return JSON.stringify([entry.requestType, entry.providerType, entry.model, ...DURABLE_SCOPE_HASH_FIELDS.map((field) => trace[field].toLowerCase())]);
}

function buildDurableBaseKey(entry) {
  return JSON.stringify([entry?.requestType, entry?.providerType, entry?.model]);
}

function compareExactPromptBlocks(entry, previousEntry) {
  if (!previousEntry) return { status: "no_same_scope_predecessor", firstChangedBlock: null };
  const currentBlocks = Array.isArray(entry?.blocks) ? entry.blocks : null;
  const previousBlocks = Array.isArray(previousEntry?.blocks) ? previousEntry.blocks : null;
  if (!currentBlocks || !previousBlocks || currentBlocks.length === 0 || previousBlocks.length === 0) {
    return { status: "unknown_fingerprints", firstChangedBlock: null };
  }
  const maxLength = Math.max(currentBlocks.length, previousBlocks.length);
  for (let index = 0; index < maxLength; index++) {
    const current = currentBlocks[index];
    const previous = previousBlocks[index];
    if (!current || !previous) return { status: "changed", firstChangedBlock: { id: current?.id || null, position: index } };
    if (typeof current.fingerprint !== "string" || !current.fingerprint || typeof previous.fingerprint !== "string" || !previous.fingerprint) {
      return { status: "unknown_fingerprints", firstChangedBlock: null };
    }
    if (current.id !== previous.id || current.fingerprint !== previous.fingerprint) {
      return { status: "changed", firstChangedBlock: { id: current.id || null, position: index } };
    }
  }
  return { status: "unchanged", firstChangedBlock: null };
}

function createUsageAnalytics({ fs, dataDir, analyticsFile, retention, createPromptFingerprint }) {
  const fs$1 = fs;
  const VOTC_DATA_DIR = dataDir;
  const VOTC_USAGE_ANALYTICS_FILE = analyticsFile;
  const diagnosticsPath = require("node:path").join(dataDir, "provider-diagnostics.jsonl");
  const reportRevision = () => {
    try {
      return [analyticsFile, diagnosticsPath].map(file => {
        try {
          const stat = fs$1.statSync(file, { bigint: true });
          return [stat.ino, stat.size, stat.mtimeNs, stat.ctimeNs].join(":");
        } catch (error) {
          if (error.code !== "ENOENT") throw error;
          return "-";
        }
      }).join("|");
    } catch {
      return null;
    }
  };
  const usageAnalyticsRetention = retention;
  class UsageAnalytics {
    constructor() {
      this.maxUsageEntries = usageAnalyticsRetention.DEFAULT_MAX_USAGE_ENTRIES;
      this.maxDiagnosticEntries = usageAnalyticsRetention.DEFAULT_MAX_DIAGNOSTIC_ENTRIES;
    }
    read() {
      try {
        if (!fs$1.existsSync(VOTC_USAGE_ANALYTICS_FILE)) return { version: 1, entries: [] };
        const data = JSON.parse(fs$1.readFileSync(VOTC_USAGE_ANALYTICS_FILE, "utf-8"));
        return Array.isArray(data?.entries) ? data : { version: 1, entries: [] };
      } catch (error) {
        console.warn("[UsageAnalytics] Failed to read analytics:", error);
        return { version: 1, entries: [] };
      }
    }
    write(data) {
      try {
        fs$1.mkdirSync(VOTC_DATA_DIR, { recursive: true });
        fs$1.writeFileSync(VOTC_USAGE_ANALYTICS_FILE, JSON.stringify(data, null, 2), "utf-8");
      } catch (error) {
        console.warn("[UsageAnalytics] Failed to save analytics:", error);
      }
    }
    record(metadata, usage) {
      usage = normalizeProviderUsage(usage);
      const promptTokens = Number(usage?.prompt_tokens) || 0;
      const completionTokens = Number(usage?.completion_tokens) || 0;
      const estimatedPromptTokens = Number(metadata?.estimatedPromptTokens) || 0;
      const cacheHitTokens = usage?.prompt_cache_hit_tokens == null ? null : Number(usage.prompt_cache_hit_tokens);
      const cacheMissTokens = usage?.prompt_cache_miss_tokens == null ? null : Number(usage.prompt_cache_miss_tokens);
      const reasoningTokens = Number(usage?.reasoning_tokens ?? usage?.completion_tokens_details?.reasoning_tokens) || 0;
      const visibleCompletionTokens = Number(usage?.visible_completion_tokens) || Math.max(0, completionTokens - reasoningTokens);
      const entry = {
        timestamp: (/* @__PURE__ */ new Date()).toISOString(),
        requestType: metadata?.requestType || "unknown",
        engineVersion: metadata?.engineVersion || null,
        proposalId: metadata?.proposalId || null,
        messageId: metadata?.messageId ?? null,
        mode: metadata?.mode || null,
        origin: metadata?.origin || null,
        providerType: metadata?.providerType || "unknown",
        generationStatus: ["COMPLETE", "TRUNCATED", "FILTERED", "REFUSED", "TOOL_CALLS", "CANCELLED", "ERROR", "PARTIAL", "UNKNOWN"].includes(metadata?.generationStatus) ? metadata.generationStatus : null,
        providerFinish: ["STOP", "LENGTH", "FILTERED", "TOOL_CALLS", "REFUSAL", "CANCELLED", "ERROR", "UNKNOWN"].includes(metadata?.providerFinish) ? metadata.providerFinish : null,
        providerAttemptCount: Number.isSafeInteger(metadata?.providerAttemptCount) && metadata.providerAttemptCount >= 0 ? metadata.providerAttemptCount : null,
        providerUsage: projectProviderUsage(metadata?.providerUsage),
        model: metadata?.model || "unknown",
        character: metadata?.character || null,
        characterId: Number.isFinite(Number(metadata?.characterId)) ? Number(metadata.characterId) : null,
        conversationId: typeof metadata?.conversationId === "string" ? metadata.conversationId : null,
        actionTrigger: metadata?.actionTrigger || null,
        actionOutcome: metadata?.actionOutcome || null,
        actionCandidateReasons: Array.isArray(metadata?.actionCandidateReasons) ? metadata.actionCandidateReasons : [],
        actionFinishReason: metadata?.actionFinishReason || null,
        selectedActionIds: Array.isArray(metadata?.selectedActionIds) ? metadata.selectedActionIds : [],
        executedActionIds: Array.isArray(metadata?.executedActionIds) ? metadata.executedActionIds : [],
        pendingActionIds: Array.isArray(metadata?.pendingActionIds) ? metadata.pendingActionIds : [],
        failedActionIds: Array.isArray(metadata?.failedActionIds) ? metadata.failedActionIds : [],
        skipReason: metadata?.skipReason || null,
        traceId: metadata?.traceId || null,
        eventId: metadata?.eventId || null,
        actionId: metadata?.actionId || null,
        stage: metadata?.stage || null,
        outcome: metadata?.outcome || null,
        failureStage: metadata?.failureStage || null,
        failureReason: metadata?.failureReason || null,
        executionStatus: metadata?.executionStatus || null,
        invocationOrigin: metadata?.invocationOrigin || null,
        metric: metadata?.metric || null,
        metricValue: Number.isFinite(Number(metadata?.metricValue)) ? Number(metadata.metricValue) : null,
        actionStage: metadata?.actionStage || null,
        category: metadata?.category || metadata?.actionCategory || null,
        confidence: Number.isFinite(Number(metadata?.confidence)) ? Number(metadata.confidence) : null,
        turnEpoch: Number.isFinite(Number(metadata?.turnEpoch)) ? Number(metadata.turnEpoch) : null,
        memoryOutcome: metadata?.memoryOutcome || null,
        turnRecallReason: metadata?.turnRecallReason || null,
        turnRecallTokens: Number(metadata?.turnRecallTokens) || 0,
        turnRecallIntent: metadata?.turnRecallIntent === true,
        turnRecallSelected: metadata?.turnRecallSelected === true,
        turnRecallCacheHit: metadata?.turnRecallCacheHit === true,
        sessionTopicAnchorLocked: metadata?.sessionTopicAnchorLocked === true,
        queryFingerprint: metadata?.queryFingerprint || null,
        candidateCount: Number(metadata?.candidateCount) || 0,
        estimatedPromptTokens,
        schemaTokenEstimate: Number(metadata?.schemaTokenEstimate) || 0,
        schemaFingerprint: metadata?.schemaFingerprint || null,
        schemaCacheRole: metadata?.schemaCacheRole || null,
        actionSchemaDeliveryMode: metadata?.actionSchemaDeliveryMode || null,
        deepseekActionStablePrefixOptimization: metadata?.deepseekActionStablePrefixOptimization === true,
        stablePrefixApplied: metadata?.stablePrefixApplied === true,
        stablePrefixFailureReason: metadata?.stablePrefixFailureReason || null,
        actionBlockMetadataValid: metadata?.actionBlockMetadataValid === true,
        deepseekActionStateTransitionRecallOverlay: metadata?.deepseekActionStateTransitionRecallOverlay === true,
        overlayEnabled: metadata?.overlayEnabled === true,
        overlayApplied: metadata?.overlayApplied === true,
        overlayVersion: metadata?.overlayVersion || null,
        overlayTokenEstimate: Number(metadata?.overlayTokenEstimate) || 0,
        actionExperimentStage: metadata?.actionExperimentStage || null,
        actionRecallEvaluationStatus: metadata?.actionRecallEvaluationStatus || null,
        criticalActionDiagnostics: Array.isArray(metadata?.criticalActionDiagnostics) ? metadata.criticalActionDiagnostics.map((diagnostic) => ({
          actionId: diagnostic?.actionId || null,
          wasAvailable: diagnostic?.wasAvailable === true,
          validTargetCharacterIds: Array.isArray(diagnostic?.validTargetCharacterIds) ? diagnostic.validTargetCharacterIds.map(Number).filter(Number.isFinite) : [],
          sourceCharacterId: diagnostic?.sourceCharacterId != null && Number.isFinite(Number(diagnostic.sourceCharacterId)) ? Number(diagnostic.sourceCharacterId) : null,
          availabilityReason: diagnostic?.availabilityReason || null,
          selected: diagnostic?.selected === true,
          selectedTarget: diagnostic?.selectedTarget != null && Number.isFinite(Number(diagnostic.selectedTarget)) ? Number(diagnostic.selectedTarget) : null,
          validationResult: diagnostic?.validationResult || null,
          missCategory: diagnostic?.missCategory || null,
          groundTruthCategory: diagnostic?.groundTruthCategory || null
        })) : [],
        selectorVersion: metadata?.selectorVersion || null,
        catalogVersion: metadata?.catalogVersion || null,
        schemaVersion: metadata?.schemaVersion || null,
        stablePrefixHash: metadata?.stablePrefixHash || null,
        availableCatalogHash: metadata?.availableCatalogHash || null,
        p2ContextHash: metadata?.p2ContextHash || null,
        detectedDecisions: Number(metadata?.detectedDecisions) || 0,
        detected: Number(metadata?.detected) || 0,
        executed: Number(metadata?.executed) || 0,
        approvalPending: Number(metadata?.approvalPending) || 0,
        consentPending: Number(metadata?.consentPending) || 0,
        rejected: Number(metadata?.rejected) || 0,
        providerSerializedOrder: metadata?.providerSerializedOrder || null,
        estimatedSerializedPromptTokens: Number(metadata?.estimatedSerializedPromptTokens) || estimatedPromptTokens,
        promptTokens,
        promptEstimateRatio: promptTokens > 0 && estimatedPromptTokens > 0 ? promptTokens / estimatedPromptTokens : null,
        completionTokens,
        reasoningTokens,
        visibleCompletionTokens,
        totalTokens: Number(usage?.total_tokens) || promptTokens + completionTokens,
        isUsageRecord: !!usage && typeof usage === "object",
        usageEstimated: usage?.votc_estimated === true,
        cacheHitTokens: Number.isFinite(cacheHitTokens) ? cacheHitTokens : null,
        cacheMissTokens: Number.isFinite(cacheMissTokens) ? cacheMissTokens : null,
        historyStartPosition: Number.isFinite(Number(metadata?.historyStartPosition)) ? Number(metadata.historyStartPosition) : null,
        stablePrefixEndPosition: Number.isFinite(Number(metadata?.stablePrefixEndPosition)) ? Number(metadata.stablePrefixEndPosition) : null,
        stablePrefixTokens: Number(metadata?.stablePrefixTokens) || 0,
        dynamicSuffixTokens: Number(metadata?.dynamicSuffixTokens) || 0,
        memoryStableTokens: Number(metadata?.memoryStableTokens) || 0,
        memoryDirectTokens: Number(metadata?.memoryDirectTokens) || 0,
        memoryTopicTokens: Number(metadata?.memoryTopicTokens) || 0,
        memoryMentionedSnapshotTokens: Number(metadata?.memoryMentionedSnapshotTokens ?? metadata?.mentionedSnapshotTokens) || 0,
        mentionedSnapshotTokens: Number(metadata?.mentionedSnapshotTokens) || 0,
        memoryTurnRecallTokens: Number(metadata?.memoryTurnRecallTokens) || 0,
        turnRecallTokens: Number(metadata?.turnRecallTokens ?? metadata?.memoryTurnRecallTokens) || 0,
        thirdPartyEvidenceTokens: Number(metadata?.thirdPartyEvidenceTokens) || 0,
        totalMemoryTokens: Number(metadata?.totalMemoryTokens) || 0,
        worldStableTokens: Number(metadata?.worldStableTokens) || 0,
        worldTurnRecallTokens: Number(metadata?.worldTurnRecallTokens) || 0,
        worldlineTokens: Number(metadata?.worldlineTokens) || 0,
        ...(metadata?.requestType === "worldline_recall" ? Object.fromEntries([
          "supplementalCandidateCount", "supplementalSelectedCount", "supplementalTokens", "supplementalRevision",
          "canonConflictCount", "canonTemporalBlockedCount", "canonVisibilityBlockedCount",
          "canonBudgetBlockedCount", "canonRequiredTokens", "canonTokenBudget"
        ].map(key => [key, Number.isSafeInteger(metadata[key]) && metadata[key] >= 0 ? metadata[key] : null])) : {}),
        worldTurnRecallTrimmed: Number(metadata?.worldTurnRecallTrimmed) || 0,
        worldRetrievalMs: Number(metadata?.worldRetrievalMs) || 0,
        worldPolicyMs: Number(metadata?.worldPolicyMs) || 0,
        worldFormatMs: Number(metadata?.worldFormatMs) || 0,
        worldQueryIntent: metadata?.queryIntent || null,
        whereaboutsBlockedCount: Number(metadata?.whereaboutsBlockedCount) || 0,
        worldFactsRendered: Number(metadata?.worldFactsRendered) || 0,
        coveragePhase: metadata?.coveragePhase || null,
        coverageIntent: metadata?.coverageIntent || null,
        coverageHit: metadata?.coverageHit === undefined ? null : metadata.coverageHit === true,
        coverageMissingFields: Number(metadata?.coverageMissingFields) || 0,
        coverageRequestedFields: Array.isArray(metadata?.coverageRequestedFields) ? metadata.coverageRequestedFields.map(String).slice(0, 8) : [],
        coverageLaneCoverage: metadata?.coverageLaneCoverage && typeof metadata.coverageLaneCoverage === "object" ? Object.fromEntries(Object.entries(metadata.coverageLaneCoverage).slice(0, 12).map(([lane, value]) => [lane, {
          candidateCount: Number(value?.candidateCount) || 0, selectedCount: Number(value?.selectedCount) || 0, complete: value?.complete === true
        }])) : null,
        baselineFactCount: Number(metadata?.baselineFactCount) || 0,
        baselineTokens: Number(metadata?.baselineTokens) || 0,
        baselineLanes: metadata?.baselineLanes || null,
        baselineLaneCoverage: metadata?.baselineLaneCoverage && typeof metadata.baselineLaneCoverage === "object" ? Object.fromEntries(Object.entries(metadata.baselineLaneCoverage).slice(0, 12).map(([lane, value]) => [lane, {
          candidateCount: Number(value?.candidateCount) || 0, selectedCount: Number(value?.selectedCount) || 0, complete: value?.complete === true
        }])) : null,
        baselineTruncated: metadata?.baselineTruncated === true,
        patchCacheHit: metadata?.patchCacheHit === true,
        patchFactCount: Number(metadata?.patchFactCount) || 0,
        patchCandidateCount: Number(metadata?.patchCandidateCount) || 0,
        patchSelectedCount: Number(metadata?.patchSelectedCount) || 0,
        patchTruncated: metadata?.patchTruncated === true,
        patchTokens: Number(metadata?.patchTokens) || 0,
        patchFilteredCount: Number(metadata?.patchFilteredCount) || 0,
        patchSecretBlockedCount: Number(metadata?.patchSecretBlockedCount) || 0,
        worldFactsTrimmed: Number(metadata?.worldFactsTrimmed) || 0,
        memoryRecallMs: Number(metadata?.memoryRecallMs) || 0,
        entityRecallDiagnostics: metadata?.entityRecallDiagnostics && typeof metadata.entityRecallDiagnostics === "object" ? {
          explicitTargetEntityIds: Array.isArray(metadata.entityRecallDiagnostics.explicitTargetEntityIds) ? metadata.entityRecallDiagnostics.explicitTargetEntityIds.map(Number).filter(Number.isSafeInteger).slice(0, 32) : [],
          activeParticipantIds: Array.isArray(metadata.entityRecallDiagnostics.activeParticipantIds) ? metadata.entityRecallDiagnostics.activeParticipantIds.map(Number).filter(Number.isSafeInteger).slice(0, 32) : [],
          mentionedOutOfSceneIds: Array.isArray(metadata.entityRecallDiagnostics.mentionedOutOfSceneIds) ? metadata.entityRecallDiagnostics.mentionedOutOfSceneIds.map(Number).filter(Number.isSafeInteger).slice(0, 32) : [],
          entityTargetCandidateCount: Math.max(0, Number(metadata.entityRecallDiagnostics.entityTargetCandidateCount) || 0),
          entityTargetSelectedIds: Array.isArray(metadata.entityRecallDiagnostics.entityTargetSelectedIds) ? metadata.entityRecallDiagnostics.entityTargetSelectedIds.map(String).slice(0, 40) : [],
          legacyCandidateCount: Math.max(0, Number(metadata.entityRecallDiagnostics.legacyCandidateCount) || 0),
          legacyRejected: Object.fromEntries(["identity", "lexical", "topic", "budget", "stale", "forgotten"].map(key =>
            [key, Math.max(0, Number(metadata.entityRecallDiagnostics.legacyRejected?.[key]) || 0)])),
          memory4SelectedIds: Array.isArray(metadata.entityRecallDiagnostics.memory4SelectedIds) ? metadata.entityRecallDiagnostics.memory4SelectedIds.map(String).slice(0, 40) : []
        } : null,
        temporalDiagnostics: metadata?.temporalDiagnostics && typeof metadata.temporalDiagnostics === "object" ? {
          requested: metadata.temporalDiagnostics.requested === true,
          triggered: metadata.temporalDiagnostics.triggered === true,
          axis: String(metadata.temporalDiagnostics.axis || "none"),
          expression: typeof metadata.temporalDiagnostics.expression === "string" ? metadata.temporalDiagnostics.expression.slice(0, 80) : null,
          ownerId: Number.isSafeInteger(Number(metadata.temporalDiagnostics.ownerId)) ? Number(metadata.temporalDiagnostics.ownerId) : null,
          querySpeakerId: metadata.temporalDiagnostics.querySpeakerId != null && Number.isSafeInteger(Number(metadata.temporalDiagnostics.querySpeakerId)) ? Number(metadata.temporalDiagnostics.querySpeakerId) : null,
          directCounterpartIds: Array.isArray(metadata.temporalDiagnostics.directCounterpartIds) ? metadata.temporalDiagnostics.directCounterpartIds.map(Number).filter(Number.isSafeInteger).slice(0, 8) : [],
          currentGameDate: metadata.temporalDiagnostics.currentGameDate || null,
          targetGameYear: Number.isInteger(metadata.temporalDiagnostics.targetGameYear) ? metadata.temporalDiagnostics.targetGameYear : null,
          folderMemoryCount: Number(metadata.temporalDiagnostics.folderMemoryCount) || 0,
          campaignAcceptedCount: Number(metadata.temporalDiagnostics.campaignAcceptedCount) || 0,
          campaignRejectedCount: Number(metadata.temporalDiagnostics.campaignRejectedCount) || 0,
          legacyCampaignRejectedCount: Number(metadata.temporalDiagnostics.legacyCampaignRejectedCount) || 0,
          conversationTimeCandidates: Number(metadata.temporalDiagnostics.conversationTimeCandidates) || 0,
          eventTimeCandidates: Number(metadata.temporalDiagnostics.eventTimeCandidates) || 0,
          conversationHits: Number(metadata.temporalDiagnostics.conversationHits) || 0,
          eventHits: Number(metadata.temporalDiagnostics.eventHits) || 0,
          seenSuppressedCount: Number(metadata.temporalDiagnostics.seenSuppressedCount) || 0,
          budgetOmittedCount: Number(metadata.temporalDiagnostics.budgetOmittedCount) || 0,
          selectedCount: Number(metadata.temporalDiagnostics.selectedCount) || 0,
          selectedSummaryIds: Array.isArray(metadata.temporalDiagnostics.selectedSummaryIds) ? metadata.temporalDiagnostics.selectedSummaryIds.map(String).filter(Boolean).slice(0, 3) : []
        } : null,
        promptBuildMs: Number(metadata?.promptBuildMs) || 0,
        worldSharedCacheHit: metadata?.worldSharedCacheHit === true,
        worldSubjectiveCacheHit: metadata?.worldSubjectiveCacheHit === true,
        prefixFingerprint: metadata?.prefixFingerprint || null,
        globalStaticTokens: Number(metadata?.globalStaticTokens) || 0,
        conversationFrozenTokens: Number(metadata?.conversationFrozenTokens) || 0,
        responderFrozenTokens: Number(metadata?.responderFrozenTokens) || 0,
        stableKinshipTokens: Number(metadata?.stableKinshipTokens) || 0,
        actualStablePrefixTokens: Number(metadata?.actualStablePrefixTokens ?? metadata?.stablePrefixTokens) || 0,
        declaredStaticTokens: Number(metadata?.declaredStaticTokens ?? metadata?.staticTokens) || 0,
        dynamicTailTokens: Number(metadata?.dynamicTailTokens ?? metadata?.dynamicSuffixTokens) || 0,
        blocks: Array.isArray(metadata?.blocks) ? metadata.blocks.map((block, index) => ({
          id: block.id,
          label: block.label,
          type: block.type,
          position: Number.isFinite(Number(block.position)) ? Number(block.position) : index,
          tokens: Number(block.tokens) || 0,
          fingerprint: block.fingerprint || createPromptFingerprint(block.content),
          stable: block.stable === true,
          lifecycle: block.lifecycle || null
        })) : [],
        pairMemoryMetrics: projectPairMemoryMetrics(metadata?.pairMemoryMetrics),
        memoryAttemptDiagnostics: projectMemoryAttemptDiagnostics(metadata?.memoryAttemptDiagnostics),
        ...projectContextDiagnostics(metadata),
        memoryBudgetPlan: projectMemoryBudgetPlan(metadata?.memoryBudgetPlan),
        ...projectMemoryTokenMetrics(metadata)
      };
      if (entry.requestType === "memory4_durable") {
        entry.durableTrace = projectDurableTrace(metadata?.durableTrace);
      }
      const data = this.read();
      data.version = 4;
      data.entries.push(entry);
      data.entries = usageAnalyticsRetention.retainUsageAnalyticsEntries(data.entries, {
        maxUsageEntries: this.maxUsageEntries,
        maxDiagnosticEntries: this.maxDiagnosticEntries
      });
      this.write(data);
      console.log(`[UsageAnalytics] ${entry.requestType}: input=${entry.promptTokens || entry.estimatedPromptTokens}, hit=${entry.cacheHitTokens ?? "n/a"}, miss=${entry.cacheMissTokens ?? "n/a"}, output=${entry.completionTokens}`);
    }
    getReportForUi() {
      const revision = reportRevision();
      if (revision !== null && this.uiReport?.revision === revision) return Promise.resolve(this.uiReport.result);
      if (this.pendingUiReport) return this.pendingUiReport;
      this.pendingUiReport = this.buildUiReport(revision).finally(() => {
        this.pendingUiReport = null;
      });
      return this.pendingUiReport;
    }
    async buildUiReport(revision) {
      for (let attempt = 0; attempt < 2; attempt++) {
        const result = await new Promise((resolve, reject) => {
          const worker = new Worker(__filename, { workerData: { usageReport: true, dataDir, analyticsFile } });
          worker.once("message", resolve);
          worker.once("error", reject);
          worker.once("exit", () => reject(new Error("usage_report_worker_exited")));
        });
        const currentRevision = reportRevision();
        if (currentRevision === revision) {
          if (revision !== null) this.uiReport = { revision, result };
          return result;
        }
        revision = currentRevision;
      }
      throw new Error("usage_report_files_changed_during_read");
    }
    getReport() {
      let entries = this.read().entries;
      if (fs$1.existsSync(diagnosticsPath)) {
        try {
          const diagnostics = fs$1.readFileSync(diagnosticsPath, "utf8").split(/\r?\n/).filter(Boolean).flatMap(line => {
            try { return [JSON.parse(line)]; } catch (_) { return []; }
          });
          entries = require("./cache-usage-reconciliation").reconcileCacheUsage(entries, diagnostics);
        } catch (error) {
          console.warn("[UsageAnalytics] Cache evidence unavailable:", error.message);
        }
      }
      const groups = {};
      const add = (target, entry) => {
        target.requests += Math.max(1, Math.floor(Number(entry.requestCount) || 1));
        target.estimatedPromptTokens += entry.estimatedPromptTokens || 0;
        target.promptTokens += entry.promptTokens || 0;
        target.completionTokens += entry.completionTokens || 0;
        target.reasoningTokens += entry.reasoningTokens || 0;
        target.visibleCompletionTokens += entry.visibleCompletionTokens || 0;
        target.totalTokens += entry.totalTokens || 0;
        if (entry.cacheHitTokens != null) {
          target.cacheReportedRequests++;
          target.cacheHitTokens += entry.cacheHitTokens;
          target.cacheMissTokens += entry.cacheMissTokens || 0;
        }
      };
      const create = () => ({ requests: 0, estimatedPromptTokens: 0, promptTokens: 0, completionTokens: 0, reasoningTokens: 0, visibleCompletionTokens: 0, totalTokens: 0, cacheReportedRequests: 0, cacheHitTokens: 0, cacheMissTokens: 0 });
      const total = create();
      const diagnostics = { total: 0, actionSkipped: 0, byType: {} };
      const reconciliation = { aggregates: 0, requests: 0, totalTokens: 0 };
      const blockTotals = {};
      const missAttributionTotals = {};
      const changesSincePreviousTotals = {};
      const previousByRequest = /* @__PURE__ */ new Map();
      const lastDurableScopeByRequest = /* @__PURE__ */ new Map();
      const recentWithAttribution = [];
      const structuredSchemas = { requests: 0, schemaTokenEstimate: 0, byCacheRole: {}, bySerializedOrder: {} };
      const actionOutcomes = {
        evaluated: 0,
        noAvailableAction: 0,
        emptyResponse: 0,
        invalidResponse: 0,
        noActionSelected: 0,
        withSelection: 0,
        executed: 0,
        pendingApproval: 0,
        failed: 0,
        selectedActionIds: {},
        outcomes: {}
      };
      const actionPipeline = { candidateEvents: 0, semanticResolved: 0, semanticRejected: 0, localActions: 0, providerCalls: 0, executedActions: 0, modelExecutedActions: 0, emptyProviderResponses: 0 };
      const criticalActionRecall = { requests: 0, observations: 0, available: 0, selected: 0, unassessedAvailableNotSelected: 0, byAction: {}, byAvailabilityReason: {}, byValidationResult: {}, byMissCategory: {}, recent: [] };
      const actionExperiments = { stages: {}, overlayRequested: 0, overlayApplied: 0, stablePrefixRequested: 0, stablePrefixApplied: 0, stablePrefixFailures: {} };
      const memoryRecall = { requests: 0, intentTriggered: 0, selected: 0, empty: 0, cacheHits: 0, skippedContextPressure: 0, tokens: 0, candidateCount: 0, sessionTopicAnchorLocked: 0, reasons: {} };
      for (const entry of entries) {
        const isUsageRecord = usageAnalyticsRetention.isUsageEntry(entry);
        const isActionOutcome = entry.requestType === "action_outcome";
        if (entry.requestType === "action_decision_trace" && entry.stage === "candidate" && entry.outcome === "pass") actionPipeline.candidateEvents++;
        if (entry.requestType === "action_decision_trace" && entry.stage === "semantic" && entry.outcome === "resolved") actionPipeline.semanticResolved++;
        if (entry.requestType === "action_decision_trace" && entry.stage === "semantic" && entry.outcome === "rejected") actionPipeline.semanticRejected++;
        if (entry.requestType === "action_pipeline" && entry.stage === "provider" && entry.outcome === "called") actionPipeline.providerCalls++;
        if (entry.requestType === "memory_recall") {
          memoryRecall.requests++;
          if (entry.turnRecallReason) memoryRecall.reasons[entry.turnRecallReason] = (memoryRecall.reasons[entry.turnRecallReason] || 0) + 1;
          if (entry.turnRecallIntent) memoryRecall.intentTriggered++;
          if (entry.turnRecallSelected) memoryRecall.selected++;
          if (entry.turnRecallIntent && !entry.turnRecallSelected) memoryRecall.empty++;
          if (entry.turnRecallCacheHit) memoryRecall.cacheHits++;
          if (entry.memoryOutcome === "skipped_context_pressure") memoryRecall.skippedContextPressure++;
          if (entry.sessionTopicAnchorLocked) memoryRecall.sessionTopicAnchorLocked++;
          memoryRecall.tokens += Number(entry.turnRecallTokens) || 0;
          memoryRecall.candidateCount += Number(entry.candidateCount) || 0;
        }
        if (entry.requestType === "action_recall_diagnostic") {
          criticalActionRecall.requests++;
          for (const diagnostic of entry.criticalActionDiagnostics || []) {
            if (!diagnostic.actionId) continue;
            criticalActionRecall.observations++;
            if (diagnostic.wasAvailable) criticalActionRecall.available++;
            if (diagnostic.selected) criticalActionRecall.selected++;
            if (diagnostic.wasAvailable && !diagnostic.selected && !diagnostic.groundTruthCategory) criticalActionRecall.unassessedAvailableNotSelected++;
            if (!criticalActionRecall.byAction[diagnostic.actionId]) criticalActionRecall.byAction[diagnostic.actionId] = { observations: 0, available: 0, selected: 0, effectFailed: 0, pendingApproval: 0 };
            const action = criticalActionRecall.byAction[diagnostic.actionId];
            action.observations++;
            if (diagnostic.wasAvailable) action.available++;
            if (diagnostic.selected) action.selected++;
            if (diagnostic.validationResult === "EFFECT_FAILED") action.effectFailed++;
            if (diagnostic.validationResult === "PENDING_APPROVAL") action.pendingApproval++;
            const availabilityReason = diagnostic.availabilityReason || "UNKNOWN";
            const validationResult = diagnostic.validationResult || "UNKNOWN";
            criticalActionRecall.byAvailabilityReason[availabilityReason] = (criticalActionRecall.byAvailabilityReason[availabilityReason] || 0) + 1;
            criticalActionRecall.byValidationResult[validationResult] = (criticalActionRecall.byValidationResult[validationResult] || 0) + 1;
            if (diagnostic.missCategory) criticalActionRecall.byMissCategory[diagnostic.missCategory] = (criticalActionRecall.byMissCategory[diagnostic.missCategory] || 0) + 1;
            criticalActionRecall.recent.push({ timestamp: entry.timestamp, evaluationStatus: entry.actionRecallEvaluationStatus, experimentStage: entry.actionExperimentStage, ...diagnostic });
          }
        }
        if (isUsageRecord) {
          add(total, entry);
          if (entry.requestType === "action" && entry.actionExperimentStage) {
            const stage = entry.actionExperimentStage || "UNLABELED";
            if (!actionExperiments.stages[stage]) actionExperiments.stages[stage] = { requests: 0, cacheReportedRequests: 0, cacheHitTokens: 0, cacheMissTokens: 0, promptTokens: 0 };
            const stageMetrics = actionExperiments.stages[stage];
            stageMetrics.requests++;
            stageMetrics.promptTokens += entry.promptTokens || entry.estimatedPromptTokens || 0;
            if (entry.cacheHitTokens != null) {
              stageMetrics.cacheReportedRequests++;
              stageMetrics.cacheHitTokens += entry.cacheHitTokens || 0;
              stageMetrics.cacheMissTokens += entry.cacheMissTokens || 0;
            }
            if (entry.overlayEnabled) actionExperiments.overlayRequested++;
            if (entry.overlayApplied) actionExperiments.overlayApplied++;
            if (entry.deepseekActionStablePrefixOptimization) actionExperiments.stablePrefixRequested++;
            if (entry.stablePrefixApplied) actionExperiments.stablePrefixApplied++;
            if (entry.stablePrefixFailureReason) actionExperiments.stablePrefixFailures[entry.stablePrefixFailureReason] = (actionExperiments.stablePrefixFailures[entry.stablePrefixFailureReason] || 0) + 1;
          }
          if (entry.schemaFingerprint) {
            structuredSchemas.requests++;
            structuredSchemas.schemaTokenEstimate += Number(entry.schemaTokenEstimate) || 0;
            const cacheRole = entry.schemaCacheRole || "unknown";
            const serializedOrder = entry.providerSerializedOrder || "unknown";
            structuredSchemas.byCacheRole[cacheRole] = (structuredSchemas.byCacheRole[cacheRole] || 0) + 1;
            structuredSchemas.bySerializedOrder[serializedOrder] = (structuredSchemas.bySerializedOrder[serializedOrder] || 0) + 1;
          }
          if (entry.isReconciledAggregate) {
            reconciliation.aggregates++;
            reconciliation.requests += Math.max(1, Math.floor(Number(entry.requestCount) || 1));
            reconciliation.totalTokens += entry.totalTokens || 0;
          }
          const key = `${entry.requestType} | ${entry.providerType} | ${entry.model}`;
          if (!groups[key]) groups[key] = create();
          add(groups[key], entry);
        } else if (isActionOutcome) {
          actionOutcomes.evaluated++;
          const outcome = entry.actionOutcome || "unknown";
          actionOutcomes.outcomes[outcome] = (actionOutcomes.outcomes[outcome] || 0) + 1;
          if (outcome === "no_available_action") actionOutcomes.noAvailableAction++;
          if (outcome === "empty_response") actionOutcomes.emptyResponse++;
          if (outcome === "invalid_json" || outcome === "invalid_schema") actionOutcomes.invalidResponse++;
          if (outcome === "no_action_selected") actionOutcomes.noActionSelected++;
          actionOutcomes.executed += entry.executedActionIds?.length || 0;
          actionPipeline.executedActions += entry.executedActionIds?.length || 0;
          if (entry.invocationOrigin === "local") actionPipeline.localActions += entry.executedActionIds?.length || 0;
          if (entry.invocationOrigin === "model") actionPipeline.modelExecutedActions += entry.executedActionIds?.length || 0;
          if (outcome === "empty_response") actionPipeline.emptyProviderResponses++;
          actionOutcomes.pendingApproval += entry.pendingActionIds?.length || 0;
          actionOutcomes.failed += entry.failedActionIds?.length || 0;
          if ((entry.selectedActionIds?.length || 0) > 0) actionOutcomes.withSelection++;
          for (const actionId of entry.selectedActionIds || []) {
            actionOutcomes.selectedActionIds[actionId] = (actionOutcomes.selectedActionIds[actionId] || 0) + 1;
          }
        } else {
          diagnostics.total++;
          diagnostics.byType[entry.requestType] = (diagnostics.byType[entry.requestType] || 0) + 1;
          if (entry.requestType === "action_skipped") diagnostics.actionSkipped++;
        }
        if (!isUsageRecord) continue;
        for (const block of entry.blocks || []) {
          const blockKey = `${block.type || "unknown"} | ${block.label || block.id || "unknown"}`;
          if (!blockTotals[blockKey]) blockTotals[blockKey] = { requests: 0, tokens: 0 };
          blockTotals[blockKey].requests++;
          blockTotals[blockKey].tokens += block.tokens || 0;
        }
        const isDurableRequest = entry.requestType === "memory4_durable";
        let previousKey;
        let previousEntry;
        let durableScopeKey = null;
        let interveningScopeChange = null;
        if (isDurableRequest) {
          durableScopeKey = buildDurableComparisonKey(entry);
          const baseKey = buildDurableBaseKey(entry);
          const lastScopeKey = lastDurableScopeByRequest.get(baseKey);
          if (durableScopeKey) {
            previousKey = durableScopeKey;
            previousEntry = previousByRequest.get(previousKey);
            if (previousEntry) interveningScopeChange = lastScopeKey == null ? null : lastScopeKey !== durableScopeKey;
            previousByRequest.set(previousKey, entry);
          }
          lastDurableScopeByRequest.set(baseKey, durableScopeKey);
        } else {
          const responderKey = entry.characterId ?? entry.character ?? "";
          previousKey = JSON.stringify([entry.requestType, entry.providerType, entry.model, responderKey, entry.conversationId || ""]);
          previousEntry = previousByRequest.get(previousKey);
          previousByRequest.set(previousKey, entry);
        }
        const cacheAttribution = this.attributeCacheMiss(entry, previousEntry);
        if (isDurableRequest) {
          const exactDiff = durableScopeKey
            ? compareExactPromptBlocks(entry, previousEntry)
            : { status: "unattributable_cross_owner", firstChangedBlock: null };
          entry.durableAttribution = {
            provider_native: {
              status: entry.durableTrace?.durableAttemptId ? "requires_trace_join" : "unknown",
              promptTokens: null,
              cacheHitTokens: null,
              cacheMissTokens: null,
              outputTokens: null
            },
            exact_app_content_diff: { ...exactDiff, interveningScopeChange },
            local_estimation: cacheAttribution ? {
              status: "estimated",
              method: cacheAttribution.method,
              breakpoint: cacheAttribution.breakpoint ? { id: cacheAttribution.breakpoint.id, type: cacheAttribution.breakpoint.type, position: cacheAttribution.breakpoint.position } : null,
              downstreamMissTokens: cacheAttribution.downstreamMissTokens
            } : { status: "unknown", method: null, breakpoint: null, downstreamMissTokens: null }
          };
        }
        if (!entry.isReconciledAggregate) recentWithAttribution.push({ ...entry, cacheAttribution });
        if (cacheAttribution?.cacheMissTokens > 0) {
          const breakpoint = cacheAttribution.breakpoint;
          const attributionKey = cacheAttribution.coldStart ? `${entry.requestType} | provider_zero_hit | Provider reported zero cached tokens` : breakpoint ? `${entry.requestType} | ${breakpoint.type || "unknown"} | ${breakpoint.label || breakpoint.id || "unknown"}` : `${entry.requestType} | unattributed | No block metadata`;
          if (!missAttributionTotals[attributionKey]) {
            missAttributionTotals[attributionKey] = {
              requests: 0,
              cacheMissTokens: 0,
              breakpointMissTokens: 0,
              downstreamMissTokens: 0,
              changedSincePreviousRequests: 0
            };
          }
          const target = missAttributionTotals[attributionKey];
          target.requests++;
          target.cacheMissTokens += cacheAttribution.cacheMissTokens;
          target.breakpointMissTokens += breakpoint?.attributedMissTokens || 0;
          target.downstreamMissTokens += cacheAttribution.downstreamMissTokens || 0;
          if (cacheAttribution.firstChangedBlock) target.changedSincePreviousRequests++;
          const changedBlock = cacheAttribution.firstChangedBlock;
          if (changedBlock) {
            const changeKey = `${entry.requestType} | ${changedBlock.type || "unknown"} | ${changedBlock.label || changedBlock.id || "unknown"}`;
            if (!changesSincePreviousTotals[changeKey]) {
              changesSincePreviousTotals[changeKey] = { requests: 0, cacheMissTokens: 0, agreesWithBreakpointRequests: 0 };
            }
            changesSincePreviousTotals[changeKey].requests++;
            changesSincePreviousTotals[changeKey].cacheMissTokens += cacheAttribution.cacheMissTokens;
            if (cacheAttribution.fingerprintAgreesWithBreakpoint) changesSincePreviousTotals[changeKey].agreesWithBreakpointRequests++;
          }
        }
      }
      const finish = (value) => ({ ...value, cacheHitRate: value.cacheHitTokens + value.cacheMissTokens > 0 ? value.cacheHitTokens / (value.cacheHitTokens + value.cacheMissTokens) : null });
      return {
        filePath: VOTC_USAGE_ANALYTICS_FILE,
        total: finish(total),
        diagnostics,
        reconciliation,
        byRequest: Object.entries(groups).map(([key, value]) => ({ key, ...finish(value) })).sort((a, b) => b.totalTokens - a.totalTokens),
        blocks: Object.entries(blockTotals).map(([key, value]) => ({ key, ...value })).sort((a, b) => b.tokens - a.tokens),
        missAttribution: Object.entries(missAttributionTotals).map(([key, value]) => ({ key, ...value })).sort((a, b) => b.cacheMissTokens - a.cacheMissTokens),
        changesSincePrevious: Object.entries(changesSincePreviousTotals).map(([key, value]) => ({ key, ...value })).sort((a, b) => b.cacheMissTokens - a.cacheMissTokens),
        structuredSchemas,
        actionOutcomes: {
          ...actionOutcomes,
          selectionRate: actionOutcomes.evaluated > 0 ? actionOutcomes.withSelection / actionOutcomes.evaluated : null,
          successfulExecutionRate: actionOutcomes.executed + actionOutcomes.failed > 0 ? actionOutcomes.executed / (actionOutcomes.executed + actionOutcomes.failed) : null
        },
        actionPipeline: {
          ...actionPipeline,
          providerEfficiency: actionPipeline.providerCalls > 0 ? actionPipeline.modelExecutedActions / actionPipeline.providerCalls : null
        },
        criticalActionRecall: {
          ...criticalActionRecall,
          byAction: Object.entries(criticalActionRecall.byAction).map(([actionId, value]) => ({ actionId, ...value, selectionRateWhenAvailable: value.available > 0 ? value.selected / value.available : null })),
          recent: criticalActionRecall.recent.slice(-100).reverse()
        },
        actionExperiments: {
          ...actionExperiments,
          stages: Object.entries(actionExperiments.stages).map(([stage, value]) => ({
            stage,
            ...value,
            averageInputTokens: value.requests > 0 ? value.promptTokens / value.requests : 0,
            averageCacheMissTokens: value.cacheReportedRequests > 0 ? value.cacheMissTokens / value.cacheReportedRequests : null,
            cacheHitRate: value.cacheHitTokens + value.cacheMissTokens > 0 ? value.cacheHitTokens / (value.cacheHitTokens + value.cacheMissTokens) : null
          })).sort((left, right) => left.stage.localeCompare(right.stage))
        },
        memoryRecall: {
          ...memoryRecall,
          triggerRate: memoryRecall.requests > 0 ? memoryRecall.intentTriggered / memoryRecall.requests : null,
          averageTokens: memoryRecall.selected > 0 ? memoryRecall.tokens / memoryRecall.selected : 0,
          cacheHitRate: memoryRecall.requests > 0 ? memoryRecall.cacheHits / memoryRecall.requests : null
        },
        recent: recentWithAttribution.slice(-100).reverse()
      };
    }
    attributeCacheMiss(entry, previousEntry = null) {
      if (entry?.cacheHitTokens == null || entry?.cacheMissTokens == null) return null;
      const cacheHitTokens = Number(entry?.cacheHitTokens);
      const cacheMissTokens = Number(entry?.cacheMissTokens);
      if (!Number.isFinite(cacheHitTokens) || !Number.isFinite(cacheMissTokens)) return null;
      const cacheTotal = cacheHitTokens + cacheMissTokens;
      const blocks = Array.isArray(entry?.blocks) ? entry.blocks : [];
      if (cacheTotal <= 0 || blocks.length === 0) {
        return {
          method: "ordered_prefix_estimate_v1",
          cacheHitTokens,
          cacheMissTokens,
          coldStart: cacheHitTokens === 0 && cacheMissTokens > 0,
          breakpoint: null,
          downstreamMissTokens: cacheMissTokens,
          firstChangedBlock: null,
          blocks: []
        };
      }
      const estimatedTotal = blocks.reduce((sum, block) => sum + (Number(block.tokens) || 0), 0);
      if (estimatedTotal <= 0) return null;
      let estimatedCursor = 0;
      let actualCursor = 0;
      const attributedBlocks = blocks.map((block, index) => {
        estimatedCursor += Number(block.tokens) || 0;
        const actualEnd = index === blocks.length - 1 ? cacheTotal : Math.round(estimatedCursor / estimatedTotal * cacheTotal);
        const actualTokens = Math.max(0, actualEnd - actualCursor);
        const attributedHitTokens = Math.max(0, Math.min(actualEnd, cacheHitTokens) - Math.min(actualCursor, cacheHitTokens));
        const attributedMissTokens = Math.max(0, actualTokens - attributedHitTokens);
        actualCursor = actualEnd;
        return {
          id: block.id,
          label: block.label,
          type: block.type,
          position: Number.isFinite(Number(block.position)) ? Number(block.position) : index,
          stable: block.stable === true,
          estimatedTokens: Number(block.tokens) || 0,
          attributedTokens: actualTokens,
          attributedHitTokens,
          attributedMissTokens
        };
      });
      const breakpoint = attributedBlocks.find((block) => block.attributedMissTokens > 0) || null;
      const breakpointIndex = breakpoint ? attributedBlocks.indexOf(breakpoint) : -1;
      const downstreamMissTokens = breakpointIndex >= 0 ? attributedBlocks.slice(breakpointIndex + 1).reduce((sum, block) => sum + block.attributedMissTokens, 0) : 0;
      let firstChangedBlock = null;
      const previousBlocks = Array.isArray(previousEntry?.blocks) ? previousEntry.blocks : [];
      if (previousBlocks.length > 0) {
        const maxLength = Math.max(blocks.length, previousBlocks.length);
        for (let index = 0; index < maxLength; index++) {
          const current = blocks[index];
          const previous = previousBlocks[index];
          if (!current || !previous || current.id !== previous.id) {
            if (current) {
              firstChangedBlock = { id: current.id, label: current.label, type: current.type, position: index, stable: current.stable === true, tokens: Number(current.tokens) || 0, fingerprint: current.fingerprint || null };
            }
            break;
          }
          // Older analytics entries have no fingerprints. Their token breakpoint
          // remains usable, but an exact content-change comparison is unavailable.
          if (!current.fingerprint || !previous.fingerprint) break;
          if (current.fingerprint !== previous.fingerprint) {
            firstChangedBlock = { id: current.id, label: current.label, type: current.type, position: index, stable: current.stable === true, tokens: Number(current.tokens) || 0, fingerprint: current.fingerprint || null };
            break;
          }
        }
      }
      const prefixFingerprintMatchesPrevious = !!(entry?.prefixFingerprint && previousEntry?.prefixFingerprint && entry.prefixFingerprint === previousEntry.prefixFingerprint);
      const firstChangedBeforeHistory = !!(firstChangedBlock && Number.isFinite(Number(entry?.historyStartPosition)) && firstChangedBlock.position < Number(entry.historyStartPosition));
      return {
        method: "ordered_prefix_estimate_v1",
        cacheHitTokens,
        cacheMissTokens,
        estimatedBlockTokens: estimatedTotal,
        scale: cacheTotal / estimatedTotal,
        coldStart: cacheHitTokens === 0 && cacheMissTokens > 0,
        breakpoint,
        downstreamMissTokens,
        firstChangedBlock,
        prefixFingerprintMatchesPrevious,
        firstChangedBeforeHistory,
        fingerprintAgreesWithBreakpoint: !!(breakpoint && firstChangedBlock && breakpoint.id === firstChangedBlock.id),
        blocks: attributedBlocks
      };
    }
    clear() {
      this.write({ version: 4, entries: [] });
    }
  }
  
  return UsageAnalytics;
}

if (!isMainThread && workerData?.usageReport === true) {
  const UsageAnalytics = createUsageAnalytics({ fs: require("node:fs"), dataDir: workerData.dataDir,
    analyticsFile: workerData.analyticsFile, retention: require("../usage-analytics-retention") });
  parentPort.postMessage(new UsageAnalytics().getReport());
}

module.exports = { createUsageAnalytics, projectDurableTrace, buildDurableComparisonKey, projectProviderUsage };
