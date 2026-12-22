# FAQ

This page collects common questions that may come up while using Seriya. The content will be expanded over time based on actual feedback.

When troubleshooting, first confirm: whether the model is available, whether the files the task needs have been provided, and whether the Skill fits the current task.

## Common Situations

- **No model configured or tasks cannot start**: under **Settings → Model**, bring your own API key to [add a cloud model](../guide/model/cloud.md) (DeepSeek, OpenAI, Anthropic, OpenRouter, or any OpenAI-compatible API), or [load a local GGUF model](../guide/model/local.md) on Windows x64 CUDA.
- **Local model cannot be used for tasks**: local models used for agent tasks need at least 32K of context. Increase the context length in **Local Inference** and reload.
- **No Local Inference in the sidebar**: the installed edition is the macOS `.pkg` or Windows Lite `.exe` installer. For shipped local inference, use the Windows x64 CUDA edition (NVIDIA GPU required, no CPU fallback); see [Installation and Updates](./install.md#which-edition-to-choose).
- **The IM bot receives no messages**: run the connectivity diagnostics under **Settings → IM Bot**. In group chats, the bot usually needs to be @-mentioned.
- **The app keeps running after the window is closed**: Seriya minimizes to the system tray. Choose **Quit** from the tray menu to exit completely.

## Reporting Issues

Click **Export Logs** under **Settings → About** and submit the log archive together with reproduction steps to [GitHub Issues](https://github.com/rongxinzy/RongxinAI/issues).
