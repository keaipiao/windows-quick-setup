# Windows Quick Setup · 免费 Figma 导入路线

本目录用于在 Figma Starter 计划下，通过本地 `image-to-slice` 插件导入已经确认的高保真参考图。它不依赖 Codex 的 Figma MCP 调用额度。

## 当前状态

- 工具副本：`.tools/image-to-slice`
- 上游版本：`v1.1.2`
- 固定提交：`402c20542f73e41f2393b6dfe3a5096c8c1a9521`
- Node：`v24.19.0`
- 构建：通过
- 测试：上游测试 588 项通过、12 项失败；失败集中在上游既有测试契约、Windows 路径差异和未安装 Playwright Chromium，不修改上游代码。
- 原生构建器：`design/figma-import/native-builder/`
- 已生成并复核：P01 概览、P02 系统设置、P03 恢复快照列表/详情/两个确认态、P04 应用进度/全部结果态，以及 P05 高风险设置确认态。P02、P03 的原型热区已按最新交互重新生成；具体图层统计以 Native Builder 运行结果和 Figma 画布为准。

## Figma 文件结构

Starter 文件使用三页：

1. `00 · Foundations`
2. `01 · MVP Screens`
3. `99 · References`（保留空页，兼容既有文件结构）

批准 PNG 实际保留在 `00 · Foundations` 的资源层中；`import-manifest.json` 是唯一的参考图清单，记录画板名称、原始尺寸和 SHA-256。导入前后可以用它核对文件是否被替换或缩放。

## 导入步骤

1. 打开 Figma Desktop，在个人 Draft 中打开 MVP 文件。
2. 选择 `Plugins > Development > Import plugin from manifest...`。
3. 选择 `.tools/image-to-slice/manifest.json`。
4. 运行 `Image To Slice`。
5. 在 `00 · Foundations` 中逐张载入 `design/references/` 下的最终 PNG。
6. 使用“切图导入”路径，把完整 PNG 按原始尺寸导入；不要使用 AI 重绘或 AI 补齐作为插画来源。
7. 将原始画面命名为 `Pixel Reference` 并锁定。
8. 运行 `native-builder/manifest.json` 对应的本地插件，在 `01 · MVP Screens` 生成 P01–P05 原生层。
9. P01–P05 原生页面已经生成；当前已接入 28 条 Prototype 反应，主流程已在 Figma Prototype 预览中验证为“概览 → 系统设置 → 应用进度 → 自动进入成功结果”。

## 1:1 还原规则

- `00 · Foundations` 中的批准 PNG 是最终像素基准；插画、波纹、球体、叶片、Windows 玻璃对象和左下角两个 3D 玻璃牌不使用 AI 重绘。
- 原生构建器的文字、卡片、控件和透明热区保持可编辑；插画、玻璃牌和 P05 模态背景直接从批准 PNG 裁切为锁定 raster，避免“相似重绘”造成的材质、透视和阴影偏差。
- PNG 画板保持清单中的 intrinsic width/height，不做二次缩放、压缩或颜色校正。
- 文字、按钮、卡片、控件和布局可以用 Figma 原生图层或确定性的 HTML/CSS 捕获重建。
- 复杂材质优先保留为图片层；P04 记录区统一使用 58px 行高，并让滚动轨道只覆盖记录区，避免结果页底部出现截断或不均匀留白。
- 所有原生页的左侧插画与底部两个 3D 玻璃牌统一复用 P01 v6 的精确 sidebar crop；P05 保留完整批准参考图作为风险确认参考。
- 需要交互的区域使用透明 hit area，不在像素基准图上叠加重复文字或按钮。
- 如果启用 AI 图层导入，必须人工逐项对照 `Pixel Reference`；任何不一致的复杂视觉层回退为原始 PNG。

## 免费边界

`image-to-slice` 的代码为 MIT 协议。手动本地图片导入不需要 AI API；AI 拆图、背景补齐和 AI 图层导入可能需要 OpenAI 兼容 API，并可能产生服务商费用。不要把本地 API Key 或工作区数据部署到公网。
