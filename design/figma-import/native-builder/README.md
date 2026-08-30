# Native Builder

这是本项目的免费 Figma Desktop 原生图层导入工具，用于把已确认的 MVP 页面写入 `01 · MVP Screens`。

- `00 · Foundations`：保留 14 张批准 PNG 参考图资源，作为锁定的视觉基准。
- `01 · MVP Screens`：生成可编辑的 P01–P05 原生页面；文字、卡片、控件、阴影和透明原型热区为独立图层，插画、玻璃牌和 P05 背景直接从批准 PNG 裁切为锁定 raster，不使用 AI 重绘。
- 当前生成器按钮覆盖 P01 概览、P02 系统设置、P03 恢复快照列表/详情/两个确认态、P04 应用进度/全部结果态，以及 P05 高风险设置确认态；另有对应的清理按钮和 Prototype 连线按钮。
- P03 列表每个快照使用一个整行透明热区进入详情；详情页点击“开始执行”后才显示一次恢复确认。P02 的“应用更改”进入 P05，P05 确认后进入 P04。P04 顶层页面用 `AFTER_TIMEOUT` 进入成功结果；针对当前 Figma Desktop 的序列化行为，生成器写入 1.5 秒，使面板实际保存为 1500ms。
- Prototype 连线按钮会先校验目标页面和热区，再写入 Figma `setReactionsAsync`；当前已接入 28 条反应，主流程已验证为“概览 → 系统设置 → 应用进度 → 自动进入成功结果”。失败行展开、设置行编辑和真实 Windows 重启动作保留为静态/待补充状态，不连接到不存在的页面。
- P04 操作记录统一使用 58px 行高；记录区独立拥有滚动轨道，顶部结果反馈固定，底部保留安全留白。P05 使用完整的 `1595 × 986` 批准 PNG 作为模态参考。

## 使用

1. Figma Desktop → `Main menu` → `Plugins` → `Development` → `Import plugin from manifest…`。
2. 选择本目录的 `manifest.json`。
3. 在 `Plugins` → `Development` 中运行 `Windows Quick Setup · Native Builder`。
4. 生成或清理页面；重复生成会先移除同名的本工具页面，不会影响其他页面。

插件声明为 `allowedDomains: ["none"]`，不访问网络，也不上传设计资产。
