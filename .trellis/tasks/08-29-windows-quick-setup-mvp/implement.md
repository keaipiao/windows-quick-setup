# Windows Quick Setup MVP 实施计划

## 阶段 0：UI/UX 设计与 Figma 原型（代码前）

- [x] 确定全局视觉方向：Fluent 取舍、品牌气质、色彩/字体/间距/圆角/阴影/材料/动效/图标和状态 token。
- [x] 设计全局应用壳与导航的 SVG 线稿，并确认浅色、深色、窄窗口和键盘焦点。
- [x] 逐页完成概览页 SVG 线稿及其正常、部分生效、需要重启和待处理恢复状态。
- [x] 逐页完成设置页 SVG 线稿及九个设置组的官方/实验性/高风险/锁定/失败状态。
- [x] 逐页完成恢复页 SVG 线稿，明确区分“恢复快照”和“恢复 Windows 默认”。
- [x] 逐页完成应用进度、结果、高风险确认和托盘代理状态的 SVG 状态线稿。
- [x] 对每个已确认的单页线框生成 ImageGen 高保真参考图；一次只生成一个页面，不合并多个页面。
- [x] 评审并冻结所有页面高保真参考，修正 ImageGen 不可靠的文字、图标和细节。
- [x] 在全部页面参考确认后建立 Figma Variables、组件、状态 variants、页面和可点击原型。
- [x] 输出 Figma token 到 Tailwind/shadcn-svelte token 的映射表；未通过设计确认不得进入代码实施。

> Checkpoint: Figma MVP v1.0 is frozen in `design/FIGMA-BASELINE.md` on 2026-08-30. Implementation begins at Stage 1.

## 当前实施记录（2026-09-01）

- [x] 完成 Tauri 2 + Svelte 5 + TypeScript + Vite 工程骨架，并接入 Tailwind CSS 4。
- [x] 建立前端应用壳、导航、概览、系统设置、恢复快照、快照详情、应用进度/结果和风险确认交互。
- [x] 接入 Figma 冻结基线中的 P01 插画资产；侧栏底部使用透明命中区域复用批准的 3D 玻璃牌匾，不重绘为平面按钮。
- [x] 建立 mock IPC 与设置合同，明确当前预览不会写注册表、调用系统命令、提权或重启 Windows。
- [x] 通过 `npm run check`、`npm run build`、`cargo check` 和 `npm run tauri:build`；已验证 Windows 桌面预览的主要页面和恢复确认流程。
- [ ] 真实 Windows provider、快照持久化、权限边界和集成测试尚未接入；以下阶段清单仍以实际 provider 完成为准。

## 阶段 1：项目骨架与开发约束

- [ ] 初始化 Tauri 2 + Svelte 5 + TypeScript + Vite 工程。
- [ ] 配置 Tailwind CSS 4、自有 Fluent token、深浅色主题、字体回退和高对比度变量。
- [ ] 引入并本地化 shadcn-svelte/Bits UI 所需原语；固定依赖版本，避免组件库升级破坏视觉。
- [ ] 建立 Rust workspace 模块：app、contracts、providers、system、privileged、tray-agent。
- [ ] 建立前端模块：layout、settings、recovery、components、stores、ipc。
- [ ] 配置 lint、format、TypeScript 检查、Rust clippy/fmt、基础测试和 Windows 构建。

## 阶段 2：系统信息、合同和权限边界

- [ ] 实现 OS build、SKU、架构、当前用户和管理员能力检测。
- [ ] 定义 SettingProvider、SettingState、ChangePlan、Snapshot、SnapshotEntry、ApplyResult 等前后端合同。
- [ ] 定义 provider 能力状态：supported、partial、experimental、blocked、requires_restart、managed_by_policy。
- [ ] 实现固定命令白名单 IPC；UI 不接受任意注册表路径、PowerShell 文本或系统命令。
- [ ] 实现最小权限 elevated broker 设计和开发期调用占位；正式发行前加入代码签名和 broker 安全验证。

## 阶段 3：快照、恢复和错误处理

- [ ] 选择并实现 SQLite 快照存储，保存 OS build、scope、source、implementation_path、字段存在性和值。
- [ ] 实现应用前快照、内部恢复前保护点、成功应用恢复快照、恢复 Windows 默认和 P04 失败恢复的统一流程；P04 失败恢复复用原应用前快照，不重复创建快照。
- [ ] 实现不存在值的删除恢复、类型保持、部分成功状态、失败结果和手动恢复。
- [ ] 实现 precondition_hash，检测用户在确认后通过其他工具修改同一设置的情况。
- [ ] 实现仅展示成功应用恢复点的快照列表、详情、恢复确认、结果展示和保留策略；失败应用恢复点与恢复前保护点只作为隐藏内部数据管理。

