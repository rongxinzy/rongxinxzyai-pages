# Installation and Updates

Download the version for your operating system from the homepage of the official website. Before updating, save any tasks and files you are working on.

## Which edition to choose

| Edition | Platforms | Best for |
| --- | --- | --- |
| Lite (`.pkg`) | macOS (Apple Silicon and Intel) | Standard macOS installer; cloud or OpenAI-compatible API models only, no local inference |
| Lite (`.exe`) | Windows x64 | Cloud or OpenAI-compatible API models only, no local inference; smallest Windows installer |
| CUDA (`.exe`) | Windows x64 | Running GGUF models locally with built-in NVIDIA CUDA `llama.cpp` inference; requires a compatible NVIDIA GPU and driver, with no CPU fallback |

Every shipped installer bundles its components offline, so installation downloads nothing extra.

The homepage download section offers the macOS Lite `.pkg` (Apple Silicon and Intel) and the Windows x64 Lite and CUDA `.exe` installers; switch editions on the Windows card to download.

### Source builds and roadmap

macOS Metal local inference builds, Windows CPU builds, Linux `.deb` / AppImage builds, and Kylin V11 `.rpm` packages are not shipped as official installers today. They are available as source-build targets or tracked as roadmap items; see [Development Environment](../developer/setup.md) and the [Roadmap](/en/roadmap/).

## Windows

Every Windows edition bundles all offline components, so installation does not download components over the network, which helps on slow connections. The installer UI relies on the system WebView2 and tells you clearly if it is missing.

Official Windows releases are signed with a Certum code-signing certificate. If SmartScreen still shows "Windows protected your PC", check the signature on the Digital Signatures tab of the file properties, then choose "More info" → "Run anyway".

## macOS

Signed builds are notarized by Apple and open normally once Gatekeeper verifies them. If macOS says it cannot verify the developer, open System Settings → Privacy & Security and choose "Open Anyway".

## Updates

Seriya checks for updates from the Stable channel by default. Under **Settings → About** you can click **Check for Updates** or enable the **Beta update channel** to get test builds earlier. When a new version is found, the sidebar shows **New update**. Click **Download update**, and after the download finishes click **Install and Restart** to install it.

## Uninstalling

On Windows, uninstall Seriya from the system's Settings → Apps. Uninstalling removes the program files and the current edition's offline runtime components, and keeps the following data by default, so it remains available after reinstalling:

- `%APPDATA%\ZhiYuanAgent`: sessions, settings, memory, and Skills you created.
- `%LOCALAPPDATA%\ZhiYuanAgent\models`: local model files.

To remove everything, delete these two folders manually after uninstalling.

## Data Locations

| System | Application data |
| --- | --- |
| Windows | `%APPDATA%\ZhiYuanAgent` |
| macOS | `~/Library/Application Support/ZhiYuanAgent` |

On macOS, local models are stored by default under `models/llamacpp` inside the application data.

## Troubleshooting

If the app fails to start or the download fails, record your operating system, version, and the exact error message before contacting the project maintainers. If the app opens, you can click **Export Logs** under **Settings → About** and attach the log archive to your report. After downloading, you can also check file integrity against the SHA-256 checksums on the release page.
