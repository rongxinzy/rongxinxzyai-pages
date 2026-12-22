# 开发环境

开发知远智能体需要 Git、Node.js 24（小于 25）和 Bun 1.4.x（小于 1.5）。项目使用 Bun 管理依赖并运行脚本，不要生成或提交 npm lockfile。原生依赖没有预编译包时，还需要 Python 和 C/C++ 构建工具。

常用命令：

```bash
bun install
bun run web:preview    # 浏览器预览，渲染端热更新
bun run electron:dev   # 启动完整桌面应用
bun run build          # 类型检查与生产构建
bun run lint           # 代码检查、主题一致性与样式审计
bun run knip           # 未使用的导出与依赖
bun run test
bun run format:check
```

浏览器预览用类型化的模拟数据代替 Electron 的 preload 接口，适合调整界面和交互。涉及真实 IPC、窗口行为或系统能力时，用 `bun run electron:dev` 验证。

需要本地推理时，可以单独下载当前主机的 llama.cpp 运行时：

```bash
bun run llamacpp:runtime:download
```

## 打包

源码构建可通过环境变量 `ZHIYUAN_UPDATE_VARIANT` 选择不同版本。当前官方发布仅分发 macOS `.pkg`（不含本地推理）、Windows x64 轻量版 `.exe` 与 Windows x64 CUDA 版 `.exe`（需兼容 NVIDIA 显卡，无 CPU 回退）；macOS Metal 本地推理、Windows CPU、Linux `.deb` / AppImage 与银河麒麟 V11 `.rpm` 属源码构建或路线图目标：

| 版本 | 目标平台 | 内置本地推理 | 发布状态 |
| --- | --- | --- | --- |
| `lite` | macOS（arm64、x64）、Windows x64 | 无 | 官方安装包 |
| `cuda` | Windows x64 | NVIDIA CUDA `llama.cpp`（无 CPU 回退） | 官方安装包 |
| `cpu` | Windows x64、Linux x64、macOS（arm64、x64） | Windows/Linux 为 CPU + Vulkan，macOS 为 Metal | 源码构建 / 路线图 |

常用打包命令：

```bash
bun run dist:win        # Windows 轻量版，未签名
bun run dist:win:cpu
bun run dist:win:cuda
bun run dist:linux:cpu
bun run dist:mac:arm64
```

安装包内置模型网关，打包前需要用锁定版本的 Go SDK 构建。完整的打包前置条件、签名要求和发版流程见仓库的 `CONTRIBUTING.md` 与 `RELEASING.md`。
