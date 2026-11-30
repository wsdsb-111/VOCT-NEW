# V9.9.0（2026-11-30）

- 原生 GLM 对话刷新当轮时间和有来源的动态世界线补查，保留可验证的对话前缀。统计使用统一的生成结束原因识别输出截断。
- 多人对话合并流式更新，保留聊天草稿，并在设置关闭后恢复输入焦点和鼠标命中。
- 恢复原版九种界面语言，提高三套主题的文字和表格对比度。[实施与验收](docs/versions/v9/V9.9.md)

# V9.8.5 场外人物摘要召回（2026-11-29）

- 本轮点名可唯一识别的场外人物，可以召回合法的历史摘要。识别初次相识、那次争执等口语化往事问题。[版本与验收](docs/versions/v9/V9.8.md)

# V9.8.4 GLM 对话安全追加（2026-11-24）

- GLM 安全追加刷新当轮亲属事实和已确认动作，保留请求前的来源、知情和预算复核。[版本与验收](docs/versions/v9/V9.8.md)

# V9.8.3 GLM 布局恢复与同宫廷认知（2026-11-24）

- 恢复 V9.8.0 的 GLM 对话布局。修复 CK3 宫廷关系导出，同宫廷廷臣直接知晓彼此姓名、性别、年龄和称号。[版本与验收](docs/versions/v9/V9.8.md)

# V9.8.1 GLM Chat 修补候选（2026-11-23）

- GLM 连续对话可复用回应者本人的性格、信仰和文化前缀。每轮重新核对当时的角色资料和知情范围。[版本与验收](docs/versions/v9/V9.8.md)

# V9.8.0 工程候选（2026-11-23，历史基线）

- 补齐逐 NPC 排队、逻辑回合、序列化和来源复核的性能追踪。Windows CI 增加 9.7.4 启动、受管 Runtime 升级与回滚闭环。
- GLM 原生低命中作为服务商限制记录。实机兼容与 Soak 分开验收。[版本与验收](docs/versions/v9/V9.8.md)

# V9.7.4 姓名披露可靠性（2026-11-18）

