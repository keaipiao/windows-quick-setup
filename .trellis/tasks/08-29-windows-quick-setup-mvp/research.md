# Windows Quick Setup MVP 研究资料

## 1. 官方能力与限制

| 主题 | 资料 | 规划结论 |
| --- | --- | --- |
| 任务栏 | https://support.microsoft.com/en-us/windows/experience/personalization/customize-the-taskbar-in-windows | Windows 11 默认任务栏居中；搜索、任务视图、小组件可配置；开始按钮不能移除但可左对齐 |
| Windows 11 设置值 | https://learn.microsoft.com/en-us/windows/apps/develop/settings/settings-windows-11 | 提供 TaskbarAl、ShowTaskViewButton、TaskbarDa 等设置参考；实现必须按 build 验证 |
| 任务栏策略 | https://learn.microsoft.com/en-us/windows/configuration/taskbar/policy-settings | 可用策略包括搜索、小组件、任务视图、通知区域清理和分组；适合作为官方优先路径 |
| Explorer 菜单 | https://support.microsoft.com/en-us/windows/set-file-explorer-to-open-to-this-pc-instead-of-quick-access-b2c7d271-027b-b35f-917e-897f66e68e5c | Windows 11 使用精简右键菜单，旧命令在“显示更多选项”；一键经典菜单不是稳定公开用户 API |
| Alt+Tab | https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-multitasking | BrowserAltTabBlowout 的窗口/标签策略有官方语义；可实现目标，但需验证具体 build |
| Alt+Tab 用户设置 | https://support.microsoft.com/en-gb/windows/how-to-multitask-in-windows-b4fa0333-98f8-ef43-e25c-06d4fb1d6960 | 用户可选择 Alt+Tab 展示标签范围；首版目标是 Edge 每窗口一个项目 |
| 通知区域 | https://learn.microsoft.com/en-us/windows/win32/shell/notification-area | overflow area 是未显示在主区域的活动注册图标区域；系统没有稳定的一键全部显示 API |
| 注册表监听 | https://learn.microsoft.com/en-us/windows/win32/sysinfo/retrieving-data-from-the-registry | RegNotifyChangeKeyValue 可做粗粒度变化通知；适合 TrayAgent 增量重扫 |
| 登录任务 | https://learn.microsoft.com/en-us/windows/win32/taskschd/logontrigger | 可用登录触发器启动当前用户范围 TrayAgent |
| Windows Update 策略 | https://learn.microsoft.com/en-us/windows/deployment/update/waas-wu-settings | NoAutoUpdate 和 AUOptions 是官方策略路径；“停止更新”是用户语言，底层必须验证自动检查、下载和安装是否真的被阻止，并显示安全风险 |
| Windows Update FAQ | https://support.microsoft.com/en-US/Windows/Deployment/Updates-Lifecycle/windows-update-faq | 官方更新与暂停行为会随 Windows 版本变化，必须做版本化验证 |
| Windows Update 新体验 | https://blogs.windows.com/windows-insider/2026/04/24/your-windows-update-experience-just-got-updated/ | 暂停日期和可重新暂停的体验持续演进，不能把 UI 限制硬编码为产品上限 |
| 电源模式 | https://support.microsoft.com/en-us/windows/change-the-power-mode-for-your-windows-pc-c2aff038-22c9-f46d-5ca0-78696fdf2de8 | 官方电源模式含最佳节能、平衡、最佳性能；目标值不是所有机器的默认值 |
| powercfg | https://learn.microsoft.com/en-us/windows-hardware/design/device-experiences/powercfg-command-line-options | 可查询和配置电源方案、超时和休眠相关状态 |
| 电源 API | https://learn.microsoft.com/en-us/windows/win32/api/powrprof/nf-powrprof-powersetuserconfiguredacpowermode | 可作为最佳性能等用户电源模式的官方 API 路径 |
| UAC | https://learn.microsoft.com/en-us/windows/security/application-security/application-control/user-account-control/settings-and-configuration | ConsentPromptBehaviorAdmin、EnableLUA、PromptOnSecureDesktop 等值及默认/目标语义有官方说明 |
| UAC 工作方式 | https://learn.microsoft.com/en-us/windows/security/application-security/application-control/user-account-control/how-it-works | “永不通知”不等于关闭所有安全机制；标准用户仍可能需要管理员凭据 |
| 时钟设置 | https://support.microsoft.com/en-US/Windows/Experience/Personalization/set-time-date-and-time-zone-settings-in-windows | 任务栏时间和系统区域设置的官方入口；秒数实现需要按版本验证 |

