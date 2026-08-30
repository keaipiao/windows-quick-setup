# Windows Quick Setup MVP UI/UX 设计计划

## 1. 设计阶段定位

UI/UX 设计是需求收敛后的独立阶段 0，先于任何 Tauri、Svelte、Rust 或系统设置实现。代码实施只有在页面视觉参考和 Figma 原型完成并确认后开始。

设计阶段的产物是：

- 全局视觉风格与设计 token 说明。
- 每个页面一份可评审的 SVG 线稿。
- 每个页面一份或多份 ImageGen 高保真参考图。
- 一份包含组件、变量、页面、状态和交互连线的 Figma 原型。
- 一份从 Figma token 到 Tailwind/shadcn-svelte token 的映射表。

## 1.1 首轮视觉方向候选

本轮以同一张“概览页”作为比较基准，生成了四个候选方向：

| 方向 | 视觉特征 | 适合位置 | 初步评价 |
| --- | --- | --- | --- |
| A Fluent Precision | 明亮 Mica、Windows 蓝、清晰卡片、标准系统层级 | 默认主题与主产品方向 | 最稳妥，最接近 Windows 系统工具 |
| B Editorial Monochrome | 骨白/黑色、细线、强排版、双栏信息结构 | 高级感、品牌识别和概览页 | 信息层级最好，但需要保留更多 Fluent 语义 |
| C Deep Graphite | 石墨黑、蓝青强调色、细边框、深色 Mica | 深色主题和高级用户场景 | 专业、沉浸，但需要严格控制科技感，避免变成游戏界面 |
| D Soft Material | 雾蓝/淡紫、柔和表面、较强亲和力和轻量插画感 | 全局主方向 | 已确定；需要把装饰控制在不影响系统工具效率的范围内 |

已确定全局方向：D Soft Material。保留其柔和色彩、轻量材质和亲和氛围；概览页或空状态可以使用克制的插画，设置页和恢复页不使用大面积装饰，以保持专业度和扫描效率。A、B、C 作为后续对照参考，不再作为全局主方向。

本轮图片仅用于全局视觉方向比较；选定方向后，仍需先制作单页 SVG 线框，再为该单页生成最终高保真参考。

## 1.2 当前设计进度

