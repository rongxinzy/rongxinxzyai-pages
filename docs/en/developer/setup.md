# Development Environment

Developing the Seriya requires Git, Node.js 24 (below 25), and Bun 1.4.x (below 1.5). The project uses Bun to manage dependencies and run scripts; do not create or commit an npm lockfile. If a native dependency has no prebuilt package, you also need Python and C/C++ build tools.

Common commands:

```bash
bun install
bun run web:preview    # browser preview with renderer hot reload
bun run electron:dev   # full desktop app
bun run build          # type checking and production build
bun run lint           # linting, theme consistency, and style audits
bun run knip           # unused exports and dependencies
bun run test
bun run format:check
```

The browser preview replaces the Electron preload interface with typed mock data, which suits interface and interaction work. When real IPC, window behavior, or system capabilities are involved, verify with `bun run electron:dev`.

When you need local inference, you can download the llama.cpp runtime for the current host separately:

```bash
bun run llamacpp:runtime:download
```

## Packaging

Source builds can target multiple editions via `ZHIYUAN_UPDATE_VARIANT`. Official release installers currently ship macOS Lite `.pkg`, Windows x64 Lite `.exe`, and Windows x64 CUDA `.exe` (NVIDIA GPU required, no CPU fallback); macOS Metal local inference, Windows CPU, Linux `.deb` / AppImage, and Kylin V11 `.rpm` builds are source-build or roadmap targets:

| Edition | Targets | Bundled local inference | Release status |
| --- | --- | --- | --- |
| `lite` | macOS (arm64, x64), Windows x64 | None | Shipped installer |
| `cuda` | Windows x64 | NVIDIA CUDA `llama.cpp` (no CPU fallback) | Shipped installer |
| `cpu` | Windows x64, Linux x64, macOS (arm64, x64) | llama.cpp CPU + Vulkan on Windows/Linux, Metal on macOS | Source build / roadmap |

Common packaging commands:

```bash
bun run dist:win        # Windows lite edition, unsigned
bun run dist:win:cpu
bun run dist:win:cuda
bun run dist:linux:cpu
bun run dist:mac:arm64
```

The installers bundle the model gateway, which must be built with the pinned Go SDK version before packaging. For the full packaging prerequisites, signing requirements, and release process, see the repository's `CONTRIBUTING.md` and `RELEASING.md`.