## 2. 第三方/成熟产品实现参考

| 项目 | 参考价值 | 使用边界 |
| --- | --- | --- |
| Microsoft PowerToys | https://learn.microsoft.com/en-us/windows/powertoys/general | 参考设置分组、状态反馈、系统风格和权限体验，不复制其所有功能 |
| PowerToys redesign | https://medium.com/@Niels9001/redesigning-powertoys-for-windows-11-6d718eb89f9c | 参考 Windows 11 信息层级、导航和卡片的视觉取舍 |
| Fluent portfolio | https://www.mariannegiesemann.com/design/fluent | 参考 Fluent 材料、层级、动效和系统感 |
| Win11Debloat | https://github.com/Raphire/Win11Debloat | 参考 Windows 11 注册表/PowerShell 兼容路径；产品必须增加读回验证和快照 |
| Sophia Script | https://github.com/farag2/Sophia-Script-for-Windows | 参考大量可逆 tweak 的组织方式和版本差异处理 |
| Chris Titus WinUtil | https://github.com/ChrisTitusTech/winutil | 参考工具型设置分类、脚本化操作和风险提示 |
| O&O ShutUp10++ | https://manuals.oo-software.com/ooshutup10/docs/intro/ | 参考隐私/策略工具的状态、推荐配置和用户可控性 |
| O&O profiles | https://manuals.oo-software.com/ooshutup10/docs/common-features/profiles-and-export/ | 参考可导出配置、配置档和恢复/导入概念 |
| NotifyIconPromote | https://github.com/Aemony/NotifyIconPromote | 参考托盘图标 IsPromoted 及自动提升的兼容实现思路 |
| StopUpdates10 | https://greatis.com/stopupdates10/ | 参考更新控制的高风险边界；不把服务阻断作为默认实现 |
| ExplorerPatcher | https://github.com/valinet/ExplorerPatcher | 参考任务栏和 Explorer 深度修改的兼容风险；首版不依赖替换 Explorer |

## 3. UI 框架与设计系统资料

| 资料 | 结论 |
| --- | --- |
| Tauri architecture: https://v2.tauri.app/concept/architecture/ | 使用系统 WebView 和 Rust，适合低常驻开销与系统能力集成 |
| Tauri capabilities: https://v2.tauri.app/security/capabilities/ | 可对 IPC 能力做最小白名单，适合权限边界设计 |
| WebView2 distribution: https://learn.microsoft.com/en-us/microsoft-edge/webview2/concepts/distribution | 发布时需处理 WebView2 运行时分发/已安装环境 |
| Electron why: https://www.electronjs.org/docs/latest/why-electron | Electron 的生态和 Chromium 一致性强，但运行时资源成本更高 |
| Electron security: https://www.electronjs.org/docs/latest/tutorial/security | 若采用 Electron，必须严格限制 Node/IPC/导航能力 |
| WinUI 3: https://learn.microsoft.com/en-us/windows/apps/winui/winui3/ | 纯原生 Fluent 路径可行，但当前项目更重视 Web UI 的迭代和视觉自由度 |
| Windows App SDK: https://learn.microsoft.com/en-us/windows/apps/windows-app-sdk/ | 后续可评估原生重构或混合方案 |
| Tailwind CSS 4: https://tailwindcss.com/blog/tailwindcss-v4 | 适合 token 化、快速迭代和自定义系统 |
| shadcn/ui: https://ui.shadcn.com/docs | 组件源码可控；React 版本直接适合 Electron，但不是 Tauri 的必须选择 |
| shadcn-svelte: https://shadcn-svelte.com/docs | Svelte 5/Tailwind 4 的可组合原语路径；应固定版本并自行建立 Fluent 视觉 |
| Windows app settings guidelines: https://learn.microsoft.com/en-us/windows/apps/design/app-settings/guidelines-for-app-settings | 推荐单列设置、合适宽度、即时反馈和清晰的控件语义 |
| Fluent 2 Windows: https://fluent2.microsoft.design/components/windows | 作为颜色、材料、组件和动效参考，不直接照搬组件库主题 |

