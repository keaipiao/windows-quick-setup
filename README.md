# Windows Quick Setup

Windows 11 快速系统设置工具：在一个清晰、可恢复的界面中读取当前系统状态、应用多个设置，并通过应用前快照支持手动恢复。

## 当前阶段

设计基线已冻结为 Figma MVP v1.0，正在进入 Tauri 2 + Svelte 的工程实现阶段。

- [Figma MVP 原型](https://www.figma.com/design/F5DINyIYzlXEbGfMbuz8oW)
- [Figma 冻结基线](design/FIGMA-BASELINE.md)
- [设计与导入说明](design/figma-import/README.md)
- [MVP 产品需求](.trellis/tasks/08-29-windows-quick-setup-mvp/prd.md)
- [技术设计](.trellis/tasks/08-29-windows-quick-setup-mvp/design.md)

## 设计原则

- Windows 官方接口、策略或命令优先；兼容路径必须可检测、可验证并标记实验性。
- 不把开发机当前状态当作所有用户的默认值。
- 每次应用前保存真实用户状态；应用失败不自动回滚，只提供用户主动恢复。
- UI 以 Figma 冻结原型为唯一视觉依据，插画和复杂材质使用批准资产，不使用相似重绘替代。

## 计划技术栈

Tauri 2、Svelte 5、TypeScript、Vite、Tailwind CSS、shadcn-svelte/Bits UI，以及负责 Windows 设置 provider、快照、验证和权限边界的 Rust 层。

## 本地开发

当前代码已包含可交互的 Tauri UI 预览和 mock IPC；它不会修改真实 Windows 设置。真实 provider、快照存储和权限 broker 按 `.trellis/tasks/08-29-windows-quick-setup-mvp/implement.md` 的阶段逐步接入。

环境要求：Windows 10/11、Node.js、Rust stable MSVC、Visual Studio Build Tools（Desktop development with C++）和 WebView2 Runtime。

```powershell
npm install
npm run check
npm run build
cargo check --manifest-path src-tauri/Cargo.toml
```

启动 Tauri 桌面预览时，请在 Visual Studio Developer PowerShell/Command Prompt 中运行：

```powershell
npm run tauri:dev
```

生成 Windows release 构建：

```powershell
npm run tauri:build
```

Tauri 的 `src-tauri/gen/` 和构建产物默认不纳入版本控制；Figma 基线、批准插画资产和前端代码会保留在仓库中。

## 开源协议

本项目使用 [MIT License](LICENSE)。第三方工具和素材仍受其各自许可证约束。