- 全局视觉方向：D Soft Material，已确定。
- P01 概览页 SVG 线框 v3：已生成，左侧仅保留一级菜单，使用“恢复快照”，状态栏只保留“未应用/已配置”，并为标题风险图标、左下装饰插画和单一应用按钮预留结构。
- P01 概览页 ImageGen 高保真 v1：已生成并保存到 design/references/overview-v1-soft-material.png，作为历史版本。
- P01 概览页 ImageGen 高保真 v3：已按 v3 线框重新生成并保存到 design/references/overview-v3-soft-material.png，作为历史版本。
- P01 概览页 SVG 线框 v4：经专业设计师子代理审查并修复，保留 v3 作为历史版本；品牌区、底部插画区、工具区和主卡片底线已重新平衡。
- P01 概览页 ImageGen 高保真 v4：已按专家修复后的 v4 线框重新生成并保存到 design/references/overview-v4-soft-material.png，作为历史版本。
- P01 概览页 SVG 线框 v5：根据评审移除侧栏顶部重复的“快速设置”品牌行；将插画扩展为贴底背景，并把“帮助与反馈/关于”叠加到插画下部，使用柔和遮罩保证可读性；v4 保留为历史版本。
- P01 概览页 ImageGen 高保真 v5：已按 v5 线框重新生成并保存到 design/references/overview-v5-soft-material.png，作为历史版本。
- P01 概览页 SVG 线框 v6：根据评审取消整条底部遮罩、分隔线和共同页脚容器；将“帮助与反馈/关于”改为插画场景中的两个错位 3D 半透明玻璃牌；v5 保留为历史版本。
- P01 概览页 ImageGen 高保真 v6：已按 v6 线框重新生成并保存到 design/references/overview-v6-soft-material.png，经用户确认作为 P01 最终视觉稿。
- P01 概览页 SVG 线框 v7：根据评审取消漂浮胶囊，恢复与上方一级菜单完全一致的透明导航行；插画仅作为连续背景，并用自然雾化渐变提升底部文字对比度；v6 保留为历史版本。
- P01 概览页 ImageGen 高保真 v7：已生成并保存到 design/references/overview-v7-soft-material.png，作为未采用的对比迭代，不作为实现依据。
- P01 当前状态：v6 高保真参考已最终确认；v7 保留为历史迭代；后续页面继续沿用 v6 的 Soft Material 材质和插画融合方式，不提前建立 Figma 原型。
- P02 系统设置页 SVG 线框 v1：已生成并保存到 design/wireframes/settings-v1.svg，同时渲染到 design/wireframes/settings-v1-render.png；作为历史版本保留。
- P02 系统设置页 SVG 线框 v2：参考 Microsoft SettingsCard/ComboBox、PowerToys、O&O ShutUp10++ 和 WinUtil 重新设计；删除“当前：”文本与重复“目标”标签，但仍保留逐行应用状态；作为历史版本保留。
- P02 系统设置页 SVG 线框 v3：取消逐行“未应用/已配置”，改用页面级草稿提交模式；控件显示 provider 实时读取的当前值，修改后仅启用顶部“应用更改”和“撤销修改”；文件为 design/wireframes/settings-v3.svg，渲染为 design/wireframes/settings-v3-render.png。
- P02 系统设置页 SVG 线框 v4：进一步落实“一控件一设置”；将开始按钮位置、搜索、任务视图、小组件、Alt+Tab、自动更新、暂停更新、暂停截止日期、电源模式、屏幕关闭、睡眠、休眠分别拆开；文件为 design/wireframes/settings-v4.svg，渲染为 design/wireframes/settings-v4-render.png。
- P02 系统设置页 SVG 线框 v5：改为完整单列纵向流，移除左右并排卡片；托盘图标合并为一个“显示全部托盘图标（含以后新软件）”用户选项，底层多字段由同一用户意图统一应用；文件为 design/wireframes/settings-v5.svg，渲染为 design/wireframes/settings-v5-render.png。
- P02 系统设置页 SVG 线框 v6：每个用户可见设置项使用独立的纵向卡片；Windows Update 与 UAC 分离，Windows Update 使用互斥模式 + 条件日期，电源/睡眠/休眠和任务栏秒钟按独立设置项呈现；文件为 design/wireframes/settings-v6.svg，渲染为 design/wireframes/settings-v6-render.png。
- P02 系统设置页 SVG 线框 v7：二元显示类控件明确为左侧“隐藏/保持分布”、右侧“显示/全部显示”；Windows Update 三个互斥模式移动到卡片右侧；UAC 保持独立卡片；文件为 design/wireframes/settings-v7.svg，渲染为 design/wireframes/settings-v7-render.png。
- P02 系统设置页 SVG 线框 v8：根据评审将 Windows Update 精简为“正常更新 / 停止更新”二态控件；停止目标固定为 2099-12-31，不显示日期选择器；更新卡片压缩为单行高度，UAC 仍为独立卡片；文件为 design/wireframes/settings-v8.svg，渲染为 design/wireframes/settings-v8-render.png。
- P02 系统设置页 ImageGen 高保真 v8：已基于 v8 线框生成 Soft Material 浅色参考图，并将无草稿状态的“应用更改”修正为禁用态；文件为 design/references/settings-v8-soft-material.png。该图只作为视觉参考，文字与布局以 SVG/Figma 为准。
- P02 系统设置页 SVG 线框 v9：根据评审将可见说明改为面向用户的行为描述，移除“独立设置项”“章节归类”“当前读取值”等开发者语言；侧栏底部严格复用 P01 v6 的插画场景、圆角和错位 3D 玻璃牌；文件为 design/wireframes/settings-v9.svg，渲染为 design/wireframes/settings-v9-render.png。
- P02 系统设置页 ImageGen 高保真 v9：以 P01 v6 作为共享侧栏视觉参考，修正帮助与反馈/关于的错位漂浮关系，并同步替换主窗口中的用户可见文案；文件为 design/references/settings-v9-soft-material.png。该图只作为视觉参考，文字与布局以 SVG/Figma 为准。
- P02 系统设置页 SVG 线框 v10：根据评审将设置项前导图标改为语义图标（菜单、托盘、Windows、搜索、窗口、标签页、更新、盾牌锁）；顶部只保留一行副标题，移除分组副标题，并将右侧选择控件改为紧凑宽度；文件为 design/wireframes/settings-v10.svg，渲染为 design/wireframes/settings-v10-render.png。
- P02 系统设置页 ImageGen 高保真 v10：同步语义图标、单行副标题、无分组副标题和紧凑控件宽度；文件为 design/references/settings-v10-soft-material.png。该图只作为视觉参考，文字与布局以 SVG/Figma 为准。
- P02 系统设置页 SVG 线框 v11：根据评审恢复主内容右侧滚动轨道；使顶部操作区与标题/副标题保持同高；将“应用更改”设为主按钮；统一托盘图标的 24px 视觉盒；并增加设置分组之间的垂直留白；文件为 design/wireframes/settings-v11.svg，渲染为 design/wireframes/settings-v11-render.png。
- P02 系统设置页 ImageGen 高保真 v11：同步滚动轨道、顶部按钮高度与主按钮高亮、统一图标盒、紧凑控件和分组间距；文件为 design/references/settings-v11-soft-material.png。该图只作为视觉参考，文字与布局以 SVG/Figma 为准。
- P02 系统设置页 SVG 线框 v12：根据评审将下拉与单选组统一为相同总宽度，单选分格严格等宽；所有行使用固定图标槽位和统一文字起始坐标；滚动轨道只属于设置列表，排除顶部标题和操作按钮；文件为 design/wireframes/settings-v12.svg，渲染为 design/wireframes/settings-v12-render.png。
- P02 系统设置页 ImageGen 高保真 v12：同步统一控件外框、托盘行文字对齐和设置列表滚动范围；文件为 design/references/settings-v12-soft-material.png。该图只作为视觉参考，文字与布局以 SVG/Figma 为准。
- P02 系统设置页 SVG 线框 v13：修正高保真评审中遗漏的“桌面与任务栏”标题，并扩大“更新与权限”分组前的留白；继续保持所有控件同宽、滚动列表与固定头部边界清晰；文件为 design/wireframes/settings-v13.svg，渲染为 design/wireframes/settings-v13-render.png。
- P02 系统设置页 ImageGen 高保真 v13：补回两个分组标题，增加更新分组前的可见间距，并保持统一控件外框和固定头部；文件为 design/references/settings-v13-soft-material.png。该图只作为视觉参考，文字与布局以 SVG/Figma 为准。
- P02 系统设置页 SVG 线框 v14/v15：确认包括“精简菜单”在内的首个下拉框与全部下拉、单选控件使用相同的 180px 固定外框和右边界；文件为 design/wireframes/settings-v15.svg，渲染为 design/wireframes/settings-v15-render.png。
- P02 系统设置页 ImageGen 高保真 v15：修正“精简菜单”下拉框被生成图自动缩短的问题，首个控件与其它控件外框严格对齐；文件为 design/references/settings-v15-soft-material.png。该图只作为视觉参考，文字与布局以 SVG/Figma 为准。
- P02 当前状态：v15 SVG 线框与 ImageGen 高保真参考已完成，等待后续页面完成后统一建立 Figma 原型。
- P03 恢复快照页 SVG 线框 v1：沿用 P01 v6 的侧栏与 P02 v15 的固定头部/滚动边界；将“恢复 Windows 默认”和“恢复此快照”作为两个独立操作，使用上方默认恢复卡片与下方时间线式快照列表；文件为 design/wireframes/recovery-v1.svg，渲染为 design/wireframes/recovery-v1-render.png；作为历史版本保留。
- P03 恢复快照页 ImageGen 高保真 v1：按 v1 线框生成 Soft Material 浅色参考图；文件为 design/references/recovery-v1-soft-material.png，作为历史版本保留。
- P03 恢复快照页 SVG 线框 v2：根据评审明确“一份快照对应一次应用或恢复操作，可包含多个设置”，将列表文案统一为“应用更改前”，移除恢复页无必要的“重新读取”按钮；本轮进一步限定普通列表只显示成功应用前保存的恢复点，移除“恢复 Windows 默认前”等恢复操作记录；文件为 design/wireframes/recovery-v2.svg，渲染为 design/wireframes/recovery-v2-render.png。
- P03 恢复快照页 ImageGen 高保真 v2：此前同步 v2 线框的快照语义、文案和无顶部操作按钮布局；文件为 design/references/recovery-v2-soft-material.png。该图只作为历史视觉参考，因生命周期修订后的普通列表语义仍不完整，已由 v3 替代。
- P03 恢复快照页 ImageGen 高保真 v3：基于已完成生命周期修订的 v2 SVG 线框重新生成；明确“可恢复快照”只展示成功应用前保存的恢复点，独立保留“恢复 Windows 默认”入口，快照行统一使用“应用更改前”，不显示恢复操作或恢复保护点记录，也不放置顶部重新读取按钮。文件为 design/references/recovery-v3-soft-material.png；因后续评审中发现默认恢复图标、列表标题副标题和左下角侧栏场景未完全统一，作为历史视觉参考保留。
- P03 恢复快照页 SVG 线框 v2 修订：移除“可恢复快照”右侧副标题；将“恢复 Windows 默认”图标改为单一明确的环形恢复箭头，避免 Windows 图标与箭头叠加造成误读；继续复用 P01 v6 的左下角场景结构。文件为 design/wireframes/recovery-v2.svg，渲染为 design/wireframes/recovery-v2-render.png。
- P03 恢复快照页 ImageGen 高保真 v4：以 v2 修订线框为布局依据，以 P01 v6 高保真页面为左下角侧栏/插画的视觉依据；移除“可恢复快照”副标题，使用单一环形恢复箭头，并将帮助与反馈、关于重新设计为嵌入插画的立体半透明玻璃牌，与已确认页面保持一致。文件为 design/references/recovery-v4-soft-material.png，待用户视觉评审。
- P03 恢复快照页 ImageGen 高保真 v5：根据对 P01 v6、P02 v15 的逐项对照，重新锁定左侧分隔线、插画裁切、Windows 玻璃面板位置，以及两个入口的不同尺寸、错位、透视、厚度和接触阴影；右侧恢复内容保持不变。文件为 design/references/recovery-v5-soft-material.png，已通过用户视觉评审。
- P03 当前状态：v2 SVG 线框与 v5 ImageGen 高保真已完成并锁定；普通列表只保留成功应用恢复点，恢复前保护点不进入列表，待处理的失败应用通过概览/应用结果流程提示。P03 主页面视觉设计完成，后续统一进入 Figma 原型阶段。
- P03 恢复快照确认状态 SVG 线框 v1：点击某条成功快照的“恢复此快照”后，在当前恢复页上显示不可操作的遮罩确认层；展示选中的时间点、设置数量、恢复前会保存当前状态并支持撤销的说明，以及“取消 / 确认恢复”两个动作。该层不创建新的用户可见快照，文件为 design/wireframes/recovery-confirm-v1.svg，渲染为 design/wireframes/recovery-confirm-v1-render.png，待用户确认线框后进入 ImageGen。
- P03 恢复快照确认状态 ImageGen 高保真 v1：基于已通过的确认层线稿、P03 v5 恢复页和 P01 v6 共享侧栏生成；保持恢复页上下文、单一恢复箭头、选中快照摘要、标题分割线、遮罩和“取消 / 确认恢复”操作。文件为 design/references/recovery-confirm-v1-soft-material.png，待用户视觉评审。
- P03 恢复 Windows 默认确认状态 SVG 线框 v1：复用恢复快照确认层的结构与遮罩，仅将内容改为“恢复 Windows 默认”独立路径；明确会覆盖当前已配置的相关设置、恢复到当前 Windows 版本默认行为、执行前保存当前状态并支持撤销。文件为 design/wireframes/recovery-default-confirm-v1.svg，渲染为 design/wireframes/recovery-default-confirm-v1-render.png，待用户确认线框后进入 ImageGen。
- P03 恢复 Windows 默认确认状态 ImageGen 高保真 v1：基于已通过的默认恢复线稿、P03 v5 恢复页和 P01 v6 共享侧栏生成；复用上一确认层的弹窗骨架，替换为默认行为说明、覆盖提醒、恢复前保护说明和“取消 / 确认恢复默认”操作。文件为 design/references/recovery-default-confirm-v1-soft-material.png，待用户视觉评审。
- P03 快照详情状态 SVG 线框 v1：从概览页“查看快照详情”或恢复列表进入，使用独立详情视图展示某次成功应用前快照的时间、设置数量和实际保存值；详情标题行左侧使用返回图标，顶部只保留一个“开始执行”动作，列表按设置逐行展示。文件为 design/wireframes/recovery-detail-v1.svg，渲染为 design/wireframes/recovery-detail-v1-render.png，已通过用户线框确认。
- P03 快照详情状态 ImageGen 高保真 v1：基于早期详情线稿和 P03 v5 共享侧栏生成；曾使用标题上方的文字返回入口，文件为 design/references/recovery-detail-v1-soft-material.png；因返回入口后续改为标题行左侧的圆形返回图标，当前图作为历史视觉参考保留。
- P03 快照详情状态 SVG 线框 v1 修订：根据评审将返回动作从标题上方胶囊按钮进一步收敛为标题行左侧的 32px 圆形幽灵返回图标；标题恢复为独立的大字号“快照详情”，通过无障碍名称“返回恢复快照”表达目标，移除额外返回文字行。文件为 design/wireframes/recovery-detail-v1.svg，渲染为 design/wireframes/recovery-detail-v1-render.png，已通过用户确认。
- P03 快照详情状态 ImageGen 高保真 v2：基于已确认的标题行圆形返回图标线稿、P03 v5 共享侧栏和 P01 v6 视觉基准生成；保留单一“开始执行”主操作、应用前状态列表和统一的值面板。文件为 design/references/recovery-detail-v2-soft-material.png；因逐行“保存值”文案已确认移除，该图作为历史视觉参考保留。
- P03 快照详情状态 SVG 线框 v1 文案修订：删除每行重复的“保存值”标签，使用“应用前状态”章节标题统一表达快照语义；保留右侧统一值面板、9 条设置和单一“开始执行”入口。文件仍为 design/wireframes/recovery-detail-v1.svg，渲染为 design/wireframes/recovery-detail-v1-render.png，待用户确认线框后重新生成高保真。
- P03 快照详情状态 ImageGen 高保真 v3：根据已确认的文案修订，移除所有逐行“保存值”标签，仅保留“应用前状态”章节标题和统一右侧值面板；保持标题行圆形返回图标、单一“开始执行”动作、9 条设置及 P01 v6/P03 v5 共享侧栏场景不变。文件为 design/references/recovery-detail-v3-soft-material.png，待用户视觉评审。
- P03 快照详情执行路径：点击“开始执行”后进入统一 P04 应用进度/结果页面，复用同一页面与状态组件，不新增独立的“恢复快照执行页”；执行页顶部仅补充来源上下文“正在恢复快照 · 时间 · 设置数量”，其余等待、应用、验证和结果状态与概览页/系统设置页一致。
- P04 应用进度页 SVG 线框 v1：以“正在应用更改”为主状态，暂时保留“系统设置”导航上下文；用整体进度、应用明细和“快照已保存”说明表达过程安全感；文件为 design/wireframes/apply-v1.svg，渲染为 design/wireframes/apply-v1-render.png，作为历史版本保留。
- P04 应用进度页 ImageGen 高保真 v1：按 v1 线框生成 Soft Material 浅色参考图；文件为 design/references/apply-v1-soft-material.png，作为历史版本保留。
- P04 应用进度页 SVG 线框 v2：根据评审明确这是概览页与系统设置页共用的过渡流程；取消入口菜单高亮，将“快照已保存”移动到“操作记录”首行，移除标题后的说明，并补齐“等待处理 / 正在应用 / 正在验证 / 已完成”四种状态；文件为 design/wireframes/apply-v2.svg，渲染为 design/wireframes/apply-v2-render.png，作为历史版本保留。
- P04 应用进度页 ImageGen 高保真 v2：同步 v2 线框的中性导航、紧凑进度卡片、操作记录首行安全提示、四种状态和 P01 v6 左下角菜单位置；文件为 design/references/apply-v2-soft-material.png，作为历史版本保留。
- P04 应用进度页 SVG 线框 v3：根据评审将快照提示改为与所有设置记录完全相同的普通记录行，共享图标槽位、文字起点、右侧校验图标和固定宽度状态块；左下角改为复用 P01 v6 的完整插画场景，而不是只复用按钮坐标；文件为 design/wireframes/apply-v3.svg，渲染为 design/wireframes/apply-v3-render.png。
- P04 应用进度页 ImageGen 高保真 v3：按 v3 线框生成并复用 P01 v6 完整左下角 Soft Material 场景，统一快照行与设置行的视觉模板；文件为 design/references/apply-v3-soft-material.png，作为历史版本保留。
- P04 应用进度页 ImageGen 高保真 v4：根据评审将左下角两个入口从通用胶囊按钮修订为半透明场景玻璃牌，文件为 design/references/apply-v4-soft-material.png，作为历史版本保留。
- P04 应用进度页 ImageGen 高保真 v5：严格参考用户提供的 P02 页面，进一步强化两个入口的 3D 玻璃牌属性：牌面透光、边缘高光、内层折射、厚度和接触阴影；主界面其它区域保持不变；文件为 design/references/apply-v5-soft-material.png。该图只作为视觉参考，文字、图标、间距和交互细节以 SVG/Figma 为准。
- P04 应用进度页 ImageGen 高保真 v6：根据进一步评审，将两个入口从“透明平面”修订为明确立起的 3D 玻璃牌体，增加可见前表面、侧向实体厚度、圆角倒角、边缘高光和投射到波纹上的接触阴影；位置、文字和主界面其它区域保持不变；文件为 design/references/apply-v6-soft-material.png。该图只作为视觉参考，文字、图标、间距和交互细节以 SVG/Figma 为准。
- P04 参考图像素复刻 v8：用户要求与提供的 P02 参考图 1:1 一致后，停止使用生成模型近似两个入口，直接复用参考图左下角场景及两个玻璃牌的原始像素；仅对 P04 侧栏右侧的背景延展和上边缘做无痕衔接；文件为 design/references/apply-v8-soft-material.png。两个牌体的前表面、侧向厚度、倒角、阴影、文字和图标均以参考图为准。
- P04 应用完成页 SVG 线框 v1：曾尝试把托盘图标完成结果以内嵌结果条加入 P04“当前进度”卡片；经复核，P04 已有“正在验证 → 已完成”状态，新增结果条属于重复信息并改变既有布局，已废弃。文件 design/wireframes/apply-result-v1.svg 与 design/wireframes/apply-result-v1-render.png 保留为历史稿。
- P04 部分成功状态 SVG 线框 v1：保持 v3/v8 的既有页面结构，仅将顶部进度替换为“部分设置已应用”、7/9 完成、2 项需处理，并在操作记录中使用“已完成/需处理”状态；不增加托盘专属弹窗或提示。文件为 design/wireframes/apply-partial-v1.svg，渲染为 design/wireframes/apply-partial-v1-render.png；因“需处理”语义不明确且仍保留进度表达，已由 v2 替代并保留为历史稿。
- P04 统一应用结果页的部分成功变体 SVG 线框 v2（生命周期修订）：根据评审将“当前进度”替换为“结果反馈”，移除进度条和 x/x 完成数量；结果卡片说明未完成项与已完成项的实际状态，明确不自动回滚，并直接提供“恢复应用前状态”和“返回设置”；操作记录首行使用“应用前状态已保存 · 可在本页恢复”，不增加托盘专属弹窗或提示。该变体与“应用失败”共享同一 P04 页面模板，不作为独立页面。文件为 design/wireframes/apply-partial-v2.svg，渲染为 design/wireframes/apply-partial-v2-render.png，已完成线稿修正并进入 ImageGen。
- P04 统一应用结果页的部分成功变体 ImageGen 高保真 v1：基于已修正的部分成功线稿与已通过的 P04 v8 视觉参考生成；保留结果反馈卡片、直接恢复入口、操作记录的统一行模板、绿色完成状态、失败行橙色警告及左下角 3D 玻璃牌；它是唯一正式的“部分设置已应用”视觉参考。文件为 design/references/apply-partial-v1-soft-material.png，已通过用户视觉评审。
- P04 统一应用结果页的全部成功变体 SVG 线框 v1：沿用部分成功结果页的结构，将顶部“当前进度”替换为“结果反馈”，移除进度条和完成数量；展示成功对号、9 个设置完成、应用前状态已保存和“返回设置”动作，操作记录中所有设置统一为“已完成”。文件为 design/wireframes/apply-success-v1.svg，渲染为 design/wireframes/apply-success-v1-render.png，待用户确认线框后进入 ImageGen。
- P04 统一应用结果页的全部成功变体 ImageGen 高保真 v1：基于已确认的全部成功线稿、已通过的 P04 结果页视觉和 P01 v6 共享侧栏生成；保留单一绿色成功反馈、应用前状态已保存说明、返回设置动作及统一的已完成操作记录，不显示进度条、恢复按钮或失败状态。文件为 design/references/apply-success-v1-soft-material.png，待用户视觉评审。
- P04 统一应用结果页的应用失败变体 SVG 线框 v2：沿用统一结果页结构，明确“9 个设置均未能完成”与“应用失败”；失败项目统一显示“应用失败”状态，警告图标位于状态块左侧、展开右箭头位于状态块右侧，二者均保持在状态块外作为逐行详情入口；结果卡片仅保留“返回设置”，不自动回滚。文件为 design/wireframes/apply-failure-v2.svg，渲染为 design/wireframes/apply-failure-v2-render.png，待用户确认线框后进入 ImageGen。
- P04 统一应用结果页的应用失败变体 ImageGen 高保真 v2：基于已确认的失败线稿、已通过的 P04 结果页与 P01 v6 共享侧栏生成；保留橙色失败反馈、失败行外置警告图标、状态块外置展开箭头、统一操作记录和单一“返回设置”动作，不自动回滚。文件为 design/references/apply-failure-v2-soft-material.png，待用户视觉评审。
- P04 统一应用结果页的验证失败变体 SVG 线框 v1：区分“应用失败”与“验证失败”，表达 7 个设置已完成、2 个设置无法确认最终状态；结果卡片提供“恢复应用前状态”和“返回设置”，失败项目保留逐行错误详情展开入口，继续采用手动恢复、不自动回滚。文件为 design/wireframes/apply-verify-failure-v1.svg，渲染为 design/wireframes/apply-verify-failure-v1-render.png，待用户确认线框后进入 ImageGen。
- P04 统一应用结果页的验证失败变体 ImageGen 高保真 v1：基于已确认的验证失败线稿、已通过的 P04 结果页和 P01 v6 共享侧栏生成；区分 7 个已完成项目与 2 个验证失败项目，保留外置警告图标、外置展开箭头、直接恢复应用前状态和返回设置动作。文件为 design/references/apply-verify-failure-v1-soft-material.png，待用户视觉评审。
- P04 统一应用结果页的需要重启 Windows 变体 SVG 线框 v2：沿用全部成功结果模板，但将结果反馈改为信息语义，说明设置已完成、部分更改需要重启 Windows 后生效；注销与重启统一按重启 Windows 处理，不提供单独注销按钮，也不显示“需要注销或重启”；操作记录保持全部“已完成”，结果卡片提供“稍后处理”和“立即重启”。文件为 design/wireframes/apply-restart-v2.svg，待用户确认线框后进入 ImageGen。
- P04 统一应用结果页的需要重启 Windows 变体 ImageGen 高保真 v1：基于已通过的 apply-restart-v2 线稿与 P04 已确认的 Soft Material 视觉，保留左下角 3D 玻璃插画、结果反馈信息图标、操作记录全部“已完成”以及“稍后处理 / 立即重启”两个动作；文件为 design/references/apply-restart-v2-soft-material.png，已通过用户视觉评审。
- 原 apply-restart-v1.svg 仅保留为旧语义的历史线稿，不进入后续高保真和 Figma。
- P04 验证失败并自动回滚状态 SVG 线框 v1：历史废弃稿。该稿曾展示“已自动恢复”和“已回滚”，与已确认的手动恢复策略冲突；文件 design/wireframes/apply-rollback-v1.svg 与 design/wireframes/apply-rollback-v1-render.png 仅保留用于追溯，不进入正式设计。
- P04 “应用未完全成功”结果态 SVG 线框 v1：历史重复稿。其实际内容同样表示“部分设置成功、部分设置失败”，与统一结果页的部分成功变体重复；文件 design/wireframes/apply-failure-v1.svg 与 design/wireframes/apply-failure-v1-render.png 仅保留用于追溯，不进入正式 Figma 页面。
- P04 “应用未完全成功”结果态 ImageGen 高保真 v1：历史重复稿。该图保留用于追溯旧版视觉和恢复确认层的底图来源，不作为独立结果页面；正式视觉参考使用 design/references/apply-partial-v1-soft-material.png。
- P04 恢复应用前状态确认 SVG 线框 v1：原稿在应用失败结果态上以内嵌模态层确认恢复本次应用前快照，并使用了与当前方案不同的恢复保护描述；该语义已在本轮生命周期决策中修订。
- P04 恢复应用前状态确认 SVG 线框 v1（生命周期修订）：确认框明确“直接使用本次应用开始前保存的状态”，不创建新快照；说明全部受影响设置会恢复到应用前状态，恢复失败时保留原快照并可重试；操作仍留在 P04 流程内，不创建新页面；底层统一应用结果标题为“部分设置已应用”。文件为 design/wireframes/apply-restore-confirm-v1.svg，渲染为 design/wireframes/apply-restore-confirm-v1-render.png，已通过用户评审。
- P04 恢复应用前状态确认 ImageGen 高保真 v1：基于统一 P04 应用结果模板的历史高保真底图生成；保留原页面、左下角 3D 玻璃牌和底层操作记录，仅增加半透明遮罩、居中 Mica/Acrylic 确认层、分割线、状态说明及“取消/确认恢复”操作；底层快照文案同步为“应用前状态已保存 · 可在本页恢复”。文件为 design/references/apply-restore-confirm-v1-soft-material.png；因保存成功状态误用了信息图标，已由 v2 替代并保留为历史稿。
- P04 恢复应用前状态确认 ImageGen 高保真 v2：仅修正“应用前状态已保存”左侧图标为绿色圆形对号，并将信息面板同步为轻微成功色；保留弹窗、遮罩、失败行警告图标、页面结构和左下角 3D 玻璃牌不变；因底图仍使用旧标题“应用未完全成功”，已由 v3 替代并保留为历史稿。
- P04 恢复应用前状态确认 ImageGen 高保真 v3：仅将弹窗底图的大标题统一为正式的“部分设置已应用”，保留绿色保存成功图标、弹窗内容、失败行警告、页面结构和左下角 3D 玻璃牌不变。文件为 design/references/apply-restore-confirm-v3-soft-material.png，已通过用户视觉评审。
- P04 当前状态：v8“正在应用”主状态已完成并经用户确认通过；v3 SVG 作为过程结构线框，v8 像素复刻稿作为正式高保真视觉参考；托盘图标成功结果沿用现有操作记录行，不新增提示或布局。现在采用一个统一的应用结果模板：部分成功使用 apply-partial-v2/v1，零项成功才使用“应用失败”文案变体；原“应用未完全成功”资产仅保留为历史重复稿。恢复确认层线稿与高保真 v3 已通过评审；部分成功高保真已通过评审；自动回滚稿已废弃。
- P05 高风险确认对话框 SVG 线框 v1：基于已确认的 P02 系统设置页，在页面内容上增加不可交互的模态遮罩和居中确认框；确认框展示本次高风险目标、用户可理解的影响、应用前自动保存快照和“取消/确认应用”两个动作；文件为 design/wireframes/risk-dialog-v1.svg，渲染为 design/wireframes/risk-dialog-v1-render.png，已通过用户评审。
- P05 高风险确认对话框高保真参考 v1：采用已确认的 Settings v15 作为底图，仅增加客户端遮罩和居中 Fluent/Mica 风格确认框；保留左下角 3D 插画菜单和页面所有原有元素，文案与线框一致；文件为 design/references/risk-dialog-v1-soft-material.png，待用户评审后再进入 Figma 原型。
- P05 高风险确认对话框 SVG 线框 v2：根据评审删除底部“取消不会修改任何设置”，仅保留标题中的一次“高风险”，将橙色提示标题改为“可能的影响”；文件为 design/wireframes/risk-dialog-v2.svg，渲染为 design/wireframes/risk-dialog-v2-render.png。
- P05 高风险确认对话框高保真参考 v2：在 v1 基础上强化 Mica/Acrylic 材质、环境阴影、内层高光、分组容器层次与按钮深度，并同步 v2 文案；文件为 design/references/risk-dialog-v2-soft-material.png，待用户评审。
- P05 高风险确认对话框 SVG 线框 v3：根据评审移除顶部副标题，并将“本次修改”及后续内容上移、同步收紧弹窗高度；文件为 design/wireframes/risk-dialog-v3.svg，渲染为 design/wireframes/risk-dialog-v3-render.png。
- P05 高风险确认对话框高保真参考 v3：同步 v3 的紧凑结构，保留 v2 的 Mica/Acrylic 材质、环境阴影、内层高光、分组层次与按钮深度；文件为 design/references/risk-dialog-v3-soft-material.png，待用户评审。
- P05 高风险确认对话框 SVG 线框 v4：标题区改用深蓝盾牌警示图标，橙色“可能的影响”改用信息圆圈图标，并在标题区与主体之间增加低对比度分割线；文件为 design/wireframes/risk-dialog-v4.svg，渲染为 design/wireframes/risk-dialog-v4-render.png。
- P05 高风险确认对话框高保真参考 v4：同步 v4 图标层级与标题分割线，保留紧凑结构及 Mica/Acrylic 材质；文件为 design/references/risk-dialog-v4-soft-material.png，作为本轮定向修复前的历史稿保留。
- P05 高风险确认对话框高保真参考 v5：以 v4 高保真稿作为材质与页面底图，定向修复左下角侧栏为已确认的两个 3D 内嵌玻璃菜单，并保留深蓝盾牌标题图标、橙色信息圆圈和标题分割线；文件为 design/references/risk-dialog-v5-soft-material.png，已通过用户视觉评审。
- P06 托盘自动显示状态 SVG 线框 v1：基于已确认的 P02 系统设置页，在“托盘图标 → 全部显示”下打开非阻塞状态浮层；不新增一级导航或第二个托盘设置项。默认状态展示“自动显示已启用”，并说明 Windows 因任务栏空间不足仍可能把部分图标放入“^”溢出区域；文件为 design/wireframes/tray-agent-v1.svg，渲染为 design/wireframes/tray-agent-v1-render.png；因状态时机和承诺边界不准确，已由 v2 替代并保留为历史稿。
- P06 托盘设置结果提示 SVG 线框 v2：曾尝试把应用后的结果做成 P02 上的独立浮层，随后又尝试在 P04 增加结果条；两种方案均因成功状态与现有“已完成”重复而废弃。文件 design/wireframes/tray-result-v2.svg、design/wireframes/tray-result-v2-render.png、design/wireframes/apply-result-v1.svg 和 design/wireframes/apply-result-v1-render.png 均保留为历史稿；正式 MVP 不设置独立 P06 用户界面，强制突破溢出区域另列实验性高风险能力。

