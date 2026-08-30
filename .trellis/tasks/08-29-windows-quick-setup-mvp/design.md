# Windows Quick Setup MVP 技术设计

## 1. 总体架构

推荐采用 Tauri 2 + Svelte 5 + TypeScript + Vite + Tailwind CSS 4 + shadcn-svelte/Bits UI + Rust windows crate。

分层如下：

1. UI 层：展示系统当前值、用户草稿、风险、快照和操作进度；不直接访问注册表、策略或系统命令。
2. 应用层：编排 read → snapshot → apply → verify → restore 流程，统一处理错误、权限和重启提示。
3. 设置提供器层：每个设置组一个 provider，负责读取当前状态、计算目标、应用和恢复。
4. 系统适配层：注册表、PowerShell/Win32 API、powercfg、Task Scheduler、Explorer/Shell 刷新。
5. 权限层：普通用户进程负责界面和用户级设置；仅在需要管理员权限时调用签名的 elevated broker；不让整个 UI 常驻管理员权限。
6. 后台代理：TrayAgent 只负责未来托盘图标策略，运行在当前用户上下文，不承担主界面功能。

所有 provider 必须实现统一的能力模型：

- detect：检查 Windows 版本、SKU、当前策略、值的来源及是否被组织管理。
- read：返回可序列化的当前状态和字段存在性。
- plan：从用户选择计算变更计划，并列出风险、重启需求和使用的实现路径。
- snapshot：在变更前保存该 provider 的完整状态。
- apply：按计划写入。
- verify：重新读取并逐字段比较；失败时记录准确结果，不自动回滚已完成的设置。
- restore：按快照恢复，不依赖当前 Windows 默认。
- default_target：根据版本、SKU 和干净基线返回恢复 Windows 默认的目标；不能通过读取当前值冒充默认。

## 2. 作用域、策略和权限

- 用户级设置：写入当前用户 HKCU 或用户范围 API，只影响当前登录用户，通常不需要管理员权限。
- 设备级设置：写入 HKLM、系统服务、电源设备级状态或所有用户策略，通常需要管理员权限。
- 策略：写入 Windows 的 Software\Policies 或 CSP/GPO 对应位置。策略可能覆盖普通设置，也可能由组织管理。应用前必须检测“本机策略/组织策略”来源，若不能安全覆盖则显示锁定原因。
- 所有 provider 返回 scope、source、requires_admin、managed_by_policy 字段，UI 据此显示“当前用户 / 此设备 / 组织策略”。

## 3. 快照和恢复模型

采用“应用前快照 + 内部恢复保护点 + 操作记录”三层模型，避免把用户可恢复的历史和一次性安全数据混在同一个列表中。

- 应用前快照：每次 apply 前读取本批次所有受影响字段并创建；快照必须完整封存并通过摘要校验后才能开始写入。全部应用和验证成功后，快照转为 P03 可见的成功应用恢复点。
- 内部恢复保护点：从 P03 执行恢复前，保存当前实际状态，用于支持一次“撤销本次恢复”；保护点不进入 P03 普通列表。P04 失败页恢复是原 apply 操作的延续，直接复用该操作的应用前快照，不创建保护点或新快照。
- 操作记录：记录应用、验证、恢复及错误详情；它不是恢复点，也不应被渲染成可恢复快照。

应用或验证失败时不自动回滚。能够独立完成的设置继续保留已应用结果，失败项保持实际失败后的状态；应用前快照作为隐藏的待处理恢复点保留。P04 恢复验证成功后，该待处理恢复点立即从用户界面隐藏并归档；恢复失败、取消或进程中断时继续保留并允许重试。

建议的数据结构：

    Operation
      id: UUID
      kind: apply | restore_snapshot | restore_default
      status: prepared | applying | verifying | succeeded | partial | failed | interrupted | recovering | recovered | recovery_failed
      snapshot_id: UUID?
      protection_snapshot_id: UUID?
      setting_group_ids[]
      plan_hash
      request_key
      write_started: boolean
      error

    Snapshot
      id: UUID
      created_at: UTC timestamp
      app_version
      os_build / sku / architecture
      kind: apply_before | restore_protection
      visibility: normal | incident | internal
      lifecycle: capturing | sealed | active | resolved_archived
      operation_id: UUID
      setting_group_ids[]
      entries[]
      digest

    SnapshotEntry
      provider_id
      setting_id
      scope: user | device | policy
      implementation_path
      value_type
      location
      value_name
      existed: boolean
      value: serialized value
      expected_after_value: serialized value?
      auxiliary_state: JSON
      precondition_hash

    SnapshotEntry
      provider_id
      scope: user | device | policy
      implementation_path
      value_type
      location
      value_name
      existed: boolean
      value: serialized value
      auxiliary_state: JSON
      precondition_hash

