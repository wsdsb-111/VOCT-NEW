- [2026-11-30 V9.9.0 GLM 前缀与多人界面](versions/v9/V9.9.md) · [当前验收](versions/v9/STATUS.md)
- [2026-11-29 V9.8.5 场外人物摘要召回](versions/v9/V9.8.md) · [当前验收](versions/v9/STATUS.md)
- [2026-11-18 V9.7.4 姓名披露可靠性](versions/v9/V9.7.md#name-disclosure-v974-20261118) · [当前验收](versions/v9/STATUS.md)
- [2026-11-18 V9.7.3 缓存、披露与信件验证](versions/v9/V9.7.md#provider-cache-v973-20261118)：服务商单独对照、姓名与特质在本场和新场的注入顺序、信件生成和模拟送达；见[当前状态](versions/v9/STATUS.md)。
- [2026-11-18 V9.7.2 GLM官方缓存条件与安全追加候选](versions/v9/V9.7.md#glm-official-append-20261118)：官方条件、追加/保留思考API对照、当前消息纯置换、来源/状态变化回退。
- [2026-11-14 PoD 个人背景故事与官方追忆](current/v9/POD_PERSONAL_BACKGROUND_20261114.md)：人物历史 ID 精确绑定、无传记兼容、上层稳定区、召回隐私与本地验证。
- [2026-11-13 七类会面感知与对话生命周期](current/v9/PERCEPTION_GROUPS_20261113.md)：七类、同源精确互认、氏族／血脉不自动公开、动态名称遮盖与结束停用。
- [2026-11-13 纯龙双向识别与特殊关系完整资料](current/v9/DRAGON_SPECIAL_KNOWLEDGE_20261113.md)：纯血龙族／龙王例外、关系来源、全资料与秘密／记忆边界、验证及手测。
- [2026-11-13 超自然会面感知与种族互认](current/v9/SUPERNATURAL_PERCEPTION_20261113.md)：三方精确互认、其他超自然组合模糊感知、人类能力特质、在场及隐私边界。
- [2026-11-11 社会认知、身份伪装与当前玩家隔离](current/v9/SOCIAL_RECOGNITION_20261111.md)：实际入场启用、定向政治识别、继承／主动换角、验证及手测清单。
- [2026-11-11 人物认知本地修复与新披露规则](current/v9/KNOWLEDGE_BOUNDARY_FIX_20261111.md)：此前资料旁路、全体在场特质披露、手动认知及验收边界。

# VOTC 文档索引

**V9.7.1已本机安装**：[自主背景设定](versions/v9/V9.7.md#v971-custom-world-background) · [当前验收](versions/v9/STATUS.md)。按战役隔离、当前上限5000字符（2026-11-16放宽）、下一场对话起冻结生效。下方V9.7为已验收基线。

当前源码候选为 **V9.9.0 GLM 前缀与多人界面**；V9.8.0 多人对话测量与受管升级回滚证据保留为历史基线。V9.7.0 Legacy Decommission 及旧 Workshop 一体化分发取消记录继续作为历史版本内容。

- [当前交付与 CI 状态](versions/v9/STATUS.md)。
- [V9.7 版本册](versions/v9/V9.7.md)：设计、基线、台账、等价矩阵、数据保留、实施、验证及 V9.8 移交。
- [V9 阶段](versions/v9/README.md) · [V8 阶段](versions/v8/README.md) · [V7 阶段](versions/v7/README.md) · [V6 阶段](versions/v6/README.md)。
- [整理规则与来源校验](versions/README.md)。327 份历史正文归入 35 本版本册，补丁版归同一小版本；旧路径只做链接兼容索引。

## 当前通用合同与依赖

- [Legacy Summary / 摘要合同](README_摘要系统.md)。
- [跨版本路线与历史合同](versions/v9/CONTRACTS.md)。其中旧计划保留原阶段语境，以 V9.7 当前覆盖说明为准。
- [Runtime 外部依赖](EXTERNAL_RUNTIME_DEPENDENCIES.md)、[上游 Action 清单](upstream/votc-2.0.3-action-manifest.md)、[上游 Letter 清单](upstream/votc-2.0.3-letter-manifest.md)。
- [UI 素材说明](UI_ASSET_PROMPTS_2.0.3.md)。

## 阅读与证据

版本册各章保留原始文件名、来源提交及 SHA-256。设计不等于实施；旧 PASS/FAILED/待验只属于原版本与 SHA。真实 CK3、Provider、本机安装与 Soak 均以各版本实际证据单列。JSON、patch 和其他机器证据保持原路径，避免破坏构建和测试引用。