## 2. 页面和状态范围

页面按单页顺序设计；每完成一个页面及其关键状态，再进入下一个页面。

| 顺序 | 页面/界面 | 必须覆盖的状态 |
| --- | --- | --- |
| P00 | 全局应用壳与导航 | 浅色、深色、窄窗口、当前导航、键盘焦点 |
| P01 | 概览页 | 首次读取、全部正常、部分生效、需要重启、存在待处理恢复 |
| P02 | 设置页 | 实时读取值、草稿编辑、官方/实验性、高风险、被组织策略锁定、读取失败 |
| P03 | 恢复页 | 快照列表、快照详情、恢复快照确认、恢复 Windows 默认确认、恢复成功/失败 |
| P04 | 应用进度与结果 | 执行中与统一结果模板（全部成功、部分设置已应用、应用失败、验证失败、需要重启 Windows）；概览页、系统设置页和 P03 快照详情的执行入口均复用此页面；失败后由用户手动恢复应用前状态 |
| P05 | 高风险确认对话框 | Windows Update/UAC/休眠等风险说明、明确确认、取消 |
| P06 | 托盘图标后台处理（无独立 UI） | 由 P04 现有状态表达；仅异常时进入 P04 结果态 |

P06 不再单独设计用户界面；P04 继续覆盖等待处理、正在应用、正在验证、已完成，以及部分成功、验证失败和需要重启 Windows 等结果态，不能只设计“成功路径”。用户主动在 P03 恢复快照后的执行过程与结果同样复用 P04，不自动回滚；失败时只提供用户主动恢复应用前状态的入口。

