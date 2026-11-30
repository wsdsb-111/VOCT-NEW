**V9.9.0（2026-11-30）。** GLM 追加前缀、截断统计、多人对话输入与界面可读性更新，恢复原版九种界面语言。[实施、样本与验收](docs/versions/v9/V9.9.md)

**V9.8.5 候选（2026-11-29）。** 玩家在本轮对话点名可唯一识别的场外人物时，可召回已有历史摘要。[版本与验收](docs/versions/v9/V9.8.md)

**V9.7.4 姓名披露补丁（2026-11-18）。** 支持带动作、引号混排的真实姓名自报，并按有效听众与来源在同战役跨场读回。[实施与诊断](docs/versions/v9/V9.7.md#name-disclosure-v974-20261118) · [安装与验收状态](docs/versions/v9/STATUS.md)

**V9.7.3 已本地安装（2026-11-18）**：本场披露的姓名和特质放到动态区最前面，下场按回应者从已验证来源读回并放入冻结区。DeepSeek、OpenAI-compatible 和 GLM-5.3-Flash 优化稳定前缀；合成对照仅观察到 DeepSeek 命中率小幅提升。358 项安装核验、实际程序启动和正常退出通过。[实施与对照结果](docs/versions/v9/V9.7.md#provider-cache-v973-20261118) · [安装与验收状态](docs/versions/v9/STATUS.md)。

**2026-11-14 PoD 个人背景故事已本地安装**：按历史人物 ID 精确绑定当前人物，把专属传记放在其官方追忆前的上层稳定区；没有传记保持原行为。需自行重启 CK3 与 VOTC 后新开对话手测。[提取、稳定区与验证](docs/current/v9/POD_PERSONAL_BACKGROUND_20261114.md)。

**2026-11-13 纯龙及特殊关系补充已本地安装**：纯血龙族／龙王与其他超自然者双向精确认种族；特殊关系双方互知完整人物资料，不分享秘密与旧对话，手动隐藏优先。[机制与验证](docs/current/v9/DRAGON_SPECIAL_KNOWLEDGE_20261113.md)。

**2026-11-13 七类会面感知已本地安装**：按血族、兽族、传说、地狱、生灵、超自然、猎人分类；同源种族及既有例外精确互认，氏族／血脉仍需披露。仅当前对话实际在场人物两两生效，结束停用。[机制与验证](docs/current/v9/PERCEPTION_GROUPS_20261113.md)。真实游戏与Provider表现由用户手测。

**2026-11-11 本地人物认知修复已安装**：新增按实际对话启用的社会身份识别、超自然身份伪装、继承及主动换角的当前玩家隔离；真实CK3与Provider由用户手测。[社会认知与验证](docs/current/v9/SOCIAL_RECOGNITION_20261111.md) · [此前旁路及披露修复](docs/current/v9/KNOWLEDGE_BOUNDARY_FIX_20261111.md)。

**V9.7.1 自主背景设定已本机安装（2026-11-02）**：世界书顶部可填写剧本背景，当前上限5000字符（2026-11-16放宽），按战役隔离、分支沿用，新建战役需重填；各角色在新对话开场完整冻结复用，留空保持原行为。[实施与验证](docs/versions/v9/V9.7.md#v971-custom-world-background) · [当前状态](docs/versions/v9/STATUS.md)。以下为V9.7已验收基线记录。

[V9.7 当前验收与文档库](docs/versions/v9/STATUS.md) · [V6–V9 文档目录](docs/README.md)

**2026-11-01 当前源码候选：V9.7.0 Legacy Decommission。** 历史兼容路径逐项审计，仅退役已证明不可达的 Provider finish 分支；保留旧配置、Prompt 回退、Legacy/Forget、五代亲属、4096 Token Canon、Action/Letter/Bridge。旧 V9.7 Workshop 一体化分发已取消，下一阶段是 V9.8 RC／Soak。Runtime 与 Workshop 继续分开维护。[实施与边界](docs/versions/v9/V9.7.md#source-caf83136db36) · [验证](docs/versions/v9/V9.7.md#source-908c3f69beb8) · [台账](docs/versions/v9/V9.7.md#source-c92823293f85)。本机已按用户确认部署 V9.7.0，353项哈希与两次隔离启动/重启已通过；以下是历史版本证据。

# Voices of the Court（VOTC）

VOTC 是面向《Crusader Kings III》（CK3）的 Windows Electron 宫廷对话工具。它读取游戏日志、人物资料及可选存档，将当前事实、角色知情范围、历史背景和合法记忆整理为 Prompt，通过模型服务生成角色回复，并通过官方动作及信件管线与游戏交互。

本仓库包含可编辑 JavaScript 源、确定性构建工具、已生成运行资源、锁定的运行依赖和既有 Windows 壳。

## 当前版本与进度

2026-11-01 **V9.6.1 世界记忆补丁**：统一测试与正式当前轮召回的上限为 **4096 Token**，保留请求余量限制并显示预算原因；修复同日存档变化后把待确认分支误显为空档，提供只读预览与明确延续入口。原有记忆已按用户确认恢复绑定，正文未改写。[排查、恢复与验证](docs/versions/v9/V9.6.md#source-bb362f73c282)。

2026-10-27 **V9.6.1 关系修复候选**：每位回应者按当前有来源的五代亲属及合法配偶互知资料；补齐婚约／前配偶导出与查询、原始关系解析和身份投影分离，以及大目录身份别名覆盖。手动隐藏、秘密与历史记忆权限保持；安装及验证状态见[实施报告](docs/versions/v9/V9.6.md#source-596e0a06c9de)。耗时及缓存命中率由用户实机验收，未上传 Steam。

2026-10-26 V9.6 世界记忆补丁：恢复 V813 当前查询到普通世界记忆的动态召回接线；保留开场冻结内容、分支／日期／知情范围和预算检查。当前 4 条记录只读匹配成功，无需重建。[排查与验证](docs/versions/v9/V9.6.md#source-8adc32076b64)。

补丁代码 `1b361d5`／[CI 40219544407](https://github.com/wsdsb-111/VOCT-NEW/actions/runs/40219544407) 通过 512 组完整回归、352 项构建部署及完整 EXE 冷启动／重启／媒体检查，payload 与本机一致；真实模型新回复仍待复测。

2026-10-25 V9.6 身份补丁：修复陌生人首句经人物字段、消息署名或生成元数据读出玩家姓名／职称的问题，姓名和官职继续按回应者分别授权；描述不复用过期全文，近亲年龄例外保留。[实施与验证](docs/versions/v9/V9.6.md#source-1d808a21ac52)记录完整边界、旧 CI 失败及后续结果。

补丁代码 `142e43b`／[CI 40154420589](https://github.com/wsdsb-111/VOCT-NEW/actions/runs/40154420589) 已通过 511 组完整回归、352 项构建部署及完整 EXE 冷启动／重启／媒体检查；payload 与本机部署一致。公开近亲年龄恢复、场外子女证明和陌生人身份隔离均纳入回归，真实新对话模型措辞仍待实机复测。

2026-10-25 V9.6 近亲年龄修复：实际日志证明四人兄妹关系正确，但非本人年龄被 Prompt 投影清空；现恢复当前公开近亲的年龄豁免，并收紧陈旧兄妹边的长幼推导。[排查与验证](docs/versions/v9/V9.6.md#source-cf26133a47a0)记录来源、隐私边界及实机复测限制；旧对话和摘要未自动改写。

2026-10-24 当前为 **V9.6.0 候选**：完整 Workshop Mod 源码纳入 `ck3-mod/`，Runtime 与 Mod 独立构建和分发；官方上游 2.0.4、本地维护基线 2.0.5、Bridge 修订 1 分别记录。新增当前载入 Hello、逐能力兼容判定和原诊断页双语只读状态，保留旧无 Hello 路径及现有 ACK／回读／回执。详见[实施](docs/versions/v9/V9.6.md#source-8c1174818c66)、[验证](docs/versions/v9/V9.6.md#source-289d6ac6da3e)、[双模块配对](docs/versions/v9/V9.6.md#source-b8d0f868fb35)。本轮只推送 GitHub，不发布 Steam；真实 CK3 和 Soak 未验收。此前统一分发[前置探索](docs/versions/v9/V9.6.md#source-15908472dd75)已由用户新的双模块方案取代。以下为历史版本证据。

V9.6 最终代码 `f38bb52` 的 [Windows CI 40085792003](https://github.com/wsdsb-111/VOCT-NEW/actions/runs/40085792003) 已通过 **509 组完整回归、352 项构建部署、独立 Mod 核验及完整 EXE 冷启动／重启／媒体检查**，Runtime payload 与本机一致。只读诊断不写 Effect；动作降级保留聊天，跨载入回读不确认旧命令。真实 CK3／Provider／Soak 仍待验收。

2026-10-23 当前为 **V9.5.1 候选**：原功能页接入共享离线图标与状态组件，官方追忆按会话、回应者和快照治理异步读取，补齐双语及优化／世界书导航图标。英文动作列表读取模组已有英文标题，前端显示 GLM；移除关键动作召回面板，保留按请求类型的 action 用量。详见[实施与验证](docs/versions/v9/V9.5.md#source-f9d165db96a9)、[页面矩阵](docs/versions/v9/V9.5.md#source-e3ebdf0337e0)、[双语覆盖](docs/versions/v9/V9.5.md#source-4c8c7e7daa2b)。完整 CI、本机隔离 EXE 启动失败及人工 Gate 独立记录，以下为历史证据。

代码 `bcdf226` 的 [Windows CI 39944550467](https://github.com/wsdsb-111/VOCT-NEW/actions/runs/39944550467) 已通过 **505组完整回归、346项构建部署和完整EXE冷启动／重启／媒体检查**，Runtime Payload 与本机部署一致。原失败保留；真实 CK3、Provider、手动输入／穿透、真实 DPI 和 Soak 尚未签署。

2026-10-23 当前为 **V9.5.0 候选**：移除重复工作区，保留原功能页；大面板透明、低遮罩和原三主题背景已部署。UI 语言隔离、异步读取和历史世界记忆保存修复继续保留。代码 `d8db0ee` 的 [Windows CI 39844302011](https://github.com/wsdsb-111/VOCT-NEW/actions/runs/39844302011) 通过 **501 组完整回归、343 项构建部署及完整 EXE 冷启动／重启／媒体检查**，Payload `ed5482336f61203ef5b62414bbf93a912a99c06d46f9533e866017a4a4735afd` 与本机一致。旧功能页仍分阶段迁移；真实 CK3、真实 Provider、本机手动输入和 Soak 单列。详见[实施](docs/versions/v9/V9.5.md#source-ceba49f11b19)、[双语与异步](docs/versions/v9/V9.5.md#source-5a2a70bb7e4c)、[发布验证](docs/versions/v9/V9.5.md#source-3c0ca7ef56ec)和[视觉审查](docs/versions/v9/V9.5.md#source-d4da2e99b0c7)。下方为历史证据。

2026-10-22 当前候选为 **V9.4.2／9.4.2**。排查实机19条聊天请求，冻结前缀指纹未变；修复另行发现的 Action 动态身份混入稳定首块、固定示例落在动态动作之后，以及稳定 Token 边界和跨回应者统计混用。合法摘要冻结与来源权限保持。见[实施](docs/versions/v9/V9.4.md#source-087fdb35510e)、[本版验证](docs/versions/v9/V9.4.md#source-ec81dcac22fa)。下方 V9.4.1 及更早段落为历史批次记录，不替代本版门禁。

V9.4.2代码 `e9d7d6f` 的 [Windows CI 39651824091](https://github.com/wsdsb-111/VOCT-NEW/actions/runs/39651824091) 已通过488组完整发布、306项构建部署及完整EXE冷启动／重启／媒体加载，payload与本机一致。真实CK3、服务商新请求缓存与Soak仍待验收。

2026-10-21 当前源码为 **V9.4.1／9.4.1 PromptPlan 与缓存诊断修复候选**，尚未完成发布验收。静态及已冻结内容排在动态内容之前；时间／第三人召回全文成功使用后继续在当前对话内按回应者冻结复用，不重复召回。已接入最终 Adapter 请求预算及来源复核、匿名缓存诊断 V2。详见 [实施记录](docs/versions/v9/V9.4.md#source-09b557d6f53c)、[验证记录](docs/versions/v9/V9.4.md#source-8baa65ff29d7)和[交接](docs/versions/v9/V9.4.md#source-93f3c2925a77)。

前版 V9.4 代码与自动化验收已完成：[0a42161 的 Windows CI 39562096181](https://github.com/wsdsb-111/VOCT-NEW/actions/runs/39562096181) 通过 **486 组完整发布回归、306 项构建部署，以及完整 EXE 冷启动／重启／实际媒体加载**，payload 与本机一致。当前智谱 GLM-5.3-Flash 已按 1 美元授权完成 6 次串行真实请求，全部 COMPLETE，原生费用估算 ¥0.0042528、缓存命中 5760 Token，详见[付费实测](docs/versions/v9/V9.4.md#source-1edee94c05c1)。其他 Provider、真实 CK3／桌面输入／Soak 待验收，保留候选。用户本机因此前并发测试死机，重启后一次仅运行一个测试进程，大型回归转隔离环境；本机原 `0x80000003` 失败仍作历史证据，重启后未重测，不用远端结果冒充本机通过。

本轮修复 V813 可信静态片段分类，并增加只读来源证据等级：原始来源键只在进程内，未知来源如实标记，不替代现有授权。详见 [V9.4.1 实施](docs/versions/v9/V9.4.md#source-b5721c084cd7)与[本版验证](docs/versions/v9/V9.4.md#source-926f5ad95881)。完整 CI 与实机状态以本版报告为准。

[V9.4.1 CI 39579976545](https://github.com/wsdsb-111/VOCT-NEW/actions/runs/39579976545)（准确代码 SHA `d1479db`）已通过 **488 组完整发布回归、306 项构建部署和完整 EXE 冷启动／重启／媒体加载**，与本机部署哈希一致。真实 CK3、本机输入及 Soak 仍未验收，本轮无新增付费请求。

### V9.3.9.3 及更早版本的历史证据

2026-10-20 本机启动与覆盖层修复：撤除外部整屏鼠标捕获补丁，保留后台输入处理；修正本机程序／媒体库的异常完整性标签，补齐便携副本缺失的55项语言资源，桌面与开始菜单入口统一回原安装目录。原目录隔离窗口已验证启动、优化返回后的键入及空白穿透；本轮验证与历史CI分开记录，详见[V9.3.9.3报告末节](docs/versions/v9/V9.3.md#source-14a110372303)。

2026-10-19追加修复：从优化／摘要编辑返回聊天后按当前指针位置恢复窗口输入捕获；隔离打包窗口已验证实际键入、焦点、草稿保留及空白穿透。代码`291040b`已推送main，[CI 39242368694](https://github.com/wsdsb-111/VOCT-NEW/actions/runs/39242368694)在原生Windows Runner通过471组回归，298项资源哈希与本机一致。详见[V9.3.9.3报告末节](docs/versions/v9/V9.3.md#source-14a110372303)。本地TEMP／junction环境限制仍保留；以下470组为此前冻结资源的历史结果。

Core／App／UI 当前为 V9.3.9.3 修复候选：带动作结果的当前回复允许只重写台词，保留原动作／ACK；补齐场外子女的公开父母导出证明，保留原始 CK3 年龄；长幼仅在当前可信公开关系及回应者知情范围内输出。最终470组发布回归通过、298项资源部署一致，隔离打包窗口验证正文实际刷新且动作不重放；证据见 [V9.3.9.3 报告](docs/versions/v9/V9.3.md#source-14a110372303)。已实测正常的摘要删除、窗口设置与摘要合同保持。真实 CK3、Provider 与 Soak 单列验收。

V9.3.9.1 历史基线已构建部署 298 项资源。人物认知入口只管理当前对话人物，不扫描全体人物，已撤下 V9.3.9 的 Worldline 认知服务生产接线。其 `a0748aa` 的 [CI 39131470796](https://github.com/wsdsb-111/VOCT-NEW/actions/runs/39131470796) 通过 459 组发布回归；此结果不代表 V9.3.9.2 全量验收。

双人／三人的全场动态摘要额度为时间 5 + 第三人 3，记忆硬上限分别为 80,000／84,000 Token；4 人以上保持 3+3，上限为 96,000 Token。成功注入并完成请求后按回应者冻结原文，放在可变对话前复用；失败候选不冻结，来源变化逐项复验。比例仍为 65%／70%／75%，窗口容量由当前配置读取；用户将自行设置 192,000，不硬编码。

认知入口只列当前对话人物：公开披露逐一记录给实际在场听众，私语只给指定对象，候场／缺席者不追溯获知。自动可见沿用外貌／身体白名单；称号公开。V9.3.9.2 的当前可靠公开父母子女及亲兄弟姐妹（含公开半亲）可免披露互知姓名、官职及全部特质；私生子与父母、继亲、堂表亲和秘密生物亲属不获得该白名单。已学得事实和手动特质状态按战役及 Owner→Target 持久化，并参与对应 NPC 的 Prompt 过滤；切换对话不向其他人物广播。

入口为“摘要”页的个人摘要管理区域上方“人物认知 · 当前对话”，独立选择“谁知道／关于谁”，无需展开人物目录或先有历史摘要，也不需要 Worldline 存档；无活动对话时显示说明。

当前年龄由动态游戏事实提供，不统一减一。V9.3.9.3 已修正活动 Workshop 子女导出缺少公开父母状态的问题；需要重启 CK3 并重新导出。历史“9岁说10岁”缺少同日期面板对照，仍未复现，不能将修正的证据缺口当作原场景已验收。Workshop Mod 2.0.5、Official Action 2.0.3、协议 3.0、存储 2.5／schema 2 保持。摘要配额、召回、冻结及关系来源合同沿用 V9.3.9。

V9.3.9 的亲子来源门禁、继亲标签、Parser 新旧日志回归、年龄分层诊断与 C17 作用域修复保留为历史基线；该版人物认知 UI／服务中的 Worldline 生产接线已由 V9.3.9.1 撤下。独立 `kids` 公开证据字段仍不宣称已被当前游戏加载。详见 [V9.3.9 合并计划](docs/versions/v9/V9.3.md#source-2dc569fecf2d) 与 [V9.3.9 实施报告](docs/versions/v9/V9.3.md#source-54622d0bdbec)。

- [V9.3.9.3 修复实施与验证报告](docs/versions/v9/V9.3.md#source-14a110372303)
- [V9.3.9.2 历史修复报告](docs/versions/v9/V9.3.md#source-584e06da8d4b)
- [V9.3.9.1 历史修复报告](docs/versions/v9/V9.3.md#source-3a7ba08c7d92)
- [V9.3.9.1 跨电脑交接与剩余任务](docs/versions/v9/V9.3.md#source-b1c822e3bfe5)：保留原停止时的进度与失败记录；本轮恢复授权及后续状态分别记录。
- [V9.3.9 合并计划](docs/versions/v9/V9.3.md#source-2dc569fecf2d)（历史基线）
- [V9.3.9 实施与交付报告](docs/versions/v9/V9.3.md#source-54622d0bdbec)（摘要合同基线）
- [V9.3.8 历史实施报告](docs/versions/v9/V9.3.md#source-2ea38b4cd8b9)
- [文档索引](docs/README.md)、[版本记录](CHANGELOG.md)、[Legacy Summary 合同](docs/README_摘要系统.md)

## 主要功能与边界

- **角色对话与在场管理**：支持多人、候场、暂离和返回；缺席期间的私聊不自动成为人物知识。
- **Legacy Summary**：每位回应 NPC 的固定历史只锚定当前玩家，完整纳入最近 2 篇 Legacy、合法官方追忆和完整合法玩家关系事项簿；固定文本首次构造后冻结。若完整来源无法放入预算，系统先压缩较旧对话，仍超出时在发送前暂停并显示预算分项。
- **第三人历史检索**：L0 仅提名，不读取历史索引或原文；明确玩家历史分句可按本场累计纳入最多 5 篇（2／3 人）或 3 篇（4+ 人）时间摘要及最多 3 篇第三人历史摘要，第三人上限跨所有目标共享。来源键、修订号、Campaign 与 Forget 校验继续有效，不新增模型检索或提取请求。
- **请求预算与上下文用量**：2／3／4+ 人分别受 65%／70%／75% 配置窗口比例及 80,000／84,000／96,000 Token 上限约束，实际取 Provider 可用余量允许值。玩家界面只显示一条“本场对话上下文”，保留本场各 NPC 最新请求，以最大占用显示配置窗口的最紧余量，不跨 NPC 相加；跨轮保留、换场重置。悬浮详情列出每位 NPC 的请求用量与有效 Provider 窗口。容量来源明确标识，生成中暂估，结束后优先使用原生 input/output 用量并估算缺失项。
- **事项簿与来源查看**：按真实姓名展示，支持搜索、日期过滤和分页。Pair 回填先预览再明确确认，批量逐 Pair 执行。后端按 source key 和 expected revision 复验原文；未绑定或多 Campaign 歧义保持只读。
- **Worldline 与家庭事实**：CK3 当前事实优先；Checkpoint、Live 数据和历史 Definition↔Runtime 绑定分别保留来源、新鲜度和身份边界。来源缺失或冲突时拒绝推断。世界知识 Prompt 默认关闭，按设置显式启用。
- **官方动作与信件**：动作经过确定性门禁、注册检查、结构化输出及本地校验。QUEUED、ACKNOWLEDGED、CONFIRMED 分开；ACK 不等于效果成功。金币／好感度以同命令游戏回读为准，未知效果不得自动重放。信件物理投递和接收后 Legacy 归档分别记账。
- **模型服务与诊断**：支持 Player2、OpenRouter、OpenAI-compatible、Ollama、DeepSeek、Gemini 和独立智谱 GLM。Chat／Action／Summary 经统一 Facade；原生用量与估算分开，部分流、取消和未知完成不得冒充成功。
- **三主题界面**：游牧／骑士／水墨分别对应内部键 `parchment`／`knight`／`ink`。

Memory4／Durable、Year/Life 自动生成和后台重建已退役。旧 `archiveSidecar` 不扫描、不读写，保留原始字节；Legacy Forget ledger 继续使用原 index／事务。历史迁移工具不属于 Runtime，也不在正常启动、构建或测试中执行。

## 运行与首次配置

使用 Windows 10/11、CK3 与配套 Voices of the Court Workshop Mod（item `3346777360`）。文档记录 descriptor 支持 `1.20.*`，实际兼容性应以已安装 Mod 的 descriptor、配套桥文件及实机验收为准。App 与 Workshop 内容分别发布；V9.3.9 保持 Workshop 2.0.5、协议 3.0 和存储 2.5 兼容。参见[外部运行依赖](docs/EXTERNAL_RUNTIME_DEPENDENCIES.md)及 [V9.3.9 实施报告](docs/versions/v9/V9.3.md#source-54622d0bdbec)。

1. 下载完整发布包，或克隆仓库后拉取 Git LFS 资源：

   ```powershell
   git lfs install
   git lfs pull
   node scripts/test-release-assets.js
   ```

2. 启动 `VOTC.exe`，配置 CK3 用户目录／日志路径及配套 Mod 路径。
3. 选择模型服务，配置 API 地址、模型、参数及 Key；对话、动作、摘要可分别选择 Provider。
4. 启动 CK3 并启用配套 Mod。先通过 Prompt 预览核对人物与日期，再开始对话或信件互动。

API Key 通过 Electron `safeStorage` 加密后保存在独立本地配置；常规配置不保存明文 Key。不要提交 `%APPDATA%/VOTC` 下的设置、摘要、分析数据，或 CK3 存档、日志及凭据。`resources/app/default_userdata/` 是交付默认数据，不是用户运行数据目录。

## 项目结构与开发

| 路径 | 职责 |
|---|---|
| `src/app/main/` | 主进程；`main.js` 装配 Conversation、Memory、Worldline、Provider、Action、Letter 与 IPC |
| `src/app/preload/` | Renderer 与主进程的受限 IPC 桥 |
| `src/app/renderer/` | 既有 React bundle、独立展示脚本、CSS 与主题资产；尚未恢复完整上游组件工程 |
| `src/app/shared/` | 前后端共用事项解析等代码 |
| `src/app/default_userdata/` | 默认 Prompt、标准 Action、本地化及编辑器资产 |
| `build/` | 源到目标映射、历史字节对照和 vendor 依赖锁 |
| `resources/app/` | 校验并部署的生成资源及已锁定运行依赖 |
| `scripts/` | 构建、部署、专项验证及唯一测试清单 `test-manifest.js` |
| `docs/` | 当前合同、分版本实施／验证报告和历史记录 |
| `compatibility-patches/` | 配套桥的历史快照；不代表完整 Workshop 源工程 |

源码构建使用 Node.js >=22；完整发布门禁含要求 Node 22 的历史 A/B 检查，复验和 CI 均使用 Node 22。先阅读根及对应目录的 `AGENTS.md`。只修改 `src/app/` 源，再构建、部署、核对生成资源；不要单独编辑 `resources/app/out/`。构建仅用 Node 内置模块，不安装、升级或重建 vendor 依赖，也不重编 Electron 壳。

关闭 VOTC 后，在仓库根 PowerShell 逐条执行，前一步成功后再继续：

```powershell
node scripts/runtime-dependencies.js
node scripts/build-runtime.js
node scripts/verify-runtime-build.js
node scripts/deploy-runtime-build.js
node scripts/verify-runtime-build.js --deployed
node scripts/test-release.js
git diff --check
```

先跑改动直接相关的专项，再跑完整发布回归。新增 `test-*.js` 必须登记到 `scripts/test-manifest.js`；数量以实际清单和本轮报告为准。构建及部署回执在忽略目录 `.build/`，不涉及用户数据。IPC、Prompt、设置、流式输出、动作、世界线或主题改动仍需对应的打包窗口及实机验证；静态测试不替代 CK3、真实 Provider、Soak 或远端 CI。

## 已知限制与历史资料

历史知识门禁不能完全消除模型幻觉；Provider 的未知事实表达和服务端缓存效果需要独立实测。当前家庭事实不能自动重建没有可信历史婚姻期间来源的过去继亲关系。来源权限、Campaign、Forget 和修订号不能由模型答案或亲属关系扩大。

Three-Mod 官职／称谓兼容已迁入独立 [CK3-Three-Mod-Compatibility](https://github.com/wsdsb-111/CK3-Three-Mod-Compatibility)，不属于本体必需依赖。V6／V7／V8 的实现和用户验收保存在[历史阶段入口](docs/README.md)，旧版本的配额、在线功能和验收结果不能覆盖当前合同。

## 许可证与致谢

模组文件遵循项目原有许可证。Voices of the Court 2.0 Mod © 2026 Durond 与 MrAndroPC，采用 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 授权。Electron、Chromium 及其他第三方组件遵循随附许可证，参见 `LICENSE.electron.txt`、`LICENSES.chromium.html` 和 `THIRD_PARTY_NOTICES.md`。

感谢 Voices of the Court 原作者、CK3 Mod 社区，以及参与测试、翻译、历史提示词和摘要系统改进的用户。