字段 existed 必须保留。恢复时不存在的值要删除，存在的值要写回，不能把“不存在”还原成空字符串、0 或默认类型。

### 3.1 并发、崩溃和外部修改

- 快照采用两阶段持久化：`capturing → sealed`。未封存或摘要不匹配的快照不能触发任何写入。
- 使用全局互斥锁、`request_key` 和 `plan_hash`，同一操作的重试复用原操作和原应用前快照，不能重复创建快照或重复写入。
- 应用过程中关闭程序或系统重启后，启动时重新读取受影响字段：若尚未开始写入则归档为无变化；若已开始写入或结果未知，则标记为中断并保留快照，等待用户处理，不自动重新应用或自动回滚。
- 恢复应用前快照时，以本批次全部受影响字段为范围；实际值与应用前值不同的字段恢复，未发生变化的字段幂等跳过，不触碰批次之外的设置。
- 恢复前比较当前值与 `expected_after_value`。如果发现期间被其他程序或用户改动，界面明确提示可能覆盖外部变化，默认要求用户再次确认。
- 快照采用 JSON 文件或 SQLite 存储。MVP 建议先用 SQLite，便于按操作、设置组和生命周期查询；敏感信息不进入快照。
- P03 普通列表只查询 `kind=apply_before` 且 `visibility=normal`、`lifecycle=active` 的成功应用恢复点。事故恢复点和内部保护点只由对应操作流程读取。
- 失败应用恢复验证成功后使用 `resolved_archived` 归档并从 UI 隐藏，不立即物理删除；恢复失败、取消和未完成操作禁止清理。成功应用恢复点被使用后继续保留。

## 4. 首版 provider 设计

### S01 Explorer 经典右键菜单

- 目标对象：文件、目录和 Explorer 空白区域的右键菜单。
- 兼容实现：写入经过版本检测的 Explorer CLSID 覆盖键，然后刷新 Explorer。
- 不能把该注册表覆盖当作公开稳定 API；provider 必须记录版本、原值存在性和刷新动作。
- 验证：在 Explorer 中分别测试文件、文件夹和空白处菜单；关闭覆盖后测试 Windows 11 原生菜单。

### S02/S03 托盘图标

- Windows 通知区域主区域右侧的隐藏图标飞出区域通常称为 overflow area，即点击任务栏右端的“^”后出现的区域；不是一个用户可自由布局的独立窗口。
- 用户界面只呈现一个 F02“托盘图标”设置项；S02（现有图标）和 S03（未来图标）是同一用户意图在底层的两段执行流程，不应在设置页拆成两个选项。
- 当前图标：读取 HKCU\Control Panel\NotifyIconSettings 下的注册项和 IsPromoted。快照保存每项的值、是否存在、以及可以读取到的标识字段；apply 仅修改本工具拥有的 display 字段。
- 未来图标：TrayAgent 以当前用户身份在登录时启动。优先用 RegNotifyChangeKeyValue 监听 NotifyIconSettings 子树变化；每次事件后重新枚举并重新注册监听。Explorer 重启、代理重启或通知丢失时执行一次全量扫描。
- 增量规则：只处理新出现且没有用户明确隐藏意图的图标；建立 owned/seen ledger，避免循环修改和覆盖用户后来选择。低频自愈定时器只作为兜底，不作为主要监听方式。
- 风险：NotifyIconSettings 和 Shell 的行为不是稳定公开的一键全显契约，因此 S03 标记实验性；物理空间不足时 Windows 仍可能将图标放进 overflow area，产品应在状态中说明“请求显示”不等于保证突破系统布局。
- 停用自动显示后，代理应停止自启并解除监听；不应把所有未来图标强制写回隐藏。

### S04 任务栏布局