## 3. 每页固定工作流

### 3.1 SVG 线框

- 先建立页面画布、网格、容器、导航和内容区。
- 使用灰阶和占位文本，重点确认信息优先级、操作顺序、空状态和错误状态。
- 每页确认桌面宽度、最小窗口宽度、滚动边界、键盘焦点顺序和长文本换行。
- 线框通过后冻结页面结构，再进入高保真视觉阶段。

### 3.2 ImageGen 高保真参考

- 一次只生成一个页面，不把多个页面压缩到一张画板。
- 提示词固定页面用途、窗口比例、视觉 token、内容层级、状态和不应出现的元素，确保多页风格连续。
- 生成图只用于检查构图、材料、层级、密度和情绪；文字、图标、间距和交互细节以 SVG/Figma 为准。
- 每页保留最终参考图和版本备注，避免后续页面改变全局风格时无法追溯。

### 3.3 Figma 原型

- 所有页面高保真参考确认后，再统一建立 Figma 文件。
- 先建 Variables、颜色/字体/间距/圆角/阴影 token，再建按钮、开关、状态标签、设置卡片、对话框、Toast 和进度组件。
- 每个页面建立正常、加载、空、错误、部分成功和高风险状态。
- 原型至少连通：概览 → 设置、设置 → 应用确认、应用 → 结果、概览/设置 → 恢复、恢复快照与恢复 Windows 默认两个分支。
- Figma 的组件和变量名称要能直接映射到 Tailwind token 与 Svelte 组件名称。