- NPC 能听懂混有动作、引号或角色扮演旁白的真实姓名自报，后续同战役再次见面时可沿用仍有效的姓名证据。
- 原始姓名证据修改或删除后，依赖它的转述也会撤销。加入可选脱敏诊断，定位解析、听众、写盘、读回和最终出站各阶段。[实施与验证](docs/versions/v9/V9.7.md#name-disclosure-v974-20261118)

# V9.7.3 缓存与姓名、特质披露（2026-11-18）

- NPC 在谈及久别、差事或进展时按 CK3 日历理解经过的时间；工期按实际情况估计，玩家回报不因早于估计而被否定。[对话时间规则](docs/versions/v9/V9.7.md#roleplay-turn-timing-20261118)。
- OpenAI-compatible 首轮即对齐后续的对话历史前缀；OpenRouter 取消会关闭本地连接，并对首字等待、输出停顿和连接测试设定时限。[实测与安装记录](docs/versions/v9/V9.7.md#compatible-router-followup-20261118)。
- 当场披露的姓名和特质在回应者动态区最前；下一场开场从已验证的同战役、同听众记录读取，移到冻结区。改口、手动隐藏和回档仍可使来源失效。
- DeepSeek、OpenAI-compatible 和 GLM-5.3-Flash 将可追加的对话历史置于易变场景状态之前；GLM 单独校验上一轮前缀，必要时完整重建。保留现有推理强度、动作与记忆规则。
- 精简已退役的影子链门禁，核对现有生产入口；信件生成和模拟送达通过。[测试、限制与安装](docs/versions/v9/V9.7.md#provider-cache-v973-20261118)。

# V9.7.2 GLM安全追加布局候选（2026-11-18）

- 按当前回应者验证来源、知情、配置、全部非历史消息及历史前缀；条件相同时保持上轮已发送前缀并追加新发言，末尾回复指令保留。仅置换本轮已授权消息，不增加快照、思考链或Token。
- 当前状态、来源/Forget、历史编辑等变化时使用原完整构建；发送前权限和预算检查保留，补齐非连续历史的精确位置映射。
- 官方条件、API对照、候选验证及安装状态见[实施记录](docs/versions/v9/V9.7.md#glm-official-append-20261118)和[状态](docs/versions/v9/STATUS.md)。不把合成高命中率当作实机保证。

# V9.7.1 自主背景设定候选（2026-11-02）

- 2026-11-16：当前战役的剧本背景上限由3000提高到5000字符，前后端与双语提示同步。[安装与边界验证](docs/versions/v9/V9.7.md#background-limit-5000-20261116)。
- 世界书新增3000字符自主背景，按战役保存、分支沿用、新战役重填；留空保持原行为。
- 完整正文在新对话按场冻结供所有角色复用，修改不影响旧场；提供中英文与切档/修订防错。
- [版本记录](docs/versions/v9/V9.7.md#v971-custom-world-background) · [验收状态](docs/versions/v9/STATUS.md)。

- 文档整理：327份正文合并为35个版本册，并补13个阶段索引；旧路径保留链接入口。[文档目录](docs/README.md) · [当前验收](docs/versions/v9/STATUS.md)。

# V9.7.0 Legacy Decommission 候选（2026-11-01）

- 建立源码/IPC/数据权威退役台账；仅删除 Provider finish 的已证明不可达 Gemini 分支，兼容求值/异常语义保持。
- 新增四组 release guards，保留全部旧发布/归档检查与用户数据。新版本隔离构建，本机安装仍为 V9.6.1。
- 旧 V9.7 Workshop 一体化分发取消；Runtime/Workshop 继续独立，新 V9.8 负责 RC/Soak。[实施](docs/versions/v9/V9.7.md#source-caf83136db36) · [验证](docs/versions/v9/V9.7.md#source-908c3f69beb8)。

# V9.6.1 候选（2026-10-27）

- 2026-11-01：世界记忆当前轮召回上限统一为 4096 Token；同日存档变化时保留只读记录并允许明确确认延续，预算不足返回具体原因。[修复与验证](docs/versions/v9/V9.6.md#source-bb362f73c282)。
- 按回应者分别识别五代公开亲属及合法配偶，补齐子女配偶、父母再婚配偶、兄弟姐妹配偶的双向资料互知。
- 补齐婚约链式查询及有来源的前配偶导出；关系姓名与非亲属资料权限分开，修复身份别名目录截断和手动隐藏年龄旁路。
- [实施与验证](docs/versions/v9/V9.6.md#source-596e0a06c9de)记录安装、独立 QA 及待实机项目；Workshop 与 Runtime 继续分开维护，未上传 Steam。

# V9.6.0 候选（2026-10-24）

- 2026-10-26：修复普通世界记忆已保存但在 V813 当前聊天路径未召回的问题，放入动态补充区并保留固定前缀和原权限。[世界记忆补丁](docs/versions/v9/V9.6.md#source-8adc32076b64)。
- 世界记忆补丁 `1b361d5`／[CI 40219544407](https://github.com/wsdsb-111/VOCT-NEW/actions/runs/40219544407) 通过 512 组、352 项及完整 EXE 检查，已部署；现有记忆无需重建。

- 2026-10-25：修复陌生人首轮从人物资料、消息署名和场景元数据获知玩家姓名／职称，以及描述缓存复用旧授权的问题。[身份补丁](docs/versions/v9/V9.6.md#source-1d808a21ac52)。
- 补丁代码 `142e43b`／[CI 40154420589](https://github.com/wsdsb-111/VOCT-NEW/actions/runs/40154420589) 通过 511 组、352 项及完整 EXE 检查；已部署，真实模型新对话仍待复测。

- 2026-10-25：修复当前公开近亲年龄被遮盖、导致多人亲属称谓缺少依据的问题；家庭事实长幼推导拒绝陈旧兄妹来源。[补丁验证](docs/versions/v9/V9.6.md#source-cf26133a47a0)。

- Workshop Mod 与 Runtime 分开维护、构建和发布；完整 Mod 源纳管到 `ck3-mod/`，保留官方 2.0.4 与维护 2.0.5 的来源差异和许可证。
- 新增 Bridge 1.0 只读 Hello、当前载入绑定、逐能力兼容判定和双语诊断；旧无 Hello 保持未验证旧路径，诊断不发送 Effect。
- 模型工作流及写入前检查能力，ACK／回读／Receipt 独立记录实际发送 generation；跨载入不复用旧确认，保留原队列与未知效果不重放。
- 本轮只推送 GitHub，未发布 Steam；详见[实施](docs/versions/v9/V9.6.md#source-8c1174818c66)、[验证](docs/versions/v9/V9.6.md#source-289d6ac6da3e)、[配对说明](docs/versions/v9/V9.6.md#source-b8d0f868fb35)。真实 CK3／Provider／Soak 单列，候选不是 Full Freeze。
- 最终代码 `f38bb52`／[CI 40085792003](https://github.com/wsdsb-111/VOCT-NEW/actions/runs/40085792003) 通过 509 组、352 项、独立 Mod 核验及完整 EXE 冷启动／重启／媒体检查；Runtime payload 与本机一致。

# V9.5.1 候选（2026-10-23）

- 原功能页接入共享离线图标及状态组件，优化／世界书导航增加专属图标，保留透明主题与既有业务控件。
- 官方追忆按 Main 上下文、回应者与快照失效，处理乱序、超时和卸载；CK3 原文按原语言展示。
- 补齐 Summary、Letters、连接设置与诊断固定 UI 双语，英文动作列表读取原有英文标题，前端品牌显示为 GLM。
- 移除关键动作召回统计展示，保留按请求类型的 action Token／缓存统计。
- [实施与验证](docs/versions/v9/V9.5.md#source-f9d165db96a9)记录专项、346 项构建部署、完整 CI 及本机 EXE 失败／实机 Gate 的独立状态。
- `bcdf226` 的 [Windows CI 39944550467](https://github.com/wsdsb-111/VOCT-NEW/actions/runs/39944550467) 通过505组与完整EXE冷启动／重启／媒体加载；Runtime Payload与本机一致，原失败及实机未验收项保留。

# V9.5.0 候选（2026-10-23）

- 按用户反馈移除重复的八域只读工作区及专用模块，保留原有功能页面；主题视觉回归原页面并降低大面板遮罩不透明度。
- UI 中英文设置与旧动作语言、Prompt 和游戏语言隔离；修复异步乱序、来源定位、Provider 模型列表归属及弹窗焦点。
- 收紧历史事件“战事仍在持续”与人物当前状态的分类边界；完整历史原文 Canon 保存回读及当前状态反例通过，保留 CK3 结构化核验。
- 已部署343项资源，原页面三主题／双语／透明背景与历史世界记忆原文回读通过；换分支保存显示明确安全提示，旧 token 拒写且不自动重放。
- 代码 `d8db0ee` 的 [Windows CI 39844302011](https://github.com/wsdsb-111/VOCT-NEW/actions/runs/39844302011) 通过501组及完整EXE冷启动／重启／媒体检查；旧失败保留于发布验证，真实CK3／Provider／本机输入／Soak仍单列。
- [实施与限制](docs/versions/v9/V9.5.md#source-ceba49f11b19)、[发布验证](docs/versions/v9/V9.5.md#source-3c0ca7ef56ec)。

# V9.4.2（2026-10-22）

- 修复 Action 稳定首块包含玩家／回应者姓名、固定示例落在动态可用动作之后的问题，纠正稳定 Token 边界及跨回应者统计。
- 聊天实机19条请求的冻结指纹未变；不以估算断点移动合法冻结摘要，服务商零命中原因仍单列未知。
- Core／App／UI 9.4.2；实施及验收边界见[记录](docs/versions/v9/V9.4.md#source-087fdb35510e)与[验证](docs/versions/v9/V9.4.md#source-ec81dcac22fa)。

# VOTC 版本变更入口

## V9.4.1 修复候选（2026-10-21）

- 恢复 V813 可信静态模板的全局分类及物理前缀；防止自定义块伪造静态语义，保持旧模式消息与角色。
- 来源诊断区分真实绑定、快照、模板、旧观察与未知；真实来源键仅进程内使用，不替代原授权或改变冻结提交。
- [实施](docs/versions/v9/V9.4.md#source-b5721c084cd7)／[验证](docs/versions/v9/V9.4.md#source-926f5ad95881)记录 d1479db 的 Windows CI 39579976545：488 组完整回归、306 项构建部署与完整 EXE 冷启动／重启／媒体加载通过。真实 CK3、本机输入、Provider 与 Soak 未执行，仍是候选。

## V9.4 施工候选（2026-10-21）

- 引入 PromptPlan 语义块、显式消息映射和静态／冻结优先排序；保留时间及第三人摘要成功后冻结复用、配额与来源权限。
- 最终 Provider 有效请求增加预算／完整性复核；缓存诊断 V2 区分原生、派生和本地估计，不伪造服务端断点。
- 代码与自动化验收完成：[0a42161 的 Windows CI](https://github.com/wsdsb-111/VOCT-NEW/actions/runs/39562096181) 通过486组完整回归、306项构建部署及 EXE 冷启动／重启／媒体加载。当前智谱 GLM-5.3-Flash 的[付费实测](docs/versions/v9/V9.4.md#source-1edee94c05c1) 6/6 COMPLETE，原生缓存命中 5760 Token，费用估算 ¥0.0042528。其他 Provider、真实 CK3／桌面输入／Soak 待验收，保留候选，尚未正式发布。详见 [V9.4 验证](docs/versions/v9/V9.4.md#source-8baa65ff29d7)。

V9.3.9.3追加输入修复：从对话设置的优化页或摘要编辑返回后，恢复对话区的鼠标输入捕获，保留草稿及空白穿透；专项与隔离打包窗口通过。代码`291040b`已推main，[CI 39242368694](https://github.com/wsdsb-111/VOCT-NEW/actions/runs/39242368694)在原生Windows Runner通过471组；本地环境限制与人工验收边界见[报告末节](docs/versions/v9/V9.3.md#source-14a110372303)。

V9.3.9.3 修复候选：带动作结果的当前 NPC 回复可仅重写台词，原动作、ACK与反馈保留且不重复执行；补齐场外子女的公开父母导出证明，最终年龄使用原始 CK3 GetAge；长幼派生增加当前公开关系与回应者知情校验。修正 Legacy 发布回归中的 conversationId 夹具错配，停止追踪浏览器调试快照。摘要删除和窗口配置保持。完整验证状态及实机边界见[实施报告](docs/versions/v9/V9.3.md#source-14a110372303)。

V9.3.9.2 修复候选：脱敏前派生可信两两长幼与双向亲属称谓，避免年龄遮盖使哥哥／弟弟退化混淆；公开直亲互知姓名、官职及特质，私生子亲子关系除外。上下文条固定采用本场配置容量，取各 NPC 最新请求最大占用显示最紧余量，跨轮保留、换场重置。追加修复本场获知姓名的 Prompt 提示、暂停队列后的蓝色重新生成，以及有完整 Episode 关联的旧摘要单删／全删。只执行用户指定的修复范围验证，缓存结论区分本地复用与服务商真实命中。详见[实施报告](docs/versions/v9/V9.3.md#source-584e06da8d4b)。

V9.3.9.1 本轮收口：修复 `tangBranches` 上传的冲突标记，保留 V9.3.9 冻结与预算核心；298 项构建部署一致。代码 `a0748aa` 的 [CI 39131470796](https://github.com/wsdsb-111/VOCT-NEW/actions/runs/39131470796) 全部 459 组通过，真实定向认知 UI、Prompt、同 profile 重启及三主题隔离检查通过。源码已上传该分支；真实 CK3／Provider／Soak、原年龄 +1 和 GitHub Release 未签署，详见[实施报告](docs/versions/v9/V9.3.md#source-3a7ba08c7d92)。

V9.3.9.1 本地修复候选：只恢复当前对话人物的定向披露与手动特质认知；公开披露逐一记录给实际在场听众，私语仅指定对象，候场／缺席不追溯获知。姓名、头衔和称号按合法当前对话披露记录，称号公开；沿用外貌／身体白名单，只有当前可靠公开父母子女及亲兄弟姐妹（含公开半亲）可免披露互知特质，继亲和未暴露私生亲属关系不授权。撤下 Worldline 认知生产接线；V9.3.9 摘要召回、冻结、预算及来源合同保持。稳定资料旧年龄已移除，真实“年龄 +1”仍 NOT_CONFIRMED。原停止时“不连接 GitHub／远端 CI”保留为历史；用户本轮已额外授权拉取 GitHub 并修复分支失败 CI，完成状态以实际结果记录。真实 CK3、付费 Provider、Soak、GitHub Release 未执行。详见[修复报告](docs/versions/v9/V9.3.md#source-3a7ba08c7d92)和[交接记录](docs/versions/v9/V9.3.md#source-b1c822e3bfe5)。

V9.3.8.1 开发方案（已并入 V9.3.9）：拟将双人／三人时间摘要上限提升至 5，第三人摘要维持 3；4 人及以上维持 3+3，人数硬上限调整为 80,000／84,000／96,000 Token。成功动态召回将按回应者冻结全文并放入稳定 Prompt 前缀，供本场后续轮次复用。此条目保留原设计合同，实施结果由 V9.3.9 报告承接；详见 [开发方案](docs/versions/v9/V9.3.md#source-35b4a0e28a74)。

V9.3.8 本地候选收口：玩家记忆与上下文合同、单行 UI、290 项 build/stage/deploy/deployed verify、独立 VM QA 和 6 张原生窗口截图通过；完整 release regression session 8943 exit 0，446 release groups PASS。此前 68 组 service-port 接线、102 组旧 8K 省略断言、181 组过期 V9.3.7 前端版本正则失败及修正见实施报告；181 组时应用／renderer 版本已正确。Provider 原生 usage 未实测；真实 CK3、游戏内 Provider 与 Soak 待验收。清单库存 574 tests、446 release groups、127 historical entries。远端 CI 按用户要求暂缓（NOT_RUN）；本地门禁 PASS 不代表 Full Freeze。

V9.3.7 后续收口（2026-10-17）：同步 README／各层 AGENTS，修复稳定资料／自定义模板的亲属来源过滤、稳定年龄及 Windows 队列原子替换短暂占用。本地发布回归 444/444 PASS、290 项构建部署一致、隔离窗口及限定性能复验通过；远端 CI 按用户要求暂缓。当前证据和限制见[后续报告](docs/versions/v9/V9.3.md#source-48781785f1e7)，以下保留原候选批次记录。

V9.3.7 修复候选（基线 V9.3.6.3）新增同父异母、同母异父、当前继父母／继兄弟姐妹及有来源的历史继亲 Legacy 事实；不新增 Memory 读取，不由前配偶推导继亲。最终源码已冻结，build/deploy 290 项映射（payload `05871d99e3b52e1442b322129ab17ccc2ea367ec259409b122f7d0f2929709da`）、性能对照、Pair benchmark 与 11 组 Electron smoke 通过；完整 release regression 442/442 PASS（442 release groups、127 archived entries）。合成 Prompt Provider 复核为 PARTIAL；CK3／游戏内 Provider／Soak／远端 CI 尚待验收，不宣称 Full Freeze。详见[施工方案](docs/versions/v9/V9.3.md#source-019aff63b8c2)、[实施报告](docs/versions/v9/V9.3.md#source-9ab8a6d855f9)、[验证报告](docs/versions/v9/V9.3.md#source-936417f7131c)和[实机清单](docs/versions/v9/V9.3.md#source-50ba87e5a36c)。

V9.3.6.3 综合修复候选：本轮补充 CK3 权威年龄、场外亲属/年份召回、重新生成授权和实际 Prompt 匿名对照；436组发布回归、22格484次同源合成A/B和隔离Electron双启动通过，289项部署一致。先前 TwoP1 数据保留为历史批次。当前施工与验收状态见[综合实施报告](docs/versions/v9/V9.3.md#source-c4415981e7d3)、[综合验证报告](docs/versions/v9/V9.3.md#source-1fb542743b28)和[实机清单](docs/versions/v9/V9.3.md#source-963a998f37fc)。

此前 V9.3.6.3 TwoP1 历史批次已部署：历史事件之后漏召回及旧摘要整轮降级已修正，来源/Forget/预算合同保持；430/430发布组、9116次合成A/B与隔离双启动通过，289项部署哈希一致。真实CK3/Provider/Soak/远端CI待验收。详见[实施报告](docs/versions/v9/V9.3.md#source-1ab67ea12856)、[验证报告](docs/versions/v9/V9.3.md#source-2ea0222aac45)、[旧档兼容](docs/versions/v9/V9.3.md#source-e40f70bfa876)、[性能A/B](docs/versions/v9/V9.3.md#source-efa24012e298)。

V9.3.6.2 优化候选已本地部署：保守候选目录缩减跨 Pair 读取，常规5／30／100／300关系性能门槛及来源安全专项通过；修复历史分句和局部否定，新GLM默认显式、未验证90K兼容Custom，已有Auto由用户选择。427／427发布组及隔离窗口通过，289项部署哈希一致；真实CK3／Provider／Soak／远端CI分开验收。[实施报告](docs/versions/v9/V9.3.md#source-1873df7cc39d)、[验证报告](docs/versions/v9/V9.3.md#source-236538140d2f)、[性能A/B](docs/versions/v9/V9.3.md#source-4ec33e321832)、[Context说明](docs/versions/v9/V9.3.md#source-1b4ca612dc85)。

历史 V9.3.6.1 修复候选已完成本地部署（422组发布回归与隔离Electron通过）：[实施报告](docs/versions/v9/V9.3.md#source-8927f69f5009)、[验证报告](docs/versions/v9/V9.3.md#source-0c0cac873b56)、[上下文兼容说明](docs/versions/v9/V9.3.md#source-61aee8f10d56)。修复当前／未来语句的历史误授权和 Recent1 条目去重，扩展 Auto／Custom Context 设置；沿用 V9.3.6 的记忆硬上限与会话冻结，规模检索按测量证据处理。真实 CK3、Provider、Soak 和远端 CI 单列，旧报告作为历史证据保留。

历史 V9.3.6 玩家中心记忆发布候选：[实施报告](docs/versions/v9/V9.3.md#source-0422527c8360)、[验证报告](docs/versions/v9/V9.3.md#source-90f5c906286b)、[Token 与缓存对比](docs/versions/v9/V9.3.md#source-0af06f7e95b4)、[兼容与退役审计](docs/versions/v9/V9.3.md#source-8e36e41b8c89)。每位回应 NPC 的固定历史只锚定当前玩家：最近 1 篇 Legacy、合法官方追忆、预算内尽量完整的玩家关系事项簿。固定文本首次构造后冻结；第三人仅提名为 L0，不读取其历史索引或原文；明确历史关系询问为 L1，每目标至多 16 条事项、零原文；具体历史经过为 L2，共享预算内至多 2 篇经来源键和修订号复验的摘要。2／3／4+ 人采用 16%／18%／20% 与 4800／5600／6400 Token 上限，并取无记忆 Prompt、输出预留及 Provider 安全余量允许的较小值。保持 NPC→NPC 定向摘要写入、Legacy、Forget、信件、官方行动及世界线合同。实机、真实 Provider、Soak、远端 CI 单列待验收。


历史 V9.3.5 Pair Memory Index 候选：[实施报告](docs/versions/v9/V9.3.md#source-adce24c9d667)、[验证报告](docs/versions/v9/V9.3.md#source-cc2e8da3d33b)、[索引与来源合同](docs/versions/v9/V9.3.md#source-8eafdcc3251a)。合同为 Recent1 + 本地 Owner→Counterpart Pair 事项索引，并按已验证来源定位 1–2 篇确切 Legacy 摘要；Temporal 与 Mentioned 各自最多 3 项，共享 10%／12.5%／15% 与 3600／4500／5400 Token 总预算。不新增模型提取请求；Durable、Year/Life 生成和后台重建继续退役。映射、构建及验收状态以报告为准；CK3、Soak 与远端 CI 尚未签署，不宣称 Full Freeze。

历史 V9.3.4 Durable 完全退役与 Legacy Summary：[实施报告](docs/versions/v9/V9.3.md#source-bc6bd4bbafbe)、[验证报告](docs/versions/v9/V9.3.md#source-88fc17e6ab27)。当时 Recent2、官方追忆候选及 Extra 的配额仅保留为该版本验收快照，不代表 V9.3.5 候选合同。Workshop 2.0.5、Official Action 2.0.3、协议 3.0 与存储 2.5 保持；Durable 生产读写及 Year/Life 生成已退役。

历史 V9.3.3.1 修复（2026-10-14）：修复 Windows 检出图标损坏、Coverage 跨会话来源误关联、明细翻页和 Durable 跳转 Loading。四段 App 版本启动兼容；当时不付费或清理历史。详见[实施](docs/versions/v9/V9.3.md#source-2ef2c1b7d794)和[验证](docs/versions/v9/V9.3.md#source-cf56e1311a3f)。

历史 V9.3.3 候选（2026-10-14）：重要来源按时间区间优先送审，曾增加 Legacy–Durable 只读来源关联；Year/Life 服务、UI 和磁盘派生召回退役。V9.3.4 已进一步退役 Durable 生产链。详见[实施](docs/versions/v9/V9.3.md#source-d9cd1f716754)和[验证](docs/versions/v9/V9.3.md#source-cbe4d33325da)。

历史 V9.3.2（2026-10-13）：修复 Durable 无效生成、输入膨胀及重复恢复；修正取消/多 Effect 派发证据，Core/UI/App 同步为 9.3.2。详见[实施](docs/versions/v9/V9.3.md#source-0cff32f793a3)和[验证](docs/versions/v9/V9.3.md#source-2c1e86935dbb)。

这里是版本变更的单一入口。除顶部当前候选及其后续收口条目外，以下内容均按当时版本保留为历史快照。详细设计和测试证据保留在链接目标中，本文件只维护版本顺序、用户可见摘要和文档索引。

历史 V9.3.1修复候选：[实施](docs/versions/v9/V9.3.md#source-8e8eb0ceb522)、[验证](docs/versions/v9/V9.3.md#source-899933885888)、[台账](docs/versions/v9/V9.3.md#source-d2866e20e761)。Gemini原生缓存／思考及总量正确保留，候选输出不重复扣思考，部分流尾帧不丢已知用量；Action失败不误标已接受，并保留真实命令的待回执入口。无新API调用，正式App/UI仍9.2.0/V9.2，CI／CK3／Soak单独验收。

历史 V9.3 Provider Platform候选：[实施](docs/versions/v9/V9.3.md#source-248b79b63717)、[验证](docs/versions/v9/V9.3.md#source-aa1687f09c2d)、[支持／问题台账](docs/versions/v9/V9.3.md#source-1d3dd9fd67bb)。统一七服务商能力／严格完成／原生与估算用量、取消及有界重试；正常出站保持，未知或部分Action不执行。正式App/UI暂保持9.2.0/V9.2；本轮实机和最终SHA CI分别签署。

历史 V9.2.3 候选（2026-10-13，GLM收益HOLD）：[实施](docs/versions/v9/V9.2.md#source-ee239da3ae34)、[验证](docs/versions/v9/V9.2.md#source-f4752750bd9b)、[台账](docs/versions/v9/V9.2.md#source-63c91bd9cfda)。退役Year/Life自动模型生成，保留Durable、Detail/Legacy与合法旧档，按来源证据处理派生失败恢复，信件接受明确退役状态。GLM三版本出站一致，原生长上下文独立取证；正式App/UI保持9.2.0/V9.2，人工Gate未齐不签冻结。V9.3.4 后续退役了 Durable。

V9.2.2 候选（2026-10-12，缓存收益 HOLD）：[事故与实施](docs/versions/v9/V9.2.md#source-aab9e6ee32ae)、[验证](docs/versions/v9/V9.2.md#source-b9939ced002e)、[台账](docs/versions/v9/V9.2.md#source-c3c14ee3296d)。核对 14 次 Durable 低命中事故，修复异步等待后及内部重试前的 Forget 来源竞争和跨 Owner 归因；增加默认关闭、内存有上限的匿名请求树诊断。合成重复来源暖缓存正常，长冷证据／恢复成本仍需实机追踪；正式 App/UI 保持 9.2.0/V9.2。

V9.2.1 候选（2026-10-12，缓存效果 HOLD）：[验证](docs/versions/v9/V9.2.md#source-1f73e36871b4)、[基线](docs/versions/v9/V9.2.md#source-d721dae1fe29)、[移交](docs/versions/v9/V9.2.md#source-cb6a696a5431)。固定 Durable System、动态 User 额度；每次请求前刷新 Forget，避免二分重试及后续分块发送已忘内容。修正跨端点零命中诊断并明确实际 v813 布局；新增只读匿名缓存报告。未取得可比原生增益，不升级正式版本、不签发冻结。

V9.2（2026-10-11，应用边界与 JSON 仓储）：[验证](docs/versions/v9/V9.2.md#source-435b8cd9a2a7)、[端口](docs/versions/v9/V9.2.md#source-b4a7206d5b03)、[权威与恢复](docs/versions/v9/V9.2.md#source-e419ea1084a4)。七域薄边界委托既有服务；Memory4 候选帧与授权正文分离，修复遗忘竞争和链接路径缺口，复用现有多文件 journal；构建输出保护和部署回执恢复加固。新增同 ID 改名摘要目录自动合并、日期排序及长期／年度／人生记忆保留，合并前备份、冲突阻止覆盖、中断可回滚。项目／UI V9.2、App 9.2.0；其他协议版本保留。

V9.1（2026-10-11，源码与构建）：[构建说明](docs/versions/v9/V9.1.md#source-6765aa1852c9)、[验证](docs/versions/v9/V9.1.md#source-129ce360acd7)、[架构移交](docs/versions/v9/V9.1.md#source-40cd087d25a9)。按旧总路线建立 282 文件可编辑 JS 源与确定性 Main/Preload/Renderer 资源构建；锁定既有 vendor 和许可清单，CI 先构建再运行原门禁。项目／UI V9.1、App 9.1.0，Mod 2.0.5 和 Memory4 保持；业务重构留至后续阶段，旧 Electron 壳未重编译。

V9.0（2026-10-11，本地工程LOCAL_PASS）：[实施与验证](docs/versions/v9/V9.0.md#source-7f8563a38eee)。冻结V8，保留历史反例修复CI checkout；加入默认关闭的有限脱敏性能诊断；Three-Mod工程和QA独立迁出，本体保留正式CK3 Bridge。本地409/409发布组和隔离实际窗口诊断通过；远端CI／实机采样待上传与复测，总体HOLD，未签发完整PASS。

V9.0 版本对齐（2026-10-11）：[版本与验证](docs/versions/v9/CONTRACTS.md#source-7b709dd3a0b3)。核心 9.0、App 包 9.0.0、VOTC Workshop Mod 2.0.5，前端与主题预览同步；Memory Engine 4.0、协议 3.0 和摘要存储 2.5 保持。AGENTS、README 与当前文档同步，历史记录不改写。

以下兼容版本为V8历史记录，独立项目当前维护入口见 [CK3-Three-Mod-Compatibility](https://github.com/wsdsb-111/CK3-Three-Mod-Compatibility)。

Three-Mod 1.0.6（2026-10-10）：[同级官职唯一持有](docs/versions/v8/V8.15.md#source-eaae57dc4b7a)。新同级任命必须交接旧同级官职，扩展至县、公、王、帝；各级分别保留最后获授目标，县携男爵领，世袭和其他政府例外保持。实际 CK3 结果仍待重启验收。

Three-Mod 1.0.5（2026-10-10）：[王国平级调任复查](docs/versions/v8/V8.15.md#source-aa22ab5627d8)。保留平级候任，补查实际获授新王国后未交出的旧任命王国及其外区公爵；追加政府转换复查。多目标不猜测，世袭和军镇兼任保留。具体游戏结果仍待重启 CK3 验收。

Three-Mod 1.0.4（2026-10-10）：[流官继任与层级校正](docs/versions/v8/V8.15.md#source-4fa9423ff065)。允许合法异地候任者接任旧公国；补齐辞官／替换官员、平级换任、获得头衔和封臣改隶的地域检查，保护合法副王国与世袭。具体旧档结果仍待重启 CK3 验收。

V8.15.2 运行与流官兼容修复（2026-10-10）：[空闲载体](docs/versions/v8/V8.15.md#source-fa33f3faf77a) 避免空 Effect 警告；[正式消费桥](docs/versions/v8/V8.15.md#source-77f182135b2f) 不再因残留对话状态停止；[Three-Mod 1.0.3](docs/versions/v8/V8.15.md#source-88ebeeb51430) 约束跨官区封臣与旧低级流官交接。已有信件／ACK 保留，本轮真实游戏验收单列。

V8.15.2 密集年度压缩修复（2026-10-09）：补齐条件原文与日期预算约束，质量失败可带反馈修正一次；单年失败继续后续年份，阻止不完整人生生成；页面显示最终失败年份。详见[审查与实施报告](docs/versions/v8/V8.15.md#source-c9c263e92ee8)，真实已有记忆重建待用户验证。

V8.15.2 修复5（2026-10-09）：补齐停机/reader 重启回执恢复与原子接收证明，归档失败不重寄；DATE 分块冷扫描后按新增字节读取；Year 1500/Life 1000 分离，来源和获知时间保护保持。详见[实施报告](docs/versions/v8/V8.15.md#source-258f035c9060)，已有年度/人生及真实 Provider 压缩待用户验收。

V8.15.2 年度与人生记忆热修（2026-10-09）：未知事件日期来源按用户确认的获知年份归档，保留“本年获知，事件日期未知”标注并恢复人生来源；无合格来源时显示原因。详见[审查与修复报告](docs/versions/v8/V8.15.md#source-51d86bdb7169)，真实已有来源重建待本轮验收。

V8.15.2 实机验收更新（2026-10-09，用户确认）：信件归档、旧计时管道退役后卡顿改善及日期/信件持续正常、年龄刷新、多人披露、跨 Provider、缓存遥测和长时间运行均通过；用户另确认跨 NPC 对话没有内容泄露。详见[阶段验收记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735--第一百七十六阶段v8152-用户实机验收补记2026-10-09)。下方为各轮实施时快照。

V8.15.2 旧信件计时管道退役（2026-10-08）：停止旧 GUI runner、blur 设置、`letters.txt` 主动执行与 App 日期 rearm，保留原生 DATE 和正式投递/ACK/记忆归档；旧 A1 禁用，诊断从 A2 起步。用户于 2026-10-09 确认退役后卡顿改善、日期和信件持续正常。详见[本轮报告](docs/versions/v8/V8.15.md#source-a266cec81f47)。

V8.15.2 信件记忆归档热修（2026-10-08）：宝物创建后通过准确绑定信件、战役与双方的日志回执启动归档，使用原双方来源快照；双向摘要与逐 Owner 长期/年度/人生记忆可独立重试，不重发宝物。用户于 2026-10-09 确认信件归档验收通过。详见[本轮报告](docs/versions/v8/V8.15.md#source-8990505464cc)。

V8.15.2 日期桥与日志监听热修（2026-10-08）：新增独立于对话/信件窗口的全局原生日期读取，修复监听重启等待 flush 卡死；A2 执行确认不依赖日期，待投递信件和未知效果防重放保持。详见[本轮报告](docs/versions/v8/V8.15.md#source-bcd9a4b621c7)，CK3 日期、宝物与摘要实机 Gate 待用户。

V8.15.2 信件生命周期热修（2026-10-08）：移除写信事件对日期 runner 计时器的重复清理，统一由既有子事件完整重建。保留待投递信件、宝物/ACK 与接收后摘要门禁；世界记忆当前日期保存已获用户实机确认。详见[本轮报告](docs/versions/v8/V8.15.md#source-dde4f47020cc)，信件实机 Gate 仍待用户。

V8.15.2 日期链路热修（2026-10-08）：修复正式 init 日期字段误读，持续 DATE 同时提供游戏日数和日历日期；信件启动改用独立命名子钩子追加，保持队列和接受后摘要门禁。详见[本轮报告](docs/versions/v8/V8.15.md#source-d640b80d83cd)，实际宝物投递仍待用户重启验收。

V8.15.2 后续热修（2026-10-08）：封堵默认头衔别名和远程收件人运行时地点泄漏；信件 runner 对话期间不自毁，在 after-lobby 启动，日期按物理载入边界隔离且不重发未知效果。世界记忆保存结果就地可见，可搜索已验证全名并选择当前玩家；五种知情范围保持独立授权。详见[后续报告](docs/versions/v8/V8.15.md#source-d7355c018ce5)，配套 Mod 与实机 Gate 单列。

V8.15.2 陌生角色记忆防护（2026-10-08）：召回与转述同时核验原始 `knownBy` 和知情索引，同名摘要按准确人物对/Campaign 过滤；封堵非本人首都资料绕过，保留 Self，加强无来源传闻限制。首轮指纹只匹配自身官方追忆，未证实旧私聊注入；首都线索的确定性入口与其他未定案细节分开记录。详见[排查与修复报告](docs/versions/v8/V8.15.md#source-034e27525660)，真实 GLM / CK3 Gate 待用户。

V8.15.2 界面热修（2026-10-07）：世界记忆保存期间的后台更新不再吞掉保存结果或错误；摘要默认按日期降序显示，增加排序切换按钮且保留原文件索引。详见[热修报告](docs/versions/v8/V8.15.md#source-3d4ca8f09562)；该阶段完整发布 387/387、隔离窗口通过，CK3 实机复测待用户。

V8.15.2 修复2（2026-10-07）：补齐“将是／将为”和“明天／以后”等未来身份误披露；NPC 问玩家时，真实 user 裸年龄回答可被合法旁听者学习。问答之间隐藏 spoken 或未验证消息打断裸回答，系统及非发言事实不误打断，完整自报独立。详见[实施报告](docs/versions/v8/V8.15.md#source-75ed2fb0892e)，不改 Memory4 主架构、特质白名单或 Mod 发布结构；实机 L21-L25 待用户。

V8.15.2 修复1（2026-10-07）：拒绝“将成为／会成为／会是”等未来头衔与特质披露；多人场景的合法旁听者可从唯一具名目标的完整年龄问答获知年龄。问题和回答双证据、Owner/Campaign、插话与听见边界、遗忘撤权及当前/历史年龄分离保留。详见[实施报告](docs/versions/v8/V8.15.md#source-821d328c40ad)，不改 Mod 部署、白名单或 Memory4 主架构；实机 L16-L20 待用户。

V8.15.2（2026-10-07）：首次回复前按实际同场人物保存直接观察，覆盖原可观察白名单并补上伤疤、瞳孔浑浊、麻疹与虚弱，NPC 对自身仍知晓全部特质。统一 canonical 特质读取，修复动态特质/手工认知/缓存、动作副词与未来身份误披露、来源弹窗竞态，以及年龄问答省主语和自报比较后缀漏记。合法年龄披露后 UI/Prompt 随 CK3 真实年龄刷新，历史证据不改，授权仍按 Owner 隔离。详见[实施报告](docs/versions/v8/V8.15.md#source-5db66c1da43a)，App 与 Mod 独立配套发布，实机 Gate 待用户。

V8.15.1 界面优化（2026-10-06）：统一中文阅读字体、取消大字距与模糊阴影，降低主题背景干扰；导航、记忆/世界书标签和提示词控件自适应换行。修复语言菜单浅色文字、出屏定位及窄窗顶部按钮被拖动层遮挡。保留三主题资产、用户对话字号与所有功能/存储合同。详见[界面实施报告](docs/versions/v8/V8.15.md#source-c4175279e2ff)。

V8.15.1（2026-10-06）：修复世界线信仰链、文化映射与关系空引用，补齐记忆恢复及年度/人生视图交接，修复 canonical-only 召回与详情刷新旧正文竞态。公开头衔/特质支持来源明确的自报和他人直接发言，验证后独立于长期抽取保存；姓名继续用于主体识别。详见[实施报告](docs/versions/v8/V8.15.md#source-128387404a77)，真实 CK3/Provider/Soak 待用户 Gate。

V8.15 修复1.1（2026-10-06）：补齐未拆分显式 Legacy 的 Overview 槽位，非目标 Derived 不再遮蔽它，既有目标、通用查询和 1200 token 上限保留；删除根目录误留空文件 `__invalid__`。详见[小型收口报告](docs/versions/v8/V8.15.md#source-aa9fc7d0c608)，实机 L5-L9/Provider/Soak 待用户 Gate。

V8.15 修复1（2026-10-06）：修复显式人物 Legacy 候选被无关长期条目挤出最终请求的问题，包括超长摘要预算裁剪；不确定的持久遗忘失败回滚，不再静默删除可见摘要。新增旧残留只读审计及逐条确认遗忘，来源不明或共享正文无法分离时保留。详见[实施报告](docs/versions/v8/V8.15.md#source-e81d08fa2765)；真实 CK3/Provider/Soak 仍待用户 Gate。

V8.15 Memory4 召回与删除一致性（2026-10-06）：修复多人在场遮蔽显式人物历史召回；摘要删除接入持久遗忘，覆盖长期、年度、人生、披露、恢复和缓存，保留同场其他人物对的有效来源。部分迁移、超长 Legacy 与历史承诺仍可安全召回。验证与旧数据限制见[实施报告](docs/versions/v8/V8.15.md#source-5de6a96d9370)；真实 CK3/Provider/Soak 待用户 Gate。

V8.14.2 天朝制任命兼容热修（2026-10-05）：Three-Mod 1.0.2 对已持有王国级及以上头衔的封臣竞争较低头衔额外扣 10000 分，接入文武总督两条任命链，保留其他继承规则；同步汉番依赖名 0.55。已部署本地 Mod，专项、独立 QA 和完整发布 367/367 通过；扣分不等于硬移除候选，CK3 实机仍待用户确认。详见[实施报告](docs/versions/v8/V8.14.md#source-923846b25ae2)。

V8.14.2 P0 第三人记忆召回修复（2026-10-05）：当前轮 NPC 发言提到 D 时，B/C 可召回各自保存、正文提到 D 的旧摘要；Memory4 合并玩家查询与 NPC 本轮提及实体，并用最长唯一姓名匹配避免短名误命中长名。Owner、Campaign、knownBy、歧义及未来日期门禁保持。专项 40 组与当前轮/代词 TTL 回归通过；完整发布门禁在首组被 Windows 沙箱原子重命名 EPERM 阻断。详见[实施报告](docs/versions/v8/V8.14.md#source-05f11f3feb6b)。

V8.14.2 修复4收口（2026-10-05）：动作型直接引语不再因缺少冒号/标准说话动词而误归给当前 fragment speaker；先按最长唯一角色姓名/昵称解析说话者，第三人、歧义、复合主语与随从归属 fail-closed，内心/转述/书写来源门禁保留。完整发布 367/367、独立复审与隔离 UI 38 张截图通过；CK3 L1-L4、Provider/缓存/Soak 仍交用户，不签发 Full Freeze。详见[修复4实施报告](docs/versions/v8/V8.14.md#source-8bd3818fa020)。

V8.14.2 收口修复（2026-10-05）：第三人明确对白可披露当前头衔/特质，唯一昵称可绑定人物但不暴露真名；旁白、传闻、歧义仍拒绝。Fact Epoch 防止同事实消失再出现时复活旧自动/手工认知，隐藏标记保留。App/Mod 按方案 B 独立发布并明确必需日期补丁。完整发布 367/367、独立 GPT-6 Luna Max QA、隔离 UI 38 张截图通过，真实 CK3/Provider/缓存/Soak 仍交用户，不签发 Full Freeze。详见[收口修复报告](docs/versions/v8/V8.14.md#source-0a754c11f63b)和[外部运行依赖](docs/EXTERNAL_RUNTIME_DEPENDENCIES.md)。

V8.14.2 信件与记忆重试热修（2026-10-05）：防止旧接受通知提前消费排队回信；信件接受后生成双向摘要和长期记忆，失败只补归档、不重发。对话结束后恢复重试，模型整理联动长期、年度和人生记忆，手工版本保留，部分失败明确展示。详见[本轮实施报告](docs/versions/v8/V8.14.md#source-321423efddc5)，实机宝物与弹窗仍需用户验收。

V8.14.2 姓名/关系/披露热修（2026-10-05）：长期记忆接入已有关系和来源姓名，区分“记忆持有人”与“主人”；原话可验证披露不再依赖摘要逐字复述，人物认知展示披露时年龄与获知日期。用户确认长期记忆生成 PASS；旧错误正文不自动修改。本地完整发布 359/359、独立 QA 14/14、隔离 UI 38 张截图通过，新改动实机 Gate 仍交用户。详见[姓名与披露热修报告](docs/versions/v8/V8.14.md#source-d9164572f606)，下方结果保留为历史快照。

V8.14.2 摘要/记忆事故热修（2026-10-04）：恢复对话结束后普通 Legacy 摘要编辑；当前知情 Owner 可成为相关记忆实体，全部候选校验失败不再记为无长期事实，恢复快照与原摘要保留。官方只读及 Memory4 跨战役/归档写入限制不变，旧空记录不自动补生成。隔离窗口 36 张截图与普通摘要实际保存通过，真实 Provider/CK3 复测交用户。详见[热修报告](docs/versions/v8/V8.14.md#source-b5ea8c3668b9)。下方 352/352 等为 Disclosure 阶段历史快照。

V8.14.2 Owner-scoped Disclosure（本地实现与门禁通过；CK3/Provider Gate 待验收）：对话 Finalization 与校验通过的信件正文可逐项记录当前头衔/特质披露，仅进入合法收听者自己的 Memory4 Known Entity；手动已知/未知受 revision 保护，当前 GameData 限制当前事实展示。新披露下一场生效，Nickname 默认可见，真名仍走身份识别。用户确认 V8.14.1 完整信件往返实机 PASS，历史 `NOT TESTED` 记录保留。当前 Manifest 为 352 个发布组、421 个分类文件、68 个历史归档；完整发布 352/352、独立 QA 31 PASS/0 FAIL、Letter 专项 7/7，隔离 UI Smoke 34 张截图与 startup smoke 36/36 通过。Disclosure CK3/Provider、cacheTelemetry 与 Soak 仍待用户 Gate，不宣称 Full Freeze。详见 [V8.14.2 实施报告](docs/versions/v8/V8.14.md#source-a897e1bc802c) / [阶段148](docs/versions/v8/OVERVIEW.md#source-bd3947cca735--第一百四十八阶段v8142-owner-scoped-disclosure)。

V8.14.1 前端内容同步（2026-10-04）：记忆、优化、世界书和诊断文案更新到当前实现，移除旧阶段标题；底部区分功能版本与 App 包版本。当前 Memory4 策略、官方/归档只读、无内容不强制生成，以及信件待实机和 GLM 调优延期边界同步显示；协议 3.0、2.5 存储、持久设置键与业务行为保持不变。详见[前端内容同步报告](docs/versions/v8/V8.14.md#source-7129c540f640)。

V8.14.1 实机事故热修（2026-10-04）：用户已确认陌生人首次对话和本次特质展示 PASS，信件未测试。兼容 Mod 1.0.1 已部署日期去重和 CK3 1.20 Rite 特质描述接口修复；Memory4 修复已保存认知被窄角色表或结束对话拦截的问题，归档按明确战役与日期只读查看，不能写入或跨战役回退。真实结束对话生命周期独立回归 10/10，完整发布 346/346，415 个分类文件、68 个历史归档。长期内容为空与缺官方导出继续显示真实空状态；新热修和真实 Provider/信件/Soak 待用户复测。详见 [事故热修报告](docs/versions/v8/V8.14.md#source-0261667a1a6a)。

V8.14.1 Traits 与 Memory4 收口（本地完整发布门禁通过，实机待验收）：开场世界线限于真实在场人物；Memory4 对话对象、承诺状态与信件历史按来源、Owner、Campaign、获得时间和知识 ACL 判定；Trait 分离 Self / Observed / Known，未知 Mod Trait 默认不向陌生观察者暴露。承诺绑定 P1 已修复并由独立 QA 确认；生产链 QA 16 PASS / 0 FAIL、Memory closeout 18/18；旧信件 fixture 由 `scripts/letter-pipeline-test-helper.js` 按真实 PromptBuilder 调用形态适配。`test-release.js` 344/344 发布组通过，manifest 413 个测试文件 / 344 个发布组 / 68 个历史归档，21 个 runtime 文件及 helper 语法检查通过。GLM Cache A/B 延至 V8.14.2，CK3 / Provider / 完整信件往返 / Soak 待人工 Gate；不等于 Freeze。详见 [V8.14.1 改进与收口报告](docs/versions/v8/V8.14.md#source-86a81c2ffe9d)。

V8.14-D/E Year/Life 与长期记忆管理（本地发布、独立 QA/隔离 UI 通过，实机待验收）：新增可追溯的年度/人生派生视图、手工冲突与重建，以及人物认知、Detail、来源和 Legacy 分层管理。D 专项 17 项、独立 QA 37 项与三主题/窄窗口 27 张隔离打包截图通过；完整发布 339/339 组、408 分类文件、68 历史归档。原摘要、旧存储与冻结前缀保留，真实 CK3/Provider/Cache/Soak 尚待验收。详见 [D/E 施工记录](docs/versions/v8/V8.14.md#source-892fd023196f)。

V8.14 玩家身份知情修复（本地输入合同及独立反例通过，实机待验收）：Prompt 明确后台姓名、头衔、在场或好感不能单独授权 NPC 识别玩家；明确关系、获准记忆、公开事实和正文介绍继续提供相应知识，化名不能授权后台真名。身份专项 13 组通过，缓存锚点和布局版本不变。详见 [本轮施工记录](docs/versions/v8/V8.14.md#source-892fd023196f--陌生人身份修复)。

V8.14-C Recall Planner（本地施工，实机与独立审查待验收）：A/B 由用户确认收口；正式 Memory4 与 Legacy 共享 2+1 和整包预算，明确时间不补其他年份，第三人只读回应者记忆，成功回复后提交私有历史/去重和事件链 Focus。冻结前缀、旧摘要和玩家数据不迁移。详见 [C 进度与施工报告](docs/versions/v8/V8.14.md#source-28911e136bde)。下方旧阶段状态为历史证据。

V8.14 信件到期重同步修复（本地回归通过，实机待验收）：后台 Mod runner 空闲时轮询 `votc.txt`，使日期恢复命令在对话窗口外也能执行；RunFileManager 非 Action 命令增加防重复执行保护。队列中的回信不再提前标记为已写入，信件摘要及记忆绑定当前 Campaign。CK3 实机投递与遗物生成仍待验证。详见 [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735--第一百三十五阶段v814-信件到期重同步与-campaign-标记修复实机待验收)。

V8.14 二人/多人摘要生成与失败恢复 Hotfix（本地回归通过，实机待验收）：移除可见性源文修复通过后仍强制二次生成的失败门槛；失败恢复复用已保存模型输出并重新执行严格来源、Presence 与可见性校验；重复失败熔断只阻止自动重试，不阻止玩家手动恢复。实机 Provider 的实际成功率尚未测量。详见 [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735--第一百三十四阶段v814-二人多人摘要生成与失败恢复可靠性修复实机待验收)。

V8.14-B Hotfix（A/B Gate 重开，实机待验收）：修复 Finalization 局部元数据失败拖垮 Narrative 的链路，增加摘要召回、恢复及真实 Provider 缓存只读诊断；其余事故结果及验证范围见[事故修复报告](docs/versions/v8/V8.14.md#source-e536a9481ce6)。旧摘要存储合同保持兼容，正式 Memory4 Recall 继续关闭。

V8.14 单篇摘要模型整理（实机待验收）：摘要管理器为普通已保存摘要提供逐篇“模型整理”，以现存摘要正文调用纯文本摘要请求，并通过 Owner 记忆投影更新；Campaign、日期等元数据保留，官方追忆排除。模型失败、截断、无变化或并发编辑时不覆盖原文。此功能整理现有正文，不恢复未保存的原始逐轮对话。334 组本地发布回归通过；打包 UI 与真实 Provider Gate 待验收。详见 [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735--第一百三十三阶段v814-摘要单篇模型整理按钮实机待验收)。

V8.14 跨 NPC 缓存前缀修正（GLM 实机待验收）：将仅以 `{{fullName}}` 区分角色的历史/RP 规则移入共用前缀，实际姓名仍随角色冻结资料绑定；其他动态模板不变。真实服务商返回零缓存 Token 的情况尚不能由本地 Prompt 修复保证消失。329 组本地发布回归通过。详见 [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735--第一百三十阶段v814-跨-npc-缓存前缀修正实机待验收)。

V8.14 东方王朝朝贡契约细化（实机待验收）：已建立朝贡关系后可另选羁縻、藩属、王化、互市、供奉或附庸契约；游戏端核验现有宗主与旧组，回读成功才显示完成，失败尝试恢复原契约。329 组本地发布回归通过，真实 CK3 模组与契约效果待验收。详见 [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735--第一百二十九阶段v814-东方王朝朝贡契约细化实机待验收)。

V8.14 双向朝贡 Action（实机待验收）：新增主动成为贡臣与宗主要求对方朝贡两种方向，支持玩家或 NPC 发起；通过 CK3 原生朝贡效果建立关系，并在同一命令内核验指定贡臣—宗主关系，不将 ACK 当成成功。329 组本地发布回归通过；合同类型和真实游戏效果仍待实测。详见 [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735--第一百二十八阶段v814-双向朝贡-action实机待验收)。

V8.14 关系 Action 召回改进（实机待验收）：扩大 Action 判断的近期对话窗口，补充双方明确确立关系的判例与误触边界；隔离七类标准关系脚本在 CK3 确认前的本地人物关系改动。`指导者`尚无正式关系 Action；关系 ACK 也不保证新 CK3 关系日志。328 组本地发布回归通过，B 回读 Gate 仍待补足和实测。详见 [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735)。

V8.14-B（CK3 回读接线，非验收版本）：新增按 Campaign/Owner 授权的人物认知画像、当前关系/Worldline 门禁，并由生产 debug.log 解析向关系变化判定供给稳定回读；只影响 Memory4 Durable 提取优先级，不接入旧摘要或实时 Prompt，正式 Recall 仍关闭。详见 [B 施工记录](docs/versions/v8/V8.14.md#source-bf0fcd55c2f7)。327 组本地发布回归通过，A/B 实机 Gate 待验收。

V8.14-A（施工中，非验收版本）：[Durable Core](docs/versions/v8/V8.14.md#source-9139203460dd)、[Sol 审查修复](docs/versions/v8/V8.14.md#source-16bdeeaea491)与 [Finalization 可见性收口](docs/versions/v8/V8.14.md#source-86653ded8ffc)。实时多人 RP 保持原样；新终局摘要按原消息、Presence、耳语对象及本地 `knownBy` 门禁写入各 Owner 的 Memory4，旧数据继续由 Legacy 召回。本地 326 组发布回归通过；本次独立复验和 CK3/Provider Gate 未完成，正式 Memory4 Recall 仍关闭。

V8.14-A P0 摘要修复（实机复测待验收）：可核验的跨源/Presence 混写改为本地安全拆段，避免反复完整生成；`public/world` 对话记忆也必须经人物知识索引才能召回，阻断 B 场泄漏给未在场 C；多人 Durable 提取与恢复最多双路并行。详见[收口及 P0 修复记录](docs/versions/v8/V8.14.md#source-86653ded8ffc)。7 项新增专项及 326 组发布回归通过，真实 Provider 耗时和 CK3 场景待复测。

V8.14-A 摘要热修（实机复测待验收）：修复二人终局摘要将前段“心里”之后的公开段落误判为私密，以及失败恢复被强制分块的问题；三人以上沿同一校验链路修复，并补分块 Presence 来源。详见 [收口及修复记录](docs/versions/v8/V8.14.md#source-86653ded8ffc)。28 项定向测试及 325 组发布回归通过；未宣称实机复测通过。

V8.13.2.2（322/322 本地发布组通过，CK3/Provider 与打包 UI Gate 待验收）：[Legacy Bulk Campaign Binding](docs/versions/v8/V8.13.md#source-36e9813b5889)。新增本对话文件和单一 Owner 目录两级 Preview→确认→原子提交；只填未绑定旧摘要，不覆盖已有 Campaign，不迁移官方追忆；等待 GameData 异步解析后再校验，缺少活动会话或 Campaign 时明确提示且不回退旧 Token；过期 Preview 零写入，当前 Recall 刷新且 Frozen Prefix 不变。未触发远端 CI。
V8.13.2.1（321/321 本地发布组通过，CK3/Provider 实机 Gate 待验收）：[Acceptance Hotfix](docs/versions/v8/OVERVIEW.md#source-bd3947cca735--第一百一十八阶段v81321-acceptance-hotfix)。多人对话时间保底改为实际提问者；摘要管理器新增逐篇、用户确认的旧 Campaign 绑定，并在终局 Episode 提交后重试迁移。诊断基于原始摘要目录统计；Coverage Patch 显示候选/选入数，截断时明确提示不完整。冻结前缀与存储合同不变。

V8.13.2（320/320 本地发布组通过，实机待验收）：[Temporal Recall & Worldline Coverage Closure](docs/versions/v8/OVERVIEW.md#source-bd3947cca735--第一百一十七阶段v8132-temporal-recall--worldline-coverage-closure)。Legacy 摘要仅在唯一终局/人物对证据下绑定战役；泛化记忆问句双轴召回并保障目标年份直接对话摘要。Broad WAR/近期事件以完整性判定覆盖，人物概况补齐多字段校验；补丁缓存绑定在场、场景、存档与战役变化。V8.13 冻结前缀合同不变。

V8.13.1（本地自动 Gate 通过，实机待验收）：[Frozen Worldline Coverage 补强](docs/versions/v8/OVERVIEW.md#source-bd3947cca735--第一百一十六阶段v8131-frozen-worldline-coverage)。开场世界线按战争、位置、状态等领域均衡选取并生成不入 Prompt 的覆盖清单；当前问题缺口才检索 ≤300 Token 的动态补丁，历史查询维持独立路径。900 Token 冻结预算、V8.13 缓存锚点和 Memory Engine 存储合同不变；真实 CK3/Provider 效果待验收。

V8.13（317/317 本地发布组通过，实机待验收）：[会话冻结前缀与动态尾部](docs/versions/v8/OVERVIEW.md#source-bd3947cca735--第一百一十五阶段v813-会话冻结前缀与动态尾部)。所有 Chat Provider 使用统一缓存布局；已选 NPC（含候场者）开场预取各自世界线，整场复用，实时状态、确认动作和时间召回留在动态尾部。新缓存锚点 `v8.13`；打包 Electron 冒烟受本机 GPU 子进程错误阻断，CK3/Provider 命中率待实测。

V8.12.1.2（本地自动 Gate 通过，实机待验收）：[Campaign 元数据与时间证据收口](docs/versions/v8/V8.12.md#source-af916fa119a6--v81212-campaign-元数据与时间证据收口2026-09-24)。Mention Profile 按当前战役过滤并在切换时重建；Event-Time 拒绝不属于本篇投影的幽灵 Memory ID，原始摘要文件不改。316/316 发布组通过；远端 CI、CK3/Provider 和打包窗口待验收。

V8.12.1.1（本地自动 Gate 通过，实机待验收）：[双时间记忆及审查修复实施记录](docs/versions/v8/V8.12.md#source-af916fa119a6--v81211-审查修复2026-09-24)。收紧 Campaign 召回隔离、修复摘要编辑时间证据与私有持久记忆 Event Time、时间焦点跨日期保持及中文时间问句识别；Windows 主题测试兼容 CRLF。315/315 发布组通过；远端 CI、CK3/Provider 与打包窗口待验收。

V8.12.1（原始施工，本地自动 Gate 通过）：[双时间记忆实施记录](docs/versions/v8/V8.12.md#source-af916fa119a6)。原始消息的时间证据经 Owner 投影写入摘要，按当前 CK3 日期分别检索事件与对话时间；多轮时间焦点及动态 Extra≤3 已接入。原始施工时 314/314 发布组通过；本机隔离 Electron 冒烟受 GPU 子进程启动故障阻断，真实 CK3/Provider 与缓存指标待验收，不宣称全局 V8 Full Freeze。

V8.12 第三部分：[Memory Engine 3.0 施工与验收记录](docs/versions/v8/V8.12.md#source-1605e6d78e72)。Recent2 冻结、动态 Extra3、摘要分块上限 64、原生官方追忆摘要与共享预算、只读 Save Shadow、GLM Cache v2 布局兼容及 Historical Retrieval Worker 已接入；2.5 存储合同保持兼容。**2026-09-24 用户明确确认 Part 3 实机 Gates 验收通过（用户报告）**，未回填逐项实测指标，历史自动化与隔离冒烟证据类别不变。该验收不等于 V8.12.1 验收或全局 V8 Full Freeze。

V8.12 第二部分 Review Fix：修复历史归档索引复制实体 ID、个人记忆泛化解锁私密历史、无实体 RANGE 立即失败、主头衔伪回退、人物 WarActor 漏 Realm、历史名称不可读、多实体误判、字段筛选覆盖、朋友/宿敌未启用却无诊断及索引/Checkpoint 错误码混淆；保留旧索引读取兼容和原子 `index.json` 迁移。详见[第二部分实施报告](docs/versions/v8/V8.12.md#source-3574f173458a)。真实 CK3/GLM Gate 仍待执行，不能记录 `V8.12 PART 2 = PASS`。

V8.12 第二部分：[历史检索与时间线](docs/versions/v8/V8.12.md#source-3574f173458a)。新增 AS_OF/RANGE、人物/头衔/战争变化点、Character/Title/Faction/Unknown WarActor、独立 Historical Scope、Historical Canon、Branch-safe Cache 与开发者诊断。历史内容只进入 Dynamic Tail，普通 Current Query 与 Stable Prefix 不变；检索默认开启、Prompt 注入默认关闭。309/309 发布组与隔离 Electron 冒烟通过，当前等待两阶段真实 CK3/GLM Gate，尚未记录 `V8.12 PART 2 = PASS`，未进入第三部分。

V8.12 第一部分世界书修复：历史候选按当前存档 Runtime ID 去重，未实例化的同名模组定义不再制造假重名；修复玩家 Live 姓名源，并支持从存档家族名及可靠本地化姓名召回普通角色。保留真重名与绑定冲突保护，重启后需重建旧检查点。详见[第九十七阶段](docs/versions/v8/OVERVIEW.md#source-bd3947cca735)。

V8.12 第一部分：[安全收口与 Temporal Archive 底座](docs/versions/v8/V8.12.md#source-5c6f1d29141b)。Legacy 摘要按 Owner × Counterpart 遗忘；本轮观察压过旧地点，Self 社会关系仅 Runtime；清理 Episode 无用引用。新增默认关闭的独立 Shadow gzip 归档、索引和诊断，保留旧 Checkpoint，不注入历史 Prompt；摘要失败不再转录原文冒充成功；保留恢复快照，并可在摘要页重新调用当前摘要模型补生成。五项第一部分实机 Gate 已由用户确认通过，记录为 `V8.12 PART 1 = PASS`；随后已进入第二部分。[V8.8 用户百年验收回填](docs/versions/v8/V8.8.md#source-9ca28c865264)与本阶段验证分开记录。

V8.11.1：[一致性与知情边界收尾](docs/versions/v8/V8.11.md#source-60e632561bc2)。旧配偶不再凭 Checkpoint 获得行踪，多人物直接观察完整接入；摘要编辑同步内部记忆，Legacy 删除安全映射，记忆派生 owner-status 纳入全量遗忘。Self 地点使用统一可读事实，当前年份查询保留当前 Intent，动态 fullName 不再影响 GLM 稳定前缀，非标准战争增加跳过诊断。305/305 发布组和隔离 Electron 冒烟通过，真实 CK3/Provider/Soak Gate 待验收。

V8.11：[世界事实召回与知情边界](docs/versions/v8/V8.11.md#source-e1b571bf410d) / [实施记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735)。补齐无年度变化时的活跃战争召回、动态国号和攻守双方语义；以游戏生死替代历史命运，行踪仅向获准亲友或直接观察者提供。查询事实优先保留，修复跨参与者召回缓存和多战争匹配排序；新增内容保持在 GLM Cache v2 动态尾部。303/303 发布组、隔离 Electron 冒烟通过，真实 CK3/Provider 与 Soak Gate 待人工验收。

V8.10.2：[Memory 删除一致性与 GLM Cache v2](docs/versions/v8/OVERVIEW.md#source-bd3947cca735)。清除全部摘要现在同步清理 Structured Memory、索引、人物知识、配对索引、Recovery、当前会话 Recall 和 Character 兼容缓存；单条或单人物删除按 Owner 撤销知识，不会让其他知情者错误失忆。GLM Prompt 改用四级生命周期和显式 Stable/Live DTO，缓存前缀只保留全局规则、会话日期/时代、回应者稳定身份及稳定血亲；诊断页新增各生命周期 Token、实际前缀指纹和首变化 Block。302/302 发布组及隔离 Electron 冒烟通过，真实 GLM/CK3/Soak Gate 待人工验收。

V8.9.1 后续：[真实 Request Diff 实施报告](docs/versions/v8/V8.9.md#source-e9b11c4134c3)。Synthetic GLM 缓存路径诊断完成后移除，诊断页改为自动捕获真实 Chat Request；新增 Route/Conversation/Responder Scoped Prefix、消息/Block/Chunk Diff、Effective Parameter/Endpoint Diff、Provider Alignment、Prefix/时间桶、同 NPC/换 NPC 聚合和脱敏导出。真实 GLM/DeepSeek、CK3、RP 与 Soak Gate 待人工运行。

V8.9.2（已被测试2诊断工具替换）：原 TTL 探针代码、专项测试和实施报告已删除；正式 Prompt、Action、关系、Memory、Worldline 与 Summary 合同保持不变。

V8.9.1：[缓存统计与 Runtime Profile 补全](docs/versions/v8/V8.9.md#source-1e9d9b4e34db)。修复 OpenAI-compatible 嵌套缓存计数丢失，唯一匹配 Raw Usage 恢复历史报表；新增请求间隔和公共前缀未命中诊断。此前延期的人物字段拆分启用 v7，实时状态每轮刷新，支持回退 v6/v5。299/299 发布组与隔离 Electron 通过；GLM 的服务端缓存未命中、RP 和 Soak Gate 待继续验收。

V8.9：[主对话多模型缓存实施](docs/versions/v8/V8.9.md#source-d1a6bd6fce92)。聊天 Prompt 改为 v6 稳定前缀/动态尾部布局，并保留 v5 回退；Family Facts 字节内容、关系解析、Memory/Worldline 语义及 Action/Summary Prompt 均不改。独立诊断页新增脱敏 Outbound 指纹、相邻公共前缀/首差异 Block、Provider 缓存三态和 reasoning/visible TTFT。可显式创建 `GLM53F-Low` 与 `DSV4F-0731` 两个 NPC 对话预设，创建时不切换 NPC、Action 或 Summary。Runtime Profile Split 延期到 V8.9.1。297/297 发布组、366 个文件分类和隔离 Electron 诊断页导航通过；真实双 Provider、CK3、RP 与 Soak Gate 待人工验收。

V8.8.5：[审查问题与扩展亲属改进](docs/versions/v8/V8.8.md#source-b5007cff8177)。修复后排动作提前超时、RunFile 非原子重写造成的偶发 ACK 丢失及 STALLED 永久阻塞；DeepSeek 两项 Action 优化默认开启，OpenAI-compatible 增加 Action Schema 标准/兼容传输模式。另修复多金额误覆盖、好感度提前报成功和空年龄误报 0 岁；旧英文模板按 CK3 家谱、性别与长幼输出堂表兄姐弟妹、叔伯姑舅姨和祖辈。流式 Provider Token 统计保留 usage-only 尾块并兼容 Gemini usage，无原生 usage 时以明确估算值记账；摘要链路未改。新增独立智谱 GLM 官方服务商，提供官方端点、GLM 推理强度/清除历史思考设置，以及缓存和推理 Token 归一化；“世界书”右侧新增独立诊断页，支持 Raw/Normalized Usage、缓存探针、clear_thinking A/B、最近记录与脱敏导出。293/293 发布组及隔离 Electron 冒烟通过，用户已确认关系与动作实机恢复，真实 GLM API、缓存命中与长时 Gate 待继续验收。

V8.8.4：[关系与动作事故修复](docs/versions/v8/V8.8.md#source-24618219ff00)。修复旧英文人物脚本读取中文性别、日期探针队列阻塞、动作 NPC 索引及重复执行风险；金币/好感度改为同命令前后回读，ACK 不再表示效果成功。290/290 发布组、隔离 Electron 冒烟通过；关系实机通过，最新动作补丁等待 CK3 复测。

| v8.8.3 Sol 最终正确性审查 | 金币 Effect 在同一 RunFile 内追加双方实时金币回读，ACK 后精确核对才完成；命令丢失不再视作 ACK，玩家显式金额覆盖模型漂移；在场/Family/Mentioned 共用 Current Truth，canonical 冲突与缺失均 fail-closed；289/289 发布组通过，真实 CK3 Gate 待执行 | [Sol 最终审查](docs/versions/v8/V8.8.md#source-3c10089bdc67) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.8.3 Terra Action 回读确认与人物当前事实 | 金币动作不再乐观改写本地状态；RunFile ACK 后重读 CK3 数据，双方金额精确匹配才标记 CONFIRMED；未确认/状态不一致保持失败。被提及人物与 Family Fact 共享当前亲属事实，canonical Runtime 性别优先且 relation-side 冲突可诊断 | [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.8.3 Luna Action 生命周期可观测性 | 为 Action 历史、会话反馈和 Renderer 增加 SELECTED/VALIDATED/DISPATCHED/CONFIRMED 及失败态字段；已发送但未获 CK3 确认的动作显示为待确认，不提前宣称成功；新增生命周期与 UI 静态回归 | [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |

| v8.4.2 P0 热修 | 修复世界线页首次打开时 Prompt 诊断尚未生成导致 Renderer 崩溃、界面消失的问题；候选数组安全回退，新增首屏渲染回归 | [V8.4.2 Sol 最终审查](docs/versions/v8/V8.4.md#source-bbf0edf4c71a) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |

| v8.5 Terra 前置缺陷修复 | 历史映射支持完整索引查询与可读岳飞绑定；诊断正确区分当前玩家“赵思昭”和历史别名未命中；精确人物命中跳过高成本 Localization reverse lookup，并加入 Renderer 查询防竞态 | [V8.5 Terra 实施报告](docs/versions/v8/V8.5.md#source-060f8ca00d7c) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |

| 版本 | 重点 | 详细记录 |
| --- | --- | --- |
| v8.8.2 P1 配偶/CI 修复 | 已故前配偶保持前配偶关系，不混入亡妻/亡夫；Prompt Order 不再依赖换行格式，Windows CI 增加手动触发、最小权限与超时；281/281 本地发布组通过，远端 Actions 待推送确认 | [V8.8.2 实施报告](docs/versions/v8/V8.8.md#source-7387c1e90c6e) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.8.2 配偶关系修复 | 已故状态按 `edge.from` 人物自身生死表达，现任/前任/已故配偶自然语言查询完全拆分；生产完整存档指纹与运行时人口属性 fallback 均可使缓存正确失效；中性称谓保持可解析，性别化称谓继续 fail-closed；280/280 发布组通过 | [V8.8.2 实施报告](docs/versions/v8/V8.8.md#source-7387c1e90c6e) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.8.2 亲属关系正确性闭环 | 修复兄弟姐妹长幼参照、出生日并列/缺失、性别冲突权威、多重亲属角色、Anchor/Target 未解析泄漏、配偶中立语义、Definition↔Runtime 一对一及 Targeted Graph 来源完整性；275/275 发布组通过，真实 CK3/Provider Gate 待执行 | [V8.8.2 实施报告](docs/versions/v8/V8.8.md#source-7387c1e90c6e) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.8 UI 主题背景补充 | 三个兼容主题键分别将整块外挂界面映射到游牧、骑士、水墨背景图；按钮继续作为主题切换控件；主面板、世界线、世界记忆与输入控件增加遮罩/不透明内容层和主题对比色 | [UI 主题背景补充](docs/versions/v8/V8.8.md#source-18a4b5c0d46e) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.8.1 第三方亲属关系锚点 | 将回应者、关系主体和目标人物拆分为独立 Runtime ID；支持姓名/头衔/府邸的第三方亲属查询、“得一子/女”性别 fail-closed、子女 alias 与可诊断输出；263/263 发布组通过，真实 CK3/Provider Gate 待执行 | [V8.8.1 实施报告](docs/versions/v8/V8.8.md#source-c1015a3f2a65) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.8 Sol 最终代码审查 | 修复原始家庭事实、确定性世界摘要、年度死亡 Delta、配偶状态与 Historical/Kinship 性别仲裁旁路；关系类型重复边可合并显式信息并报告冲突；262/262 发布组及隔离 Electron 导航通过，代码侧 P0/P1 为 0，Stage 8 人工 Gate 待完成 | [Sol 最终代码审查](docs/versions/v8/V8.8.md#source-8ab66596e2d1) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.8 Terra Stage 6 | 退役已作废的 V8.3/V8.3.1 Shadow Historical Figure Resolver、Ground Truth、诊断 IPC 与 Dashboard，保留 V8.8 Definition-ID 双向绑定；新增仅依来源显式标记的 Biological/Adoptive/Step 分类、按需完整性扫描、Checkpoint/branch 缓存清理与回归 | [Terra Stage 6 收口](docs/versions/v8/V8.8.md#source-462f71c26f61) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.8 Sol 静态安全审查 | 修复大存档亲属图二次方构建导致的世界线延迟白屏、Historical Binding 重复全表扫描、Current Truth 生死冲突、关系方向/目标串线及跨来源性别冲突；真实 15.8 万人物存档 Inspector 降至约 170ms，269/269 发布组通过；Stage 8/9 尚待完成 | [Sol 静态审查](docs/versions/v8/V8.8.md#source-39e478143778) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.8 Luna Entity & Kinship Inspector | 新增开发者只读人物/亲属检查器：身份依据、当前状态、亲属关系、历史差异四栏；接入同名候选、关系歧义、已故状态、Relation Path 与历史身份页，并隔离普通玩家 raw enum；264/264 发布组通过，等待 Sol 与真实 CK3/Provider/Electron Gate | [Luna 实施报告](docs/versions/v8/V8.8.md#source-8348536e0bea) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.8 Terra Stage 1—4 | 修复 alive/death 双重权威 P0；接入 Runtime 同名安全消歧、branch-scoped Historical Binding、Relation Mention、query-aware Family Projection 与 Runtime ID 事实隔离；263/263 发布组通过，仍待 Luna/Sol 与实机 Gate | [Terra 实施报告](docs/versions/v8/V8.8.md#source-9981785970b4) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.8 Stage 0 Sol 合同审计 | 冻结 Runtime Identity、Historical Identity、Kinship 与 Current State 四层边界；复现 `alive=true + deathDate` 双重权威 P0，并列出 RelationMentionResolver、branch-local Binding、ageAtDeath、gender conflict、统一 DTO、query-aware Family Projection 与联合缓存等 Terra 阻断项 | [Stage 0 Sol 审计](docs/versions/v8/V8.8.md#source-b5e7f951a36a) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.7.2 Sol 最终正确性审查 | 修复可重复 Load Session、Legacy 迁移并发/崩溃窗口/敏感 ACL、Current Truth 字段归一化及世界线默认页重数据加载；243/243 发布组通过，代码侧 P0/P1 为 0，真实 CK3/Provider/打包 Electron Gate 待执行 | [Sol 最终审查](docs/versions/v8/V8.7.md#source-00f0e2dc6408) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.7.2 UI/模型选项小修 | DeepSeek 模型选择新增 `deepseek-v4.1-flash-expires-on-0910`，保持既有模型、地址和参数不变；移除“优化 → 历史人物”普通玩家入口，Historical Resolver 后端与诊断 API 保留 | [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.7.2 P0 世界记忆输入稳定性热修 | 忽略历史定义、本地化、运行时索引和 CK3 实时状态的后台更新通知，不再在玩家输入世界记忆时清空编辑器；真实存档/分支变化仍保持安全失效 | [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.7.2 日期链兼容热修 | CK3 中文日期统一 canonicalize 为 `YYYY.M.D`；修复 CURRENT_DATE、SPECIFIC_DATE、PLANNED、Legacy migration、Branch 与 Temporal 链路的生产格式不一致；新增中文生产日期、无效日期 fail-closed 与玩家化错误提示回归 | [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) / [Sol 最终审查](docs/versions/v8/V8.7.md#source-00f0e2dc6408) |
| v8.7.1 Sol 最终正确性审查 | 修复 Canon Test 伪实体命中、局部更新时间漂移、归档分支恢复优先级与 DTO、Current Claim 服务端约束、召回关闭门控和 UI Current Truth 处理；Memory/Cache 专项及 232 组发布门禁通过。代码侧 P0/P1 为 0，真实 CK3/Provider/打包 Electron Gate 待执行 | [Sol 最终审查](docs/versions/v8/V8.7.md#source-453208ed1801) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.7.2 Terra 当前事实与载入边界 | Current Claim 改为生产来源核验的双值合同；CK3 Load Session 阻止同路径跨载入自动串分支；旧 Supplemental 改为玩家只读、可审阅迁移且去重。234 组发布门禁通过，等待 Luna UI 与实机 Gate | [Terra 实施报告](docs/versions/v8/V8.7.md#source-511012a06bbd) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.7.2 Luna 玩家化世界记忆 UI | Current Truth 只读预览、Load Boundary 继续/独立分支选择、Legacy Supplemental 只读迁移审阅与零记录状态；8 个 Luna 专项加入完整 242/242 发布门禁，等待 Sol 与实机 Gate | [Luna 实施报告](docs/versions/v8/V8.7.md#source-ef1e919e0d58) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.7.1 Terra 后端收口 | 正常 autosave 自动延续、回档/复制隔离与 archived resume；Current Truth 改为结构化 claim；补齐时间合同、人物选择/Canon 测试 API 和单实例写入保护。222 组发布门禁通过，等待 Luna UI 与 Sol 复审 | [Terra 实施报告](docs/versions/v8/V8.7.md#source-df9089b2fcbd) |
| v8.7.1 Luna 玩家优先世界记忆 UI | 基础模式不再要求 Runtime ID；新增五类模板、人物选择器、召回开启引导、记录级 Canon 测试、可读权限/时间/分支诊断和修订追加展示；227 组发布门禁通过，等待 Sol 复审与实机 Gate | [Luna 实施报告](docs/versions/v8/V8.7.md#source-9c4e7c217ba9) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.7 生产链路已接通，待实机验收 | 长期世界记忆编辑器、后台持久化、分支确认/分叉/重命名、权限召回及稳定/动态 Prompt；204 组回归通过，未 FULL FREEZE | [实施记录](docs/versions/v8/V8.7.md#source-651b338d2eb7) |
| v8.7.0a 前置修复 | 条件式致死者权威、指代 TTL/重置、不同权威争议状态和亲属结构缓存；200 组自动回归通过，主体开发前暂停 | [实施记录](docs/versions/v8/V8.7.md#source-7bf4cfe434eb) |
| v8.6.2 Sol | 修复 Subjective Prompt 输出饥饿，新增第三人 Entity-grounded Evidence、结构化家庭/死亡/年龄/相对时间事实和冲突 fail-closed；Memory Engine 可见标签更新为 2.6，内部 2.5 数据合同不迁移。38 个专项及 187 组发布门禁通过，CK3/Provider/Production A/B 人工 Gate 未执行 | [V8.6.2 实施与最终审查](docs/versions/v8/V8.6.md#source-caf1227f3c7e) |
| v8.6.1 Sol Stage 7 | 最终代码审查与 149 组发布门禁通过；确认 Terra 主链路 11 次实机请求，并在最终版补测 7 次带分块字段的 A 组请求。修复旧遥测冒充 V8.6.1 观测；用户确认实机无问题并豁免剩余 10/30/50 生产 A/B，Full Freeze 按人工验收签发 | [Sol Stage 7 最终审查](docs/versions/v8/V8.6.md#source-ebbd64fd6b78) |
| v8.6.1 Sol Stage 4 | 修复 Worldline 压力下先删 Memory、Personal Supplemental 共享 ACL、当前 Game Truth 冲突优先级和稳定块溢出；补齐确定性格式及 Provider 指标持久化。148 组发布门禁通过，等待 Luna UI 与实机 Gate | [Sol Stage 4 审查](docs/versions/v8/V8.6.md#source-96cbbbc6a912) |
| v8.6.1 Luna Stage 5 | 世界线诊断页接通只读 Token/Cache 观测，展示 Memory/Worldline 分块、Provider/内部缓存层与关键耗时；补充知识明确会话、检查点和 Runtime ID 角色范围。生产 Prompt 默认仍关闭，等待真实 CK3/Provider A/B | [Luna Stage 5 实施报告](docs/versions/v8/V8.6.md#source-dc411c3ecea4) |
| v8.6.1 Terra Stage 2 + 3 | 实现稳定 Checkpoint Anchor / 动态 Worldline Turn Recall、Global Headroom、预算优先裁剪、递归 Realm Root、最小 Presence Observation 与受限 Supplemental；Memory 核心和默认生产开关未改，等待 Sol 独立审查 | [Terra Stage 2 + 3 实施报告](docs/versions/v8/V8.6.md#source-b1c94d5c0c30) |
| v8.6.1 Sol Stage 1 | 冻结 Prompt/Memory 兼容性合同；复现动态 Subjective World 位于 History Prefix 前及 Memory/Worldline 独立预算问题，明确新顺序、Global Headroom、Memory 冻结、事实优先级、Secret 与失败隔离 Gate。未改生产代码，默认继续关闭 | [Sol Stage 1 兼容性合同](docs/versions/v8/V8.6.md#source-f5d441735b1e) |
| v8.6 Sol Stage 6 复审 | 修复普通姓名/战争过度公开与 legacy 历史伪时间安全；结构化 Temporal Gate、真实 PromptBuilder 唯一注入及 135 组回归通过，CODE REVIEW PASS；实机/Provider/远端 CI 未签发 | [Sol 最终正确性复审](docs/versions/v8/V8.6.md#source-d325eccc31ba) |
| v8.6 Terra Production Subjective Prompt | 实现字段级公开范围、Historical Context Replacement Phase B 与唯一 server-side responder-scoped Prompt block；默认仍关闭，构建失败不回退旧未过滤 World Context，等待 Sol 重审 | [Terra 实施报告](docs/versions/v8/V8.6.md#source-0364b1221b98) |
| v8.6 Sol Stage 6 | 修复回应角色首屏全表排序/预取、搜索竞态、Worker raw 状态及 Subjective 来源/缓存可读性；134 组回归通过。审查确认 Character Knowledge 未进入生产 Prompt、World/Delta 无公开层级、Historical Context Replacement 未进入 Phase B，故 CODE REVIEW FAIL，退回 Terra | [Sol 最终正确性审查](docs/versions/v8/V8.6.md#source-d325eccc31ba) |
| v8.6 Luna Stage 5 | 接入服务端回应角色候选、安全 Subjective DTO IPC、单角色与 A/B 主观世界诊断 UI；Secret 仅显示过滤计数，恢复并保护 Prompt / World Recall 旧诊断入口。133 组发布回归通过，真实 Electron/CK3/Provider/视觉 Gate 待 Sol Stage 6 | [Luna Stage 5 实施报告](docs/versions/v8/V8.6.md#source-f48a645425ed) |
| v8.6 Sol Stage 4 | 独立修复共享/主观缓存串用与撤权失效、Secret/ACL DTO 泄漏、未知 responder、Scope 与冲突优先级问题；132 组发布回归通过，可进入 Luna Stage 5，生产 Prompt 尚未切换 | [Sol Stage 4 安全审查](docs/versions/v8/V8.6.md#source-778ae83857f8) |
| v8.6 Terra Stage 3 | 建立共享安全候选、Court/Realm Scope、定向 Memory adapter 与逐 responder 主观世界 Phase A；默认只诊断，不改旧 Prompt 注入。131 组发布回归通过，进入 Sol Stage 4 | [Terra Stage 3 主观世界报告](docs/versions/v8/V8.6.md#source-3c63f7d05d3a) |
| v8.6 Terra Stage 2 | 接入可验证 Live 完整姓名与 Snapshot reverse index；Historical Worker 以单飞行 1/5/30 秒策略恢复；Base Game 支持零 Mod/跨 Steam 库发现及歧义停机。127 组发布回归通过，继续 Terra Stage 3 | [Terra Stage 2 实施报告](docs/versions/v8/V8.6.md#source-3200ee4d1cea) |
| v8.6 Sol Stage 1 | 关闭给名片段误确认与 Game Truth 注入；birth/family 来源差异降级为非身份 variant；冻结八级 Character Knowledge、Secret 撤权和非 ALLOW 脱敏合同。123 组发布回归通过，进入 Terra Stage 2 | [Sol Stage 1 安全审查](docs/versions/v8/V8.6.md#source-8b03a2920995) |
| v8.6 Astra Stage 0 | 完成角色知识/隐私/缓存/兼容架构合同；复现给名片段误确认，核对元数据硬冲突与现有 CI。120 组基线回归通过，进入 Sol Stage 1；本阶段仅审查与文档 | [V8.6 架构切换合同](docs/versions/v8/V8.6.md#source-5aeacea2e6c5) |
| v8.5.2 Astra Stage 6 | 修复交叉姓名误拆、原生人物重复诊断实体和历史 Runtime 缺失状态丢失；120 组回归、三份存档和隔离 Electron IPC 通过。补充知识基础链路已实现，生产注入仍关闭；正式视觉、Provider 与长会话 Gate 未签发 | [Astra 最终集成审查](docs/versions/v8/V8.5.md#source-3da5e574ba74) |
| v8.5.2 Sol Stage 5 | 独立审查 Luna UI/DTO 边界；修复 Runtime-native 成功被旧聚合 `NAME_INDEX_MISS` 覆盖、候选数错误、coverage 大小写/冲突优先级遗漏及降级路径 raw 值泄漏。120 组回归通过，等待 Astra 最终集成 | [Sol UI/DTO 边界审查](docs/versions/v8/V8.5.md#source-9bc8b82467de) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.5.2 Luna Stage 4 | 接入逐实体 Historical / Runtime-native 玩家语义、懒展开 Worldline Difference、来源不完整/歧义可读状态和 Historical Mapping A/B/C 分层；119 组发布回归通过，等待 Sol Stage 5 | [Luna UI 实施报告](docs/versions/v8/V8.5.md#source-b152c3bfd00e) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.5.2 Sol Stage 3 | 独立复核 Terra 后端并修复诊断 DTO 携带完整检查点的 P0、Runtime 截断部分注入与 Mapping coverage P1；False Resolution / Game Truth Injection 均为 0，118 组回归通过，等待 Luna | [Sol 后端正确性审查](docs/versions/v8/V8.5.md#source-9d8476a281f7) |
| v8.5.2 Terra Stage 2 | 增加 Runtime-native 与 additive 身份 DTO；世界线差异仅作诊断；复姓/长姓名改由可验证本地化来源构造，Historical Mapping 不再显示 raw key。117 组回归和真实来源只读探测通过，等待 Sol | [Terra Runtime Identity 实施](docs/versions/v8/V8.5.md#source-348261d23f88) |
| v8.5.2 Sol Stage 1 | 历史身份改用完整姓名、唯一 Definition、双向 Runtime 绑定和性别核心门禁；年龄/家庭退出判定，修复年份数字误入 Runtime namespace，并统一来源不完整优先级。114 组回归及真实存档 fail-closed 审计通过，等待 Terra | [Sol 正确性审查](docs/versions/v8/V8.5.md#source-9d8476a281f7) |
| v8.5.2 Astra Stage 0 | 静态历史来源每分钟轻量探测，未变化不重建/清缓存，重读存档不再重建静态索引；接入长姓名内存扫描与失败/世代隔离。113 组回归通过，下一步 Sol 身份门禁，最终未冻结 | [Astra 架构与实施交接](docs/versions/v8/V8.5.md#source-5a521ec90946) |
| v8.5.1 摘要召回 P0 热修 | 不同配对投影不再被错误合并；最近 3 条直接摘要优先入选，超长摘要优先保留长期事项，原始文件与预算保持不变 | [摘要事故修复报告](docs/versions/v8/V8.5.md#source-e510ff2d7ad5) |
| v8.5.1 摘要 P0 / 多人入场 P2 热修 | 恢复旧摘要不再加入当前玩家或使用当前日期；截断/质量失败启用有界、在场边界安全的分段恢复；恢复转后台，不阻塞入场控制；关闭场景失败与摘要隔离 | [摘要事故修复报告](docs/versions/v8/V8.5.md#source-e510ff2d7ad5) |
| v8.5.1 Sol 审查与修复 | 修复源解析灾难性回溯、身份旁路、Worker 世代/缓存和通用历史映射管线；完善三层诊断与分页。109 组自动回归、15 人实存档定义召回通过；Electron 和剩余来源合同未验收，不冻结 | [V8.5.1 Sol 最终审查](docs/versions/v8/V8.5.md#source-1dbb62ba1c71) |
| v8.5.1 Sol 合同冻结 | 固化通用姓名索引、来源/身份证据、后台构建、缓存与三层诊断接口；下一步 Terra，实现与最终验收尚未开始 | [V8.5.1 Sol 合同](docs/versions/v8/V8.5.md#source-ea50bf2e19e0) |
| v8.5.1 Terra Historical Definition Index | 启用来源的历史人物全名索引移入后台 Worker；通用候选经双向绑定、来源完整性、冲突与既有阈值门禁后才进入 Game Truth，诊断新增 coverage/index 状态 | [V8.5.1 Terra 实施报告](docs/versions/v8/V8.5.md#source-757f68be759a) |
| v8.5.1 Luna 历史人物诊断可读性 | 诊断页新增玩家摘要、懒展开的可读判定依据和开发者追踪三层；明确来源不完整、姓名索引未命中、历史定义无 Runtime 与证据冲突，保留 50 条候选上限 | [V8.5.1 Luna 实施报告](docs/versions/v8/V8.5.md#source-53454541dace) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.5 Sol 审查与诊断白屏修复 | 42,312 条 Delta 的诊断改为 50 条分页与懒渲染，本地化搜索移入后台线程；修复时间、可见性、缓存与 Token 门禁，105 组发布回归及隔离浏览器交互通过；实机预冻结仍待验收 | [V8.5 Sol 内部审查](docs/versions/v8/V8.5.md#source-b9daa84ed159) |
| v8.5 Terra Retrieval 2.0 | 落地确定性 Query Planner、Retriever/Ranker、查询感知 Delta、无虚构结果摘要、additive Player DTO 与相关 Supplemental/campaign Delta 缓存 revision；103/103 自动发布组通过，等待 Sol 与真实运行链路审查 | [V8.5 Terra 实施报告](docs/versions/v8/V8.5.md#source-060f8ca00d7c) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.5 Luna 玩家语义展示层 | 世界线默认 UI 改为语义优先，来源/新鲜度/身份/事件/历史映射使用玩家文案；内部 ID、枚举和 Resolver 细节移入高级诊断，本阶段等待 Terra/Sol/Astra | [V8.5 Luna 实施报告](docs/versions/v8/V8.5.md#source-9331012b9ff7) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.4.2 P0 Run Command 生命周期热修 | 修复旧 Conversation Close 迟到执行导致当前 CK3 Talk Scene 被关闭，以及 stalled Close 阻塞 FIFO 队列；增加 Close TTL/epoch、v2→v3 迁移、启动 neutralize、迟到 ACK 保护和队列健康诊断 | [V8.4.2 Run Command 生命周期热修](docs/versions/v8/V8.4.md#source-03fa179cbcb4) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.4.2 最终实现冻结（PASS） | Historical Identity、AMBIGUOUS Prompt 隔离、严格 War participant、Delta provenance、CJK entity anchor、候选 UI 与 Freshness 全部通过；真实 1156→1157 存档五查询和 131 条 War Delta Gate 通过，100/100 release groups；Prompt Default On 继续关闭 | [V8.4.2 Sol 最终审查](docs/versions/v8/V8.4.md#source-bbf0edf4c71a) / [Terra P0 实施](docs/versions/v8/V8.4.md#source-e30ed9dbc038) |
| v8.4.1 P0 世界线页阻塞修复 | 移除 9.2 万条历史绑定的主进程全量排序；进一步修复概览把中文显示名当 localization key 穷举 3,670 个文件的问题，显示解析改为文字直通/typed 250 文件硬上限，完整查询 Resolver 保持不变 | [Hotfix Sol 审查](docs/versions/v8/V8.4.md#source-5328a2fdebf0) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.4.1 Hotfix Sol-H1/H4 | 真实六查询 Gate 通过；修复多 Steam Library base root 选择、Runtime Trace、typed/fallback 实机慢扫描，并以“当前快照唯一”约束涿郡前缀 title alias；Token/Resolver UI 自动化 Gate 通过，人工 Electron 视觉验收待重启确认 | [Hotfix Sol 审查](docs/versions/v8/V8.4.md#source-5328a2fdebf0) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.4.1 Hotfix Terra-H1/H5 | 中文 Localization 反查支持非标准文件名 fallback，源不完整/冲突显式诊断；冻结 Historical Alias 仅经 Definition→Runtime 绑定召回，真实 Checkpoint 的“岳飞现在在哪里”命中两个已绑定 Runtime 并保留 AMBIGUOUS | [Hotfix Terra 实施](docs/versions/v8/V8.4.md#source-c2a102e9a113) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.4.1 Hotfix Luna-H1/H2 | 修复 Prompt Token Breakdown 使用错误字段导致分块显示为空；新增 Token 总和校验和 Localization/Historical/Runtime Resolver 诊断区域，真实 CK3 Query Gate 待 Terra/Sol 完成 | [Hotfix Luna 实施](docs/versions/v8/V8.4.md#source-6157210d67b5) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.4.1 Sol-3 | 修复中文 Live 日期被误判为 STALE；Checkpoint Prompt 显式标注 as-of 与完整来源优先级，继续阻断 hidden Supplemental、手工存档、陈旧及错误来源；Prompt Default On 保持关闭 | [Sol-3 Prompt Source Boundary Review](docs/versions/v8/V8.4.md#source-8d651c29824f) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.4.1 Terra-4/5 | 以中文 Shared Query Analyzer 替代整句 term 召回，并用 Localization reverse index、Historical Definition/Runtime ID 与 Memory 已确认实体构建证据化命中；新增 Checkpoint as-of、Live/freshness 分层，STALE/wrong-source Checkpoint 不进入 Prompt | [Terra Query/Freshness 实施](docs/versions/v8/V8.4.md#source-86bebe33f046) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.4.1 Luna-6 | 新增只读 Prompt / World Recall 诊断：Query Analyzer 实体、Game Truth/Supplemental 命中、Checkpoint asOf、Live Date、World Prompt Token、Cache Hit 与裁剪项；诊断不会打开生产 Prompt Integration | [Luna Prompt Diagnostics 实施](docs/versions/v8/V8.4.md#source-060265ce3376) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.4.1 Luna UI | 完成 Luna-1/2/3：世界线语义概览接入 Localization display/raw/source/confidence，加入政治语义字段、Checkpoint/Live 新鲜度展示、长字段布局和 key 复制入口；静态回归通过，三主题人工视觉 Gate 待验收 | [Luna UI 实施](docs/versions/v8/V8.4.md#source-c3a0cf71a5ef) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.4.1 Terra-3 Localization | 新增 CK3/启用 Mod 本地化 Resolver，保留 raw identity、来源和置信度；Mod/base 文本不一致时保持 raw key 并暴露冲突，未猜测覆盖 winner。下一步为 Luna-2/Luna-3 | [Terra Localization 实施](docs/versions/v8/V8.4.md#source-aa93cca44988) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.4.1 Sol-1 P0 Gate | 独立复核 source revision 的成功/失败竞态路径；修复不完整 player domain 被静默过滤及缺失 ruler record 被标为已确认的问题。Phase A P0 Gate 通过，Localization Gate 留待 Phase B | [Sol-1 P0 审查](docs/versions/v8/V8.4.md#source-f32c9c305678) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.4.1 Terra Phase A | 用 `sourceRevision` 阻止旧 Worker 覆盖新来源 Checkpoint；新增基于 player domain 与 `de_facto_liege` 的 Political Context Resolver，概览不再从 titles 枚举顺序猜测主要头衔或统治者。下一步为 Sol-1 P0 审查 | [Terra Phase A 实施](docs/versions/v8/V8.4.md#source-61428dc69f25) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.4 Sol 实现冻结候选 | 修复世界线主进程整文件读取、Checkpoint/Supplemental 原子性、跨 campaign Delta、身份歧义、隐藏召回与 Prompt 来源边界；接通 CK3 用户目录自动发现、校验后立即构建和 Main→Preload→Renderer 状态事件。真实 231.8 MB autosave 完整 Service Gate 通过；Active Playset Catalog、Save A/B、Provider/Cache 与新版 UI 人工验收未完成，Full Freeze/Default On 暂不放行 | [Sol 实现冻结审查](docs/versions/v8/V8.4.md#source-b6f63f932d94) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.4 Terra 世界线运行时 | 接通 `autosave.ck3` Save Reader、Worker、原子 Checkpoint、Live `TEST_CHAR`、年度 Delta、全量世界线 IPC 与 Checkpoint-scoped Supplemental；plain/统一 ZIP 已实现，binary/split/Ironman 显式降级。世界知识 Prompt 基础默认关闭，等待 Sol 对真实 CK3/Cache Gate 审查 | [Terra 世界线运行时实施](docs/versions/v8/V8.4.md#source-7c71c37e23d1) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.4 Luna 世界线前端 | 增加“世界线”前端入口、年度存档来源与检查点状态、世界概览/年度变化/世界知识/历史人物/诊断页签、会话/当前检查点范围的 Supplemental 编辑器，以及 Terra IPC fail-open 预留；本轮不宣称 CK3 存档读取或 Terra 端到端能力已完成 | [Luna 世界线前端实施](docs/versions/v8/V8.4.md#source-069052179c93) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.4 Sol 最终冻结审查（PASS） | 用户在新测试存档中完成两个岳飞、李清照、随机 NPC 和玩家子女的 Historical ID 实机验收，VOTC `TEST_CHAR` 的非空/空输出均正常；P0 Test 2/3 关闭并将 Design Freeze 判定为 `YES`。Title current-only、War End 和重复 Definition ID 仍按 Supplemental/conflict-preserving 边界施工，未修改 V8.4 生产运行时 | [Sol 最终审查](docs/versions/v8/V8.4.md#source-5cad4353eba1) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.4 Terra Title/War 与 Mod Override 对账（部分完成，未冻结） | S0→S1 发现 1,186 条 Title holder 变化，其中 286 条可由 S1 history 重建、900 条仅保留 current holder；46 条窗口内 War Start 可由 GameState 确认，56 个结束战争候选无可重建记录，必须提升为 Supplemental。当前 54 Mod playset 的 5 个重复 Definition ID 样本均不能证明 CK3 覆盖 winner，V8.4 V1 必须保留冲突来源 | [S0/S1 差分](docs/versions/v8/V8.4.md#source-342ad510a62b) / [Delta 矩阵](docs/versions/v8/V8.4.md#source-559744d91a89) / [Definition Override](docs/versions/v8/V8.4.md#source-00f31acec715) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.4 Luna 实机验证与 S0/S1 对账（部分完成，未冻结） | 确认 CK3 运行时日期 Probe；岳飞 `runtime=96896/history=nansong_yue_085` 完成 Definition/Runtime/UI/VOTC 闭环；完成 S0 `1154.1.1` → S1 `1155.1.1` 的人物、死亡、出生和历史人物差分。早死岳飞实例、部分 live 控制样本及 Title/War 对账仍待后续阶段，未接入正式 V8.4 运行时 | [Live Date/History ID](docs/versions/v8/V8.4.md#source-10c073606a41) / [S0/S1 差分](docs/versions/v8/V8.4.md#source-342ad510a62b) / [Delta 矩阵](docs/versions/v8/V8.4.md#source-559744d91a89) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.4 第二轮 Historical Definition ID 前置勘探（未施工） | 扫描基础游戏与当前 active playset 的历史人物定义，确认 `character_lookup` 的 Definition ID → Runtime ID 直接映射，核对 CK3 `GetHistoryId` UI/Debug 来源，并识别岳飞、辛弃疾和同名候选；未修改 V8.4 正式运行时，跨新局/跨 checkpoint 与 VOTC 实机 Historical ID probe 仍待验收 | [Definition ID 报告](docs/versions/v8/V8.4.md#source-6981b66e9596) / [映射报告](docs/versions/v8/V8.4.md#source-d3b7efafad2c) / [Mod 源报告](docs/versions/v8/V8.4.md#source-a2942a9d35b7) / [UI/Debug 报告](docs/versions/v8/V8.4.md#source-6f2f6e5e775e) / [Catalog 提案](docs/versions/v8/V8.4.md#source-d124c0c365c5) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.4 前置勘探（未施工） | 以指定 `autosave_1.ck3` 完成 CK3 Save/Gamestate 容器、字段、性能、索引和 live probe 能力勘探；未修改 V8.4 正式运行时，等待第二存档、实机 live date 与 Save A/B 人工复核 | [能力报告](docs/versions/v8/V8.4.md#source-0bbd2ba70024) / [容器报告](docs/versions/v8/V8.4.md#source-262867f190b3) / [性能基准](docs/versions/v8/V8.4.md#source-37a9d55197aa) / [Schema 笔记](docs/versions/v8/V8.4.md#source-e95ae757cb2b) / [Adapter/Index 提案](docs/versions/v8/V8.4.md#source-01fa3e01a287) / [Live Probe 可行性](docs/versions/v8/V8.4.md#source-c46080e49bc6) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.3.1 Historical Figure Ground Truth Dashboard | 修复 spouse evidence 与 culture 关键补分；在现有 Overlay 增加一次解析、纯 JSON Snapshot、raw culture、分层证据、候选和 append-only 人工裁定。Ground Truth 只写 diagnostics，不反哺 Resolver；真实 CK3 20+ 条样本、Precision 与远端 CI 仍待验收 | [实施报告](docs/versions/v8/V8.3.md#source-5c47d9c34043) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.3 Historical Figure Resolver | 为 48 个基线人物建立显式 readiness，以 14 人 reviewed cohort 校准 exact name/alias、出生时间、性别和亲属证据；输出六态 GameData-scoped Shadow 结果。Prompt/cache、Worldline schema 和 V7 运行合同保持冻结；人工 Ground Truth、真实 CK3 Save A/B 与远端 CI 尚未宣称通过 | [实施报告](docs/versions/v8/V8.3.md#source-48c363bcc8ed) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.1（V8.3 前置加固） | 修复 Windows CRLF 导致的 V7.10 Action Config CI 假失败；Dynamic History 状态改为 GameData instance scoped，Shadow metadata non-enumerable 且重复更新幂等。V7 核心语义与 V8.1 持久化合同不变；CK3 Campaign Token 实机 Gate 仍未宣称通过 | [实施报告](docs/versions/v8/V8.3.md#source-ab5c8c576230) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.1 Campaign Identity + Worldline Store Foundation | Workshop 2.0.5 新增存档持久化随机 token 和 `VOTC:CAMPAIGN` 协议；应用以完整 SHA-256 指纹派生隔离的 `campaignId`，只在可靠 token 下原子创建 schema version 1 `worldline.json`。旧模组、畸形 token、损坏 JSON、未知 schema、身份/指纹不匹配均 fail-closed 且不影响既有对话。V8.0 审计同时修复日期、事实归属、区间空洞与运行时可变数据 P1；139 个测试文件全部分类，70 个 Release Groups 通过 | [设计](docs/versions/v8/V8.1.md#source-513d26a35fa0) / [实施报告](docs/versions/v8/V8.1.md#source-e599f16a0da8) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v8.0 Historical Baseline 2.0 | 在用户确认 v7.10.1 全部既有人工 Gate 通过的基线上，将 18 个 legacy 年份分支迁移为 schema version 1 的结构化 period/event/figure 数据；新增 Legacy Compatibility Adapter 与 fail-safe Temporal Knowledge Gate。原历史 import、函数和 Prompt 四字段输出保持兼容，`default.hbs`、stable prefix、Memory、Conversation、Action、Letter、Relationship 与 Run Command Queue 均冻结；136 个测试文件全部分类，67 个 Release Groups 纳入 800–1400 parity、边界、schema、Temporal、Prompt/cache 与依赖门禁 | [实施报告](docs/versions/v8/V8.0.md#source-190f408aeec1) / [V8 阶段记录](docs/versions/v8/OVERVIEW.md#source-bd3947cca735) |
| v7.10.1 Stable Baseline | 2026-08-31 用户确认此前待验收的真实 CK3、Provider、连续重启、Action、Letter、Conversation Close、缓存和关系链路均已通过并正常工作；该状态作为 V8.0 的已验收输入基线 | [v7.10 实施报告](docs/versions/v7/V7.10.md#source-e249b0e6a853) |
| v7.10.0-RC6 Final Rev.3 Candidate | 修复 6.2 完成 Run Command Queue 崩溃安全收口：首次 dispatch 先 durable 记录可能执行，再写 `votc.txt`；任一写入历史（`writeAttempts` / `lastWrittenAt` / `writtenAt`）无 ACK 时只进入 STALLED；损坏状态文件 fail-closed；CK3 路径与 ACK Tail 作为可回滚事务切换。ACK 继续使用最多 64 MB 反向分块扫描，Conversation 不再清理 debug.log，Renderer/preload/IPC 保持 BLOCKED/STALLED 表层。T1–T18 与 62 个 Release Groups 已通过；真实 CK3 与 Provider Gate 仍待人工验收，未标 Stable | [实施报告](docs/versions/v7/V7.10.md#source-e249b0e6a853) |
| v7.10.0-RC6 Final Rev.2 Candidate | Rev2 以持久化串行 Run Command Queue 统一 Action/Letter/Conversation Close；生命周期补丁要求启动先做历史 ACK reconciliation 并建立实时 Tail，再恢复未确认队首。状态落盘失败禁止 dispatch，ACK 超时进入 STALLED 且只能由用户在重复效果风险提示后重试或取消。Date Tracker 区分 Tail、Producer、Fresh Marker 与 Progress；投递日固定为 Payload `sendDay + delay`。第三方亲属资料继续使用统一 Kinship Resolver，本轮未修改其语义。真实崩溃恢复、并发与 D0–D5 Gate 通过前不标 Stable | [实施报告](docs/versions/v7/V7.10.md#source-e249b0e6a853) |
| v7.10.0-RC5 Candidate | 在 Official VOTC 2.0.3 Action Core 外新增只读 Critical Action Availability Diagnostics，覆盖受伤、死亡与七类关系动作的可用性、合法目标、来源/目标、选择、校验和 Effect 结果；新增默认关闭的 `state-transition-overlay/v1` 与 DeepSeek Stable Prefix A/B/C，稳定排序只接受 `blockId` 元数据并在异常时保持官方顺序安全回退。RC4 Letter 实现不变；真实 Recall、Wrong Target、Critical FP、缓存与 CK3 Gate 未完成前不标 Stable | [实施报告](docs/versions/v7/V7.10.md#source-e249b0e6a853) |
| v7.10.0-RC4 Candidate | Action 冻结在 RC3 实机通过基线；Letter 新增 `letters.txt`/`votc.txt` Transport A/B 裁定，只在真实 A1 FAIL + A2 PASS 后将正式 Outbound Effect 切换到既有 Action RunFileManager。入口 Numeric Gate 阻止非法 `totalDays`/`delay` 进入状态与持久化，旧异常 Pending 自动隔离；Diagnostic 2.3 严格按 A1/A2/A3/B/C/D 解锁，并新增一键清除待送达队列与阻塞锁。真实 CK3 Gate 未完成前不标 Stable | [实施报告](docs/versions/v7/V7.10.md#source-e249b0e6a853) |
| v7.10.0-RC3 Consolidated | Letter 新增 Pending-only 日期监督、尾部对账、向前补追、手动重同步、结构化 Provider 错误与同 ID 手动重试；Effect Diagnostic 2.2 拆分 WRITE/EXECUTE/VERIFY，并使用已知 Letter ID 和顺序解锁。DeepSeek Action 默认只在本地保留官方 Full Schema，HTTP Prompt 去除重复 Schema；Stable Prefix 仍默认关闭，真实 Action/Token 与 CK3 Gate 未完成前不标 Stable | [实施报告](docs/versions/v7/V7.10.md#source-e249b0e6a853) |
| v7.10.0-RC2 Candidate | DeepSeek Action Provider 固定使用官方 Full Schema，参数继续与 Chat/Summary 隔离；新增 8 段 Action Token 元数据与 Letter A/B/C/D、Payload、Popup/ACK 时序诊断。Sol 对照确认 Desktop 2.0.3 Letter Effect 与 Workshop 2.0.4 命名合同一致，并确认 `LETTER_ACCEPTED` 在事件窗口创建时发出；真实 Action Recall、RC2 Token 与 CK3 Artifact 仍待实机验收，未标 Stable | [实施报告](docs/versions/v7/V7.10.md#source-e249b0e6a853) |
| v7.10.0-RC1 | 官方 VOTC 2.0.3 Action System 全量迁移：退休 AE3/AE4、Action Mode、Pending 与 Social Consequence，以官方 Prompt/Schema/Registry/审批/Effect 和 28 个标准动作为唯一基线；P1 恢复 Action Provider 参数直通与 DeepSeek 局部适配，补齐 Presence-safe 官方离场摘要；Letter 恢复官方 Prompt/Delivery Effect，并加入跨重启、单通道排队、日期推进、日志恢复、投递诊断与 CK3 接受确认清理。当前为实机候选，未宣称 Stable | [实施报告](docs/versions/v7/V7.10.md#source-e249b0e6a853) / [Action 上游清单](docs/upstream/votc-2.0.3-action-manifest.md) / [Letter 上游清单](docs/upstream/votc-2.0.3-letter-manifest.md) |
| v7.9.3 | Action Engine 4.0：共享 Action Contract、Consent Timing、普通 Question/明确 Consent Proposal 分流、当前消息 Pending Evidence、三态 Performance Guard、AE4 参与者不可变、Injury attacker→victim 裁定、Historical Replay 门禁与 172 条多人 Benchmark；Memory Engine 2.5 新增摘要 Presence Boundary 与 Perspective Coverage 门禁 | [实施报告](docs/versions/v7/V7.9.md#source-2fcfdc689ee4) / [正式规格](docs/versions/v7/V7.9.md#source-bded76663a56) / [最终实机前修复清单](docs/versions/v7/V7.9.md#source-3785238b808d) / [Errata-001](docs/versions/v7/V7.9.md#source-c4d0797c5c94) |
| v7.9.2 | Social Consequence Engine 与信件链路稳定性收口：本地证据权威、受限关系跃迁、多人见证与语义冷却；信件载荷有界重试、全过程状态和 Memory/Prompt 降级；结构化 Schema 独立诊断 | [V7.9.2 实施报告](docs/versions/v7/V7.9.md#source-2f322e0c99b8) / [设计规格](docs/versions/v7/V7.9.md#source-12ad23af9846) |
| v7.9.1 | Action Engine 3.0 生产稳定性：Precision Gate 后置、多人绑定优先、受限 Judge 输入、社交/亲密事件层、确定性金币转账与统一动作统计；Chat 固定前缀 v4 和 Memory Engine 2.5 动态摘要召回保持不变 | [V7.9.1 实施记录](docs/versions/v7/V7.9.md#source-e9001a97e211) |
| v7.9 | Action Engine 3.0：平衡、性能、精准三模式，跨轮待定意图、受限语义兜底、两阶段精准判断、模式统计及 Fork 自动更新隔离 | [V7.9 实施记录](docs/versions/v7/V7.9.md#source-c04931c04bc7) |
| v7.8.3 | Memory Engine 2.5：意图门控 Turn Recall、冻结 Session Topic Anchor、动作严格白名单与全部在场人物关系权威层 | [V7.8.3 实施记录](docs/versions/v7/V7.8.md#source-b7bd54eeee60) |
| v7.8.2 | V7 最终收尾：修正默认 helper、人物特质、模块依赖和人物摘要落盘，并补齐可跨重启重试的信件延时送达 | [V7.8.2 实施记录](docs/versions/v7/V7.8.md#source-2c90749c65ba) |
| v7.8.1 | 修复模块拆分后的 Prompt 依赖；新增昏迷、睡着、暂时离开三种可返回暂离模式，并以多段在场窗口隔离缺席期间的回应、动作、召回和摘要 | [V7.8.1 实施记录](docs/versions/v7/V7.8.md#source-51381d1ccb75) |
| v7.8 | Pre-V8 主进程第一轮模块化：游戏数据、日志解析、Prompt、摘要、信件、设置与运行服务迁出 `main.js`，保持 Memory Engine 2.4 和运行合同不变 | [V7.8 实施记录](docs/versions/v7/V7.8.md#source-60162cb819d3) |
| v7.7.4 | Memory Engine 2.4 稳定性收口：缓存刷新与指标、CJK Token 估算、来源 ID 严格校验、Git LFS CI 与高风险 IPC 边界 | [V7.7.4 实施记录](docs/versions/v7/V7.7.md#source-a8331a2a5ba9) |
| v7.7.3 | Memory Engine 2.4：人物目录读取缓存与写入失效、来源 `messageId` 第四层可信校验、摘要管理按钮合并 | [V7.7.3 实施记录](docs/versions/v7/V7.7.md#source-6688d4542d32) |
| v7.7.2 | 多人对话候场、请入内与请离场；按人物半开在场窗口限制回应、知情和配对视角摘要 | [V7.7.2 实施记录](docs/versions/v7/V7.7.md#source-72207dd0ee8d) |
| v7.7.1 | Memory Engine 2.3：按 `owner × counterpart` 隔离知情与主题；冻结直接关系与场外人物召回；前缀指纹、结构化摘要重试、死亡墓碑和 DeepSeek 思考摘要 | [V7.7.1 实施记录](docs/versions/v7/V7.7.md#source-791d449fc6f7) |
| v7.7 | `main.js` 分阶段拆分；Provider/IPC 模块化；补齐鱼水之欢、情人和灵魂伴侣的自然完成态触发 | [V7.7 实施与迁移清单](docs/versions/v7/V7.7.md#source-b9b6976d77f7) |
| v7.6.1 | 终局摘要全量有向文件核验、人物目录独立编辑与删除、恢复竞争隔离、2–12 人回归 | [V7阶段优化记录.md](docs/versions/v7/OVERVIEW.md#source-00e4ba836230) |
| v7.6 | 主进程健康化第一阶段、共享脚本沙箱、safeStorage、Memory 数据契约、统一发布门禁 | [V7阶段优化记录.md](docs/versions/v7/OVERVIEW.md#source-00e4ba836230) |
| v7.0–v7.5 | Memory Engine 2.0–2.2、人物目录摘要、动作与记忆收口 | [V7阶段优化记录.md](docs/versions/v7/OVERVIEW.md#source-00e4ba836230) |
| v6.6.1 | 动作人物方向、参与者绑定和语义合同修复 | [v6.6.1-implementation-report.md](docs/versions/v6/V6.6.md#source-2ce6eaa19213) |
| v6.2–v6.9.1 | 动作系统重构、多人摘要、缓存、执行绑定和架构收口 | [V6阶段优化记录.md](docs/versions/v6/OVERVIEW.md#source-4f8a4ea66e99) |
| v6.1 | 中文化和早期提示词更新 | [v6.1_中文化更新说明.md](docs/versions/v6/V6.1.md#source-56c88a88b30f) |

## 当前维护约定

- 当前应用基线以根目录 [README.md](README.md) 的“版本信息”为准。
- V6、V7、V8 后续记录分别追加到对应的 [V6阶段优化记录.md](docs/versions/v6/OVERVIEW.md#source-4f8a4ea66e99)、[V7阶段优化记录.md](docs/versions/v7/OVERVIEW.md#source-00e4ba836230)和 [V8阶段开发记录.md](docs/versions/v8/OVERVIEW.md#source-bd3947cca735)。
- 新增独立设计方案或实施报告时，在本表增加一行，并同步更新 [docs/README.md](docs/README.md) 的分类列表。