### 3.1 P02 系统设置页的界面研究

| 参考 | 观察 | P02 采用方式 |
| --- | --- | --- |
| Microsoft App settings guidelines: https://learn.microsoft.com/en-us/windows/apps/design/app-settings/guidelines-for-app-settings | 设置页使用可滚动布局、约 1000–1100px 的可读宽度、分组标题；SettingsCard 将标题/说明/图标与右侧操作控件组合；有子选项时使用不超过一层的 SettingsExpander | P02 使用单列分组卡片，左侧说明、右侧控件；复杂设置只在需要时展开，不在首屏堆叠所有字段 |
| Microsoft ComboBox guidelines: https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/combo-box | 下拉框关闭时直接显示当前选择；适合把当前值作为控件的默认显示，而不是额外放一列“当前” | 所有单选目标先显示 provider 实时读取的当前选项；用户选择其他项后才形成待应用目标 |
| Microsoft Toggle / Radio guidelines: https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/toggles and https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/radio-button | Toggle 用于二元值；互斥模式且需要同时看到选项时使用 Radio；当选项较多或需要紧凑时使用 ComboBox | 右键菜单、开始按钮位置、搜索、Alt+Tab、电源模式、UAC 使用单一维度的 ComboBox；任务视图、小组件、托盘、休眠、秒钟使用 Toggle；Windows Update 精简为二态双段控件，不显示日期参数 |
| Microsoft PowerToys General settings: https://learn.microsoft.com/en-us/windows/powertoys/general | 设置按主题分组，每项由说明和控件组成；搜索、更新、备份与恢复等属于明确的设置入口，不把所有信息塞进一个状态面板 | P02 保留分组标题与右侧控件；移除重复的当前值栏；快照/恢复仍由产品页和恢复页负责 |
| O&O ShutUp10++ overview: https://manuals.oo-software.com/ooshutup10/docs/features/overview/ | 长列表采用一行一个开关，推荐/风险指示独立于开关；顶部动作负责批量应用和撤销 | P02 每行只保留主要控制；实验性/高风险用标题旁小图标，应用与撤销集中在页面级提交区 |
| WinUtil Tweaks: https://winutil.christitus.com/userguide/tweaks/ | 用推荐/高级分组、复选框和底部 Run/Undo 批量执行；“已安装”检测是辅助动作，不重复占用每行 | P02 保留页面级批量应用和可恢复流程，但不引入复杂预设层，避免把系统当前值和批量动作混在一起 |

P02 v6 的核心结论：设置页不显示逐行“未应用/已配置”。每个用户可见设置项都使用独立标题、说明和控件；一个控件只表达一个独立的用户决策/意图，相关参数只能在该设置项内部明确展示，不能让一个下拉框隐含修改多个用户维度。若一个用户意图在系统底层需要同时写入多个 provider 字段（例如“显示全部托盘图标”同时覆盖现有与未来新注册图标），应在 UI 合并为一个控件，在执行层统一编排并纳入同一快照。用户修改后，只在页面级提交区域启用“应用更改/撤销修改”，应用结果与快照状态留给概览页、结果页和恢复页表达。

P02 v4 的拆分规则：任务栏将开始按钮位置、搜索、任务视图和小组件分开，Alt+Tab 单独处理；Windows Update 将自动更新、暂停开关和暂停截止日期分开；电源将电源模式、接通电源/电池的屏幕关闭时长、接通电源/电池的睡眠时长和休眠开关分开。AC/DC 或接通电源/电池的并列控件仍是多个独立字段，只是为了比较方便放在同一行。