## 4. 视觉原则

- 方向：Windows Fluent 的系统感、精致的留白和轻量材料，不做泛 SaaS 仪表盘。
- 字体：优先 Segoe UI Variable；数字、状态和长文案保持清晰的层级对比。
- 色彩：以系统强调色和语义色为主；成功、警告、危险、实验性、锁定必须同时有文字/图标语义，不能只依赖颜色。
- 材料：Mica-like 背景可用于主窗口，Acrylic 只用于短暂浮层；核心内容保持实色对比。
- 动效：页面切换、状态更新和应用进度使用短、可打断的动效；支持 reduced motion。
- 密度：设置工具优先保证扫描效率；每张卡片只保留状态、目标、风险和主操作，详细解释通过次级信息展开。

## 5. 设计验收门槛

- 页面结构在 SVG 线框阶段确认后，不因 ImageGen 的装饰性结果随意改变信息架构。
- 高保真图与全局 token 一致，页面之间的导航、卡片、状态标签和按钮不能各自形成一套视觉。
- Figma 原型覆盖成功、失败、部分成功、被策略锁定和需要重启等真实系统状态。
- 在 100%、125%、150% 缩放和窄窗口下，主要操作、风险提示和恢复入口仍可见。
- 代码实施以 Figma 为视觉源，但系统可访问性、平台行为和真实文本长度优先于生成图中不可靠的装饰细节。