- 用户界面必须拆成 F03 开始按钮位置、F04 搜索显示方式、F05 任务视图按钮和 F06 小组件按钮四个独立设置项；“任务栏布局”只能作为分组标题，不能作为一个多目标下拉框。
- 左对齐使用 TaskbarAl=0；任务视图使用 ShowTaskViewButton=0；小组件使用 TaskbarDa=0。
- 搜索优先调用受支持的用户设置/策略路径，并根据 build 选择“隐藏按钮”而不是假设删除组件。
- apply 后先广播设置变更；仅需 Explorer 刷新的设置在全部写入后自动刷新一次，随后 verify 重新读取并检查实际生效状态。若某项需要退出当前用户才能生效，产品统一按“需要重启 Windows”处理，不执行单独注销；如果同批次同时包含 Explorer 刷新和 Windows 重启要求，则由 Windows 重启统一完成 Shell 重新加载。
- “开始按钮显示”不是可关闭目标；目标是保持开始按钮并把它靠左。

### S05 Alt+Tab

- 这是一个用户可见设置项 F07。目标为每个 Edge 窗口只出现一个 Alt+Tab 项，同时保留其他应用窗口；“最近三个标签”与“仅显示窗口”是同一项的不同目标。
- 官方/策略路径优先：Multitasking CSP 的 BrowserAltTabBlowout 语义中，值 4 表示仅显示窗口；可按 build 使用用户范围策略。
- Microsoft 当前文档将 BrowserAltTabBlowout 标为 preview；因此 F07 在产品中显示实验性标识，并必须按 Windows build 做能力检测与实际验证。
- 兼容读取需要识别旧的 MultiTaskingAltTabFilter：常见语义中 2 表示最近三个标签，3 表示不显示标签。provider 不能只设置一个值就宣称成功，必须通过读取和 UI/自动化验证确认。
- Edge 专属语义由 Windows 处理；对非 Edge 浏览器不作首版稳定承诺。

### S06 Windows Update

- 这是一个用户可见设置项 F08，而不是多个设置项。界面只显示两个互斥目标：`正常更新` 与 `停止更新`；“停止更新”固定以 `2099-12-31` 作为内部目标，不显示日期选择器。
- 官方优先：使用 Windows Update policy 的 NoAutoUpdate/AUOptions 等位置，写入后在高风险确认中说明会影响安全更新；不把停止服务作为默认路径。
- 停止模式按 Windows build 探测并组合可验证的更新策略与期限字段，包括 PauseUpdatesExpiryTime、PauseFeatureUpdatesEndTime、PauseQualityUpdatesEndTime、FlightSettingsMaxPauseDays 等兼容字段；只有写入后读回并实际验证成功，才向用户报告“停止更新”。
- 若长日期字段缺失、被 Windows Update 覆盖或验证失败，provider 必须报告失败并保留当前实际状态；不能把官方短期暂停或“停用自动下载/安装”降级结果伪装成已经停止更新。应用前快照必须保留，用户可通过 P04 结果卡片或概览页待处理操作手动撤销本次写入，不自动回滚。
- provider 读取自动更新策略、暂停日期、服务状态及策略来源；不把“推荐更新”单独做成重复设置。
- 应用和恢复后刷新 Windows Update 状态并重新读取，必要时提示重启相关服务；服务永久阻断属于实验性高级动作，不在本设置项的默认实现中。

### S07 电源

- 用户界面拆成 F10 电源模式、F11 屏幕关闭时间、F12 睡眠时间和 F13 休眠四个设置项；接通电源/电池只作为 F11/F12 中明确标注的两个参数，不合并成“电源与睡眠”单一选择。
- 电源模式目标使用 PowerSetUserConfiguredACPowerMode 等受支持接口或系统 powercfg 能力；读取当前活动方案和 AC/DC 参数。
- “最佳性能”是用户目标，不是产品声称的所有 Windows 版本默认值。
- 永不关闭屏幕与不睡眠/休眠分别设置 AC 和 DC，避免用户只插电使用时误改电池策略。
- 休眠开关单独快照；关闭休眠可能影响 hiberfil.sys 和 Fast Startup，UI 必须单独警告。
- 验证活动方案、powercfg /query 结果和实际超时；恢复时按原方案、原超时和原休眠状态写回。

### S08 UAC