P02 v5 的布局规则：主分组和设置卡片全部纵向排列；当设置项增多时让页面自然滚动，不通过左右并排卡片强行对齐高度。托盘图标是一个用户可见的完整功能选项，恢复时仍按快照恢复其底层全部原始分布。

P02 v6 的边界规则：Windows Update 和 UAC 使用两个完全独立的设置项；Windows Update 内部的自动更新、暂停更新、停用自动下载/安装是互斥模式，暂停截止日期是仅在暂停模式下出现的条件参数。电源模式、屏幕关闭、睡眠、休眠、任务栏秒钟也各自使用独立的设置项卡片。设置页可以按“桌面与任务栏 / 更新与权限 / 电源与时间”做纵向章节，但章节标题不能替代设置项标题。

P02 v7 的控件规则：需要表达显示/隐藏的二元选项时，使用明确的双段控件，左侧放隐藏或保持系统分布，右侧放显示或全部显示；不要只放一个没有文字状态的开关。Windows Update 的自动更新、暂停更新、停用自动下载/安装在同一张 Windows Update 卡片的右侧以互斥单选呈现，UAC 使用下一张独立卡片。

P02 v8 的更新控件规则：Windows Update 遵循“用户只选择意图，不选择策略参数”的原则，改为右侧紧凑的二态控件“正常更新 / 停止更新”。“停止更新”内部固定以 2099-12-31 为目标，不显示日期选择器；卡片说明直接写明截止时间。UAC 仍保持下一张独立卡片。

### 3.2 更新工具的交互参考

| 参考产品 | 实际交互 | 对本产品的启发与边界 |
| --- | --- | --- |
| Chris Titus Tech WinUtil | Updates 页面提供 `Default`、`Security (Recommended)`、`Disable ALL Updates` 三种模式，并用 `Default` 恢复标准更新行为 | 三档模式适合高级用户，但“安全更新策略”不是本 MVP 的明确需求；首版采用更易懂的二态“正常更新 / 停止更新”，将恢复动作放在恢复页 |
| Windows Update Blocker | 以 `Disable Updates` 和 `Enable Updates` 作为直接的二态操作 | 证明用户更容易理解“启用/停用更新”而不是 NoAutoUpdate、AUOptions 等术语；但其保护服务设置的实现较激进，不作为我们的默认底层路径 |
| O&O ShutUp10++ | 将更新分成 Delivery Optimization、驱动、可选/预览更新、升级延迟、自动更新等多个独立开关 | 适合隐私/高级策略工具，不适合本工具的快速设置首屏；我们只保留一个 Windows Update 用户意图，底层字段统一纳入快照 |
| Windows 设置 | 原生暂停更新围绕时间/日期展开，且可用范围会随 Windows build 演进 | 本工具封装日期参数：用户不需要选择日期，但 UI 必须说明“停止至 2099-12-31”，provider 仍要按 build 写入、读回和验证 |

参考链接：[WinUtil 更新模式](https://christitus.com/windows-tool/?pubDate=20260120)、[Windows Update Blocker](https://windowsupdateblocker.com/)、[O&O ShutUp10++ Windows Update](https://manuals.oo-software.com/ooshutup10/docs/features/windows-update/)、[Microsoft 暂停更新](https://support.microsoft.com/en-us/windows/deployment/updates-lifecycle/pause-updates-in-windows)。

## 4. 研究结论和未决验证

- 官方路径能覆盖任务栏、Alt+Tab、更新策略、电源、UAC 和部分时钟能力；右键经典菜单、托盘未来自动显示和停止更新至 2099 需要兼容实现。
- 任何依赖未公开注册表值的功能都必须通过 build 探测、写入后读回和实际 UI 验证；不能只因为第三方工具使用过就当作稳定契约。
- Windows 默认值应来自干净虚拟机按版本建立的基线；当前开发电脑只能作为测试样本，不能作为产品默认。
- 首版优先验证 Windows 11 24H2 和 25H2；如果未来 build 破坏兼容路径，provider 应显示“不支持/实验性不可用”并保护快照。