## 6. 后续实施映射

| 设计产物 | 代码落点 |
| --- | --- |
| Figma Variables | Tailwind CSS 4 theme/token |
| Figma component | shadcn-svelte/Bits UI 封装组件 |
| 页面与原型连接 | Svelte route/view 状态 |
| Figma 状态 variant | Rust/TypeScript SettingState 枚举 |
| 高风险确认流程 | Dialog + provider ChangePlan |
| 应用进度与回滚结果 | Progress/Toast + ApplyResult |
| 恢复快照页面 | Snapshot store + Recovery provider |

## 7. Figma 原型执行状态

- Figma 文件：`Windows Quick Setup · MVP 原型`，file key `F5DINyIYzlXEbGfMbuz8oW`。
- Phase 0 已完成：代码库为设计规划项目，无现成运行时代码、Token 或 Code Connect；已确认使用本地 Soft Material 组件体系。
- Phase 1 已完成并校验：7 个变量集合、132 个变量、29 个语义色别名、10 个文字样式、4 个阴影样式。
- 当前 Phase 2 暂停：Starter 计划限制页面数量为 3，且已触发 Figma MCP Starter 调用额度；恢复后采用 `00 · Foundations`、`01 · MVP Screens`、`99 · References` 三页结构，P01–P05 作为独立画板放在 `01 · MVP Screens` 内。