- “永不通知”指管理员账户提升时不再弹出安全桌面全屏确认，不等于关闭 Defender、SmartScreen 或所有安全检测。
- 目标值包括 ConsentPromptBehaviorAdmin=0，并保留 EnableLUA=1；PromptOnSecureDesktop 是否改为 0 由目标策略映射决定，必须和读取结果一起显示。
- 标记高风险；修改后如果需要退出当前用户才能完整生效，统一提示“需要重启 Windows”。标准用户账户仍可能要求输入管理员凭据。
- 优先检查组织策略和安全基线；若有管理策略，不能静默覆盖。

### S09 时钟秒数

- 读取并写入对应用户范围的 ShowSecondsInSystemClock，优先调用受支持的 Windows 设置路径。
- 兼容字段不可用时显示不支持，不把普通时间格式设置误当成秒数设置。
- 重新读取任务栏状态；提示显示秒钟可能带来轻微刷新和功耗影响。

## 5. Tauri、Electron 与 WinUI 选择

| 方案 | 优点 | 主要代价 | 本产品结论 |
| --- | --- | --- | --- |
| Tauri 2 + Web UI | 使用系统 WebView2，Rust 适合 Win32、注册表、权限边界；安装包和常驻内存通常更小；前端可快速做精致 UI | 需要处理 WebView2 环境差异、Rust/前端 IPC 和 Windows 原生细节 | 推荐 |
| Electron | Chromium 一致、生态成熟、React/shadcn/ui 直接可用、招聘和调试成本低 | 自带 Chromium/Node，常驻内存和安装体积通常更高；权限边界更容易被做成过大的主进程 | 可作为原型或团队已有 Electron 资产时的备选 |
| WinUI 3 / Windows App SDK | 原生 Fluent、一致的 Windows 体验、官方组件和无障碍路径好 | UI 生态和跨层迭代速度不如 Web；Web 设计资产迁移成本高；原生能力仍需处理兼容性 | 若目标是纯 Windows 原生发行版，可在后续评估，不作为当前首选 |

推荐开发模式：Tauri 2 桌面壳 + Svelte 5 页面 + Rust 设置引擎 + 最小化 elevated broker。UI 进程永不直接拥有管理员权限；只把必要的系统操作暴露成白名单 IPC 命令，并在 Rust 层做参数校验、版本检测和审计。

## 6. UI/UX 设计约束