## 阶段 4：官方优先的用户级 provider

- [ ] S04 任务栏：左对齐、隐藏搜索、任务视图、小组件；按 build 选择实现路径，应用后按需自动刷新 Explorer；若 provider 要求退出用户，统一进入“需要重启 Windows”结果。
- [ ] S05 Alt+Tab：读取并应用 Edge 标签展示策略，目标为每个 Edge 窗口一个项目；保留其他应用窗口；完成自动化验证。
- [ ] S07 电源：读取活动方案、AC/DC 屏幕/睡眠超时、电源模式和休眠状态；实现最佳性能、永不关闭和不睡眠/休眠。
- [ ] S08 UAC：实现“永不通知”目标映射、启用 UAC 的保护性约束、组织策略检查和统一“需要重启 Windows”提示。
- [ ] S09 时钟秒数：读取、应用、验证和恢复。

## 阶段 5：兼容/实验性 provider

- [ ] S01 经典右键菜单：实现版本检测、原值快照、覆盖写入、Explorer 刷新和恢复。
- [ ] S02 托盘当前图标：枚举 NotifyIconSettings，保留每个值的存在性，应用当前存量全显并验证。
- [ ] S03 TrayAgent：实现登录触发、注册表子树通知、Explorer 重启后的重扫、owned/seen ledger、停用和自愈扫描。
- [ ] S06 Windows Update：实现“正常更新 / 停止更新至 2099-12-31”二态目标，按 build 探测长日期字段和官方策略路径，完成验证失败结果展示、手动恢复入口与高级风险确认；不默认停止更新服务。

## 阶段 6：按 Figma 1:1 实施页面与交互

- [ ] 按 Figma 实现全局应用壳、导航、概览页、设置页和恢复页；组件、布局和状态与原型一致。
- [ ] 按 Figma 实现概览页：系统版本、当前状态摘要、待处理恢复、失败/需重启提醒。
- [ ] 按 Figma 实现设置页：按设置组展示当前值和目标值；官方/实验性/高风险状态可筛选。
- [ ] 按 Figma 实现恢复页：恢复快照和恢复 Windows 默认使用两个不同按钮及不同确认文案。
- [ ] 按 Figma 实现单一 P04 应用结果模板：全部成功、部分设置已应用、应用失败、验证失败和需要重启 Windows 使用同一页面结构，仅动态替换结果卡片、图标、文案、操作和记录行状态；需要退出用户时固定显示“立即重启”并执行 Windows 重启；不实现“应用未完全成功”重复页面。
- [ ] 添加单项应用和批量应用的阶段进度、失败项清单、可展开错误详情、P04 页内手动恢复入口和恢复结果。
- [ ] 覆盖键盘焦点、快捷键、屏幕阅读器名称、深色/浅色、缩放和 reduced motion。

## 阶段 7：测试矩阵与打包

- [ ] 准备干净 Windows 11 24H2 与 25H2 虚拟机，记录每个设置的实际基线，不使用开发机基线。
- [ ] 为每个 provider 建立 read/apply/verify/restore 集成测试；对失败、策略锁定和权限拒绝做负向测试。
- [ ] 测试用户预先自定义的环境，确认快照恢复精确还原而不是写入猜测的默认值。
- [ ] 测试 Explorer 自动刷新、统一 Windows 重启、UAC 生效延迟和 Windows Update 服务覆盖。
- [ ] 测试未来托盘图标的新增、用户明确隐藏、Explorer 重启和代理退出。
- [ ] 测试安装、升级、卸载、代理清理、broker 权限、安装包签名和 WebView2 运行时缺失。
- [ ] 运行 lint、类型检查、Rust 检查、单元/集成/UI 测试和构建产物检查。

## 交付顺序

1. 先完成全局视觉风格、逐页 SVG 线框、逐页 ImageGen 高保真参考和统一 Figma 原型。
2. 再初始化工程、合同、快照和恢复框架，确保任何 provider 都不能绕过快照与手动恢复流程。
3. 再交付官方优先的 S04、S05、S07、S08、S09，并按 Figma 逐页接入 UI。
4. 最后接入 S01、S02、S03、S06 的兼容或实验性路径，并以虚拟机验证决定是否进入默认可见范围。
5. 只有通过 Figma 视觉对照、恢复、版本兼容和权限安全检查后，才进入首个可分发构建。

## 可分发前阻断条件

- 任一设置能应用但无法可靠恢复。
- provider 无法区分用户当前值和 Windows 默认目标。
- 组织策略覆盖时发生静默覆盖。
- 实验性路径没有版本检测、验证、失败结果和手动恢复入口。
- UI 允许任意系统命令、任意注册表路径或无确认的高风险操作。