- 以 Fluent 2 为视觉参考，但形成自己的 token：背景层级、文本层级、系统强调色、危险色、边框、圆角、阴影和动效时长。
- 采用 Segoe UI Variable；正文和数值优先保证可读性，状态标签只表达“已启用 / 未启用 / 部分生效 / 实验性 / 被策略锁定”等有限语义。
- 顶层导航：概览、设置、恢复。桌面宽度较窄时保持单列；设置项使用分组卡片，不做多层折叠面板。
- P02 设置页中，控件初始值绑定 provider 实时读取的当前值；不再单独渲染“当前”列或逐行应用状态。用户选择其他选项后形成页面级待应用草稿，通过统一的“应用更改/撤销修改”提交；结果页/概览页再表达快照与执行结果。
- P02 设置页遵循“一控件一用户决策”：任务栏、更新、电源等不同用户维度必须拆成独立控件；相关字段可以通过同卡片、同一行的明确子控件或条件展开组织，但不得用一个下拉框隐含修改多个用户决策。若单一用户意图需要协调多个底层字段（托盘图标属于此例），UI 保留一个完整选项，provider 在执行层统一处理并写入同一快照。
- P02 每个用户可见设置项使用独立卡片或独立列表行；“Windows Update 控制”和“UAC 提示级别”不能共用一个设置项标题或同一个多目标控件；F08 使用紧凑二态控件，不显示日期选择器。
- P02 二元显示控件的视觉顺序固定为左侧“隐藏/保持分布”、右侧“显示/全部显示”；Windows Update 的“正常更新/停止更新”固定放在该卡片右侧，UAC 固定使用独立卡片。
- P02 每个设置项的前导图标必须表达该行功能语义：右键菜单使用多项菜单图标、开始按钮使用 Windows 四窗格、搜索使用放大镜、任务视图使用叠放窗口、Edge 使用标签栏、更新使用循环箭头、应用安全提示使用盾牌锁；不得使用无法区分含义的通用显示器图标。
- P02 顶部页面说明只保留一行副标题；“桌面与任务栏”“更新与权限”只显示分组标题，不显示解释分组结构的副标题。右侧普通下拉框使用紧凑固定宽度，二元选择控件比普通下拉框更窄，并保持右对齐。
- P02 顶部“重新读取”和“应用更改”按钮与标题/副标题组合保持同高视觉节奏；“应用更改”使用明显的主色高亮。主内容右侧必须保留可见的滚动轨道和滚动滑块；不同设置分组之间使用明确的垂直留白。
- P02 所有设置项前导图标放入统一的 24px 视觉盒，图形不能因自身宽度造成标题起始位置或视觉重心漂移；托盘图标尤其需要收窄并居中。
- P02 所有下拉和单选控件使用相同的总宽度与右边界；单选分格等宽，不能根据“隐藏/显示”或四字选项自动伸缩。页面标题、副标题和顶部操作按钮属于固定头部，滚动轨道只覆盖设置列表区域。
- P02 两个设置分组标题必须作为列表内容明确可见；第一个分组标题显示在首张设置卡片之前，后续分组标题与上一组最后一张卡片之间保留可感知的垂直留白。
- P03 恢复快照页必须把“恢复此快照”和“恢复 Windows 默认”呈现为两条独立的用户路径：前者回到某次应用前保存的真实状态，后者根据当前受支持 Windows 版本的干净基线恢复默认行为。默认恢复入口使用单独的提示卡片和风险图标，不能与快照列表中的恢复按钮混成一个下拉或统一操作。
- P03 快照列表采用时间线/档案式纵向结构，每一行只展示用户能理解的时间、成功应用前状态、设置数量、结果和“恢复此快照”；一份成功应用前快照对应一次“应用更改”，可以包含多个设置，不能按单个设置项拆成多份。失败应用快照、恢复保护点和“恢复 Windows 默认”操作记录不进入普通列表。内部 provider、策略、路径、作用域等实现信息不进入主列表；执行恢复前会保留当前状态用于“撤销本次恢复”，但不把它称为新的可见快照。恢复页固定头部不放置无实际价值的“重新读取”按钮。
- P04 应用进度页是概览页“应用全部目标”和系统设置页“应用更改”共用的过渡流程，不绑定单一入口，也不高亮某个一级导航。进行中主内容按“当前进度 → 操作记录”排列：整体进度展示阶段和进度条；快照提示作为操作记录的首行，并与下方设置记录使用完全相同的行模板、图标槽位、文字起点、右侧校验图标和固定宽度状态块；设置行至少区分等待处理、正在应用、正在验证、已完成四种状态，并允许在结束后显示应用失败、验证失败或未执行等具体结果；存在可读错误信息的失败行支持点击展开原地查看详情，没有详情时不显示展开入口；页面不重复提供应用或读取按钮。托盘图标与其他设置共用同一操作记录行和状态，成功场景不额外增加弹窗、结果卡片或重复的“已完成”提示；结束后由“结果反馈”卡片替换进度卡片。部分成功、验证失败、需要重启 Windows 等结果态通过同一个结果页模板中的结果反馈卡片和下一步操作表达；需要退出当前用户才能生效时，结果统一提示“需要重启 Windows”，按钮统一为“立即重启”，实际执行 Windows 重启，不执行单独注销；“部分设置已应用”和“应用失败”只是根据逐项验证结果切换的内容变体，不是两套页面。失败时不自动回滚，也不在 P04 伪造“已回滚”。结果卡片直接提供“恢复应用前状态”，点击后在当前流程内确认并直接复用本次应用前快照，不创建新快照；只有用户完成这次手动恢复后，结果才显示为已恢复。左下角必须复用 P01 v6 的完整插画场景（波纹、Windows 玻璃对象、叶片、浮球和两个嵌入场景的 3D 半透明玻璃牌），不能只复用两个菜单的坐标，也不能把它们实现成普通按钮或增加背景的独立卡片。用户指定参考图为 1:1 时，牌体及其阴影优先直接复用参考图像素或按参考图建立可复现的几何/材质组件，不能仅用 ImageGen 生成相似效果。各结果态复用同一信息架构，通过结果卡片和下一步操作替换进度卡片，不把内部 provider、回滚实现或命令名称暴露给用户。
- P05 高风险确认对话框作为 P02 系统设置页上的模态层，不创建独立导航页；遮罩覆盖客户端内容并保留系统设置上下文，底层不可操作。对话框内容按当前变更计划动态生成，只展示本次涉及的 Windows Update、UAC、屏幕/睡眠/休眠等高风险目标和面向用户的目标值，不展示 provider、注册表路径或策略名称。对话框标题保留一次“高风险”语义，使用深蓝盾牌警示图标表达需要谨慎确认的系统级操作；橙色“可能的影响”区域使用信息圆圈图标表达影响说明，避免两个相同警告图标竞争层级。标题区与主体之间使用低对比度、内缩对齐的细分割线。对话框必须同时呈现可理解的影响说明、应用前保存应用前状态的可恢复承诺，以及明确的“取消”和“确认应用”动作；不额外显示“取消不会修改任何设置”说明，取消不写入任何设置，确认后进入 P04 应用流程。对话框内的风险表达使用语义图标、文本和警示色，不依赖单一颜色；长目标列表需要在对话框内部滚动或折叠，不能撑破窗口。
- P06 托盘图标后台处理不创建独立页面、弹窗或结果卡片，也不出现在 P02 选择页。P02 只呈现“全部显示”用户选择；P04 只用现有操作记录行表达该设置的应用、验证和“已完成”状态。成功场景不重复提示；只有实际失败、部分生效或需要用户操作时，才使用 P04 已有的结果态说明。P06 的后台处理不向用户暴露监听器、注册表、代理或策略等实现术语；强制突破溢出区域另列实验性高风险能力，不进入 MVP 的稳定“全部显示”承诺。
- 采用 Tailwind 的 token 化类名和组件变体；shadcn-svelte 的组件源码放入项目并可修改，不把组件库当作产品视觉。
- 关键操作使用 Button、Switch、Radio Group、Date Picker、Dialog、Toast、Progress；危险操作必须使用确认 Dialog，普通开关尽量即时生效。
- 适配深色/浅色、100%/125%/150% 缩放、键盘导航、焦点可见、高对比度和 reduced motion。
- 材料效果只作为背景层或短暂弹层；核心信息不能依赖透明、模糊或颜色 alone。

## 7. 测试与发布

- 建立干净 Windows 11 24H2/25H2 虚拟机快照，记录版本、SKU、安装状态和每项干净基线。
- 单元测试覆盖 provider 的 read/plan/snapshot/restore，尤其是 existed=false 的删除恢复。
- 集成测试覆盖权限提升、Explorer 自动刷新与重启、统一“需要重启 Windows”提示、实际 Windows 重启、策略被组织管理、Windows Update 服务覆盖和代理自启。
- UI 自动化覆盖首屏读取、应用前确认、失败结果、恢复页手动快照恢复和恢复默认。
- 发布前对安装包签名；Tauri capability 采用最小权限；broker 只接受固定 provider 命令，不接受任意注册表路径或任意命令执行。

## 8. 研究依据

- Tauri architecture: https://v2.tauri.app/concept/architecture/
- Tauri capabilities: https://v2.tauri.app/security/capabilities/
- WebView2 distribution: https://learn.microsoft.com/en-us/microsoft-edge/webview2/concepts/distribution
- Electron security: https://www.electronjs.org/docs/latest/tutorial/security
- Windows app settings guidelines: https://learn.microsoft.com/en-us/windows/apps/design/app-settings/guidelines-for-app-settings
- Fluent 2 Windows: https://fluent2.microsoft.design/components/windows
- Registry change notification: https://learn.microsoft.com/en-us/windows/win32/sysinfo/retrieving-data-from-the-registry
- Task Scheduler logon trigger: https://learn.microsoft.com/en-us/windows/win32/taskschd/logontrigger

## 9. Figma 原型连线兼容备注

- Prototype 反应统一写入当前 API 的 `actions` 数组；Figma Desktop 当前版本会拒绝只使用已弃用的 `action` 字段，避免回退到旧字段造成连线丢失。
- P04 应用进度页的自动成功跳转挂在顶层页面 Frame 上，避免把计时器绑定到不可见或嵌套热区。Figma Desktop 126.8.16 在通过本地插件写入 `AFTER_TIMEOUT` 时，会把插件传入数值按秒转换到面板显示；生成器因此写入 `1.5`，让编辑器实际保存并显示为 `1500ms`。主流程已在 Figma Presentation 中验证为“概览 → 应用进度 → 成功结果”。
