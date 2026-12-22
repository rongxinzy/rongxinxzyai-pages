---
title: 长任务、安装与发版稳定性重构记录
titleEn: "Stability Refactor Notes: Long Tasks, Layered Installers, and Release Gates"
date: 2026-12-16
description: 复盘 2026 年 11 月至 12 月的三条底层重构线：长任务状态机与上下文压缩、Velopack 与 L1/L2/L3 分层安装、两步晋升与真机生命周期发版门禁，以及过程中犯过的错误。
descriptionEn: "A retrospective on three core refactors from November–December 2026: long-task state machines and context compaction, Velopack with L1/L2/L3 layered installation, two-step release promotion with real-machine lifecycle gates, and the mistakes made along the way."
tags:
  - 技术笔记
tagsEn:
  - Engineering
---

过去两个月，我们在桌面端连续做了三块底层重构：长任务执行、安装与升级底座、发版流水线。这三块原本都靠补丁维持，改动一处业务或依赖，很容易在另一处冒出故障。本文按模块记录旧实现的问题、重构做法和对应 PR。

## 一、长任务稳定性

长任务的故障集中在三类现场：对话跑到上下文上限时摘要失真、任务异常中断却被显示为已完成、耗时工具执行期间本地模型或系统休眠把链路打断。

### 终态判定与超时保护

旧实现里，模型输出被截断、返回空白内容或验收未通过时，界面仍可能把回合标成已完成。我们在 [#1428](https://github.com/rongxinzy/RongxinAI/pull/1428)、[#1496](https://github.com/rongxinzy/RongxinAI/pull/1496) 和 [#1511](https://github.com/rongxinzy/RongxinAI/pull/1511) 中收紧了终态判定：

- 输出截断、空白回复和验收失败统一落为明确的中断或失败状态，并把原始错误透传到界面。
- 命令执行与工具权限等待补齐超时机制和诊断日志，同时修复了 Python IPC 退出时的竞态卡死。
- 拒绝单个工具权限不再中止整条任务，运行中更新的技能延后到空闲时重载，避免中途破坏上下文状态（[#1442](https://github.com/rongxinzy/RongxinAI/pull/1442)）。

### 按消息边界分块的上下文压缩

长会话接近模型上下文窗口时，需要把早期历史压缩成摘要。旧逻辑在预算不足时按字符中点寻找换行或空格切分，切点可能落在一次工具调用与返回结果之间，导致接手模型丢失「调用了什么、返回了什么」的对应关系。

我们在 [#1429](https://github.com/rongxinzy/RongxinAI/pull/1429)、[#1433](https://github.com/rongxinzy/RongxinAI/pull/1433)、[#1434](https://github.com/rongxinzy/RongxinAI/pull/1434)、[#1531](https://github.com/rongxinzy/RongxinAI/pull/1531)、[#1570](https://github.com/rongxinzy/RongxinAI/pull/1570)、[#1585](https://github.com/rongxinzy/RongxinAI/pull/1585)、[#1587](https://github.com/rongxinzy/RongxinAI/pull/1587) 和 [#1591](https://github.com/rongxinzy/RongxinAI/pull/1591) 中重写了这条链路：

- **按边界分批**：输入超出窗口时，优先在完整对话轮次之间切分。单轮过长时按工具批次拆分，同一对工具调用与结果留在同一批。单条结果仍装不下时，分段保留工具名和调用 ID。
- **单条超长首次输入**：没有可摘要的历史、仅有一条超长用户输入时，允许执行 summary-only 压缩。原始输入保留在会话 JSONL 中，后续请求使用新摘要。
- **失败不落半成品**：摘要生成失败、被截断或被取消时，不保存中间结果。具体服务端错误通过空值合并保留，不再被后续通用的取消文案覆盖。
- **压缩收尾加速**：摘要阶段关闭推理思考，并修复 `keepRecentTokens` 阻断裁剪的问题。

### 执行期防休眠与模型常驻租约

长任务往往包含数分钟的脚本运行或人工审批等待。旧实现中，系统自动休眠会挂起任务，本地推理模型也可能在工具执行间隙被空闲回收。

- 长任务运行期间阻止系统休眠；本地推理服务意外退出或系统唤醒后自动尝试恢复（[#1439](https://github.com/rongxinzy/RongxinAI/pull/1439)）。
- 为本地推理模型加入引用计数常驻租约（`retainModel`），覆盖完整的 Agent 运行周期，包括长耗时工具调用和权限审批等待（[#1600](https://github.com/rongxinzy/RongxinAI/pull/1600)）。
- 收拢桌面端 Agent 的执行与状态归属，移除对底层运行时的补丁依赖（[#1486](https://github.com/rongxinzy/RongxinAI/pull/1486)）。

## 二、安装稳定性

旧的安装与升级体系横跨 6 套技术栈：C# WebView2 安装壳、NSIS、PowerShell 脚本、Go `update-helper`、`desync` 分块存储，以及 5 套 `electron-builder` 配置。Windows 首次安装走外置 `.7z` 加 NTFS Junction，在线升级却只同步 `win-unpacked`，两条路径长期分裂。

在 [#1572](https://github.com/rongxinzy/RongxinAI/pull/1572) 中，我们整体放弃了这套历史拼装方案，Windows 和 macOS 统一迁移到 Velopack，净删除 **159 个旧文件、约 31,269 行**基建代码。

### L1 / L2 / L3 三层解耦与确定性离线种子

安装失败和升级体积膨胀，很大一部分来自重型工具链（Python、`uv`、`skill-python`、可选的 `llama.cpp`）与应用本体耦合在一起。重构后拆成三层：

- **L1（应用本体）**：纯净装配，Windows 可执行文件统一使用纯 ASCII 名称（`ZhiYuan.exe`），主程序 `app/package.json` 裁剪到仅保留 4 个外部运行依赖。打包阶段剔除非目标平台的 `better-sqlite3` 和 `node-pty` 预编译文件（[#1625](https://github.com/rongxinzy/RongxinAI/pull/1625)）。
- **L2（内容寻址工具链）**：重型工具链在构建期打成确定性 `.tar.zst` 离线种子，放进只读目录 `resources/offline-seeds/`。首次启动在后台解包到内容寻址目录，升级后切换新哈希并异步回收旧目录。工具链未变更时，Velopack 增量包中这部分为 0 字节。
- **L3（用户数据）**：会话库、配置与工作区数据独立于应用安装目录，升级和覆盖安装不触碰用户数据。

### 平台边界修补

- **跨种子 Python 符号链接**（[#1594](https://github.com/rongxinzy/RongxinAI/pull/1594)）：离线种子解包保持严格路径边界校验，合法的跨种子常规文件符号链接写入清单受控重建，越界、悬空或指向被排除文件的链接直接拒绝。
- **Windows 路径与监听**（[#1564](https://github.com/rongxinzy/RongxinAI/pull/1564)、[#1615](https://github.com/rongxinzy/RongxinAI/pull/1615)）：修复 Windows 低完整性级别（Low-IL）启动崩溃；技能目录递归监听根路径统一经 `realpath` 规范化，避免 Node 24 libuv 短路径与长路径断言击穿工作线程。
- **文档解析移出启动链**（[#1473](https://github.com/rongxinzy/RongxinAI/pull/1473)）：Office 文档解析改为按需 WASM Worker，原生绑定异常不再阻断应用启动。

## 三、发版稳定性

安装底座统一后，发版流水线在 [#1573](https://github.com/rongxinzy/RongxinAI/pull/1573) 同步切到 Velopack，目标是消除「构得出来、发不上去」和「测试包与正式包不一致」两类问题。

### 两步晋升、原子发布与失败回滚

- **先发 beta，再晋升 stable**：打 tag 后构建并发布到 `-beta` 渠道。验证通过后，`promote` 在 R2 服务端将 4 个渠道（`win-x64-lite`、`win-x64-cuda`、`osx-arm64-lite`、`osx-x64-lite`）直接复制到 `-stable`，不重新编译、不重新签名。
- **校验后原子切流**：`publish` 先核对本地 feed 中全部 `.nupkg` 的大小与 SHA-256，再上传不可变 `.nupkg` 和独立安装包，归档到 `v2/generations/<version>/<channel>/`，最后以 `no-store` 原子写入 `releases.<channel>.json`。
- **单调递增与自动回滚**：`promote` 强制版本号单调递增，防止误发旧版本覆盖线上；4 个渠道中任意一个切换失败时，自动回滚已切换的 feed。
- **自动产出增量包**：打包前由 `prepare-delta` 从 R2 拉取当前渠道的最新 `Full` `.nupkg`，交给 `vpk` 自动生成跨版本 `*-delta.nupkg`。

### macOS 签名与公证保真

Velopack 接管打包后，macOS 曾出现 entitlements 缺失和嵌套签名被覆盖的问题。我们在 [#1619](https://github.com/rongxinzy/RongxinAI/pull/1619) 和 [#1627](https://github.com/rongxinzy/RongxinAI/pull/1627) 中固定了签名顺序：

- 显式传入 `build/entitlements.mac.plist`，公证失败时在 CI 中保留完整的 Apple notary 日志以便排查。
- 复用原有 `osx-sign` 与时间戳重试逻辑，先签嵌套组件，再签外层 `.app` 并封存清单；关闭 `vpk` 的 deep signing，避免二次签名破坏内部组件。

### 真机全生命周期验收门禁

此前发版前的打包测试只覆盖确定性单元检查，无法提前暴露安装器交互、增量升级重启和卸载残留问题。[#1578](https://github.com/rongxinzy/RongxinAI/pull/1578) 在 CI 中补上了真实 Velopack 生命周期门禁：

- 连续构建 3 个真实版本与 2 个二进制 delta 包。
- 在干净 PATH 环境下依次跑完冷安装、独立 Setup 覆盖升级、HTTP 在线 delta 升级重启和原生卸载。
- 逐项核对 `.nupkg` 逐文件哈希、工具链可用性、L1/L2/L3 目录归属、SQLite 与用户哨兵数据保留、快捷方式和卸载注册表项，并归档截图与 JSON 验收记录。

## 四、我们犯过的错误

重构能立项，基本都是先在真实环境里踩过坑。记几条这次最直接的教训：

- **把失败当成成功**：输出截断、返回空白或验收未过时没有守住终态，界面仍标成「已完成」，掩盖了问题（[#1428](https://github.com/rongxinzy/RongxinAI/pull/1428)、[#1511](https://github.com/rongxinzy/RongxinAI/pull/1511)）。
- **压缩只看字符长度，不看消息结构**：在文本中点硬切，把工具调用和返回结果拆进不同摘要批次，接手模型丢失因果关系；摘要失败后又被通用取消文案覆盖掉原始服务端报错（[#1570](https://github.com/rongxinzy/RongxinAI/pull/1570)、[#1585](https://github.com/rongxinzy/RongxinAI/pull/1585)）。
- **漏管执行期的外部环境**：长任务期间未阻止系统休眠，等待工具执行或人工审批时本地模型会被空闲回收；同时长期靠给底层运行时打补丁维持，状态归属不清晰（[#1439](https://github.com/rongxinzy/RongxinAI/pull/1439)、[#1486](https://github.com/rongxinzy/RongxinAI/pull/1486)、[#1600](https://github.com/rongxinzy/RongxinAI/pull/1600)）。
- **安装栈只叠不拆，首次安装与升级路径分裂**：为了兼容旧方案连续叠了 6 套技术栈，导致冷装与在线升级走向完全不同的目录结构，改一处依赖就触发单边故障（[#1572](https://github.com/rongxinzy/RongxinAI/pull/1572)）。
- **把重型组件塞进主包与启动链**：工具链与应用本体耦合，非目标平台原生预编译文件未裁剪，Office 原生解析直接放在启动路径里（[#1473](https://github.com/rongxinzy/RongxinAI/pull/1473)、[#1625](https://github.com/rongxinzy/RongxinAI/pull/1625)）。
- **验收停在静态检查，缺真机全生命周期门禁**：之前只跑单测与产物格式检查，冷装、覆盖升级、增量升级重启和卸载的缺陷要到发版阶段才暴露（[#1578](https://github.com/rongxinzy/RongxinAI/pull/1578)）。
- **macOS 签名参数与顺序疏漏**：切 Velopack 后一度漏传 `entitlements.mac.plist`，并因 `vpk` 的 deep signing 覆盖掉嵌套组件签名（[#1619](https://github.com/rongxinzy/RongxinAI/pull/1619)、[#1627](https://github.com/rongxinzy/RongxinAI/pull/1627)）。
- **跨仓库迁移漏掉下游联动**：`v2026.12.15-build.5` 切到 Velopack v2 后，桌面端发版已完成，但官网仓库的 `/api/release` 和下载页未纳入发版检查清单，上线初期仍指向已停更的 v1 接口与旧版 `.dmg`；旧版 R2 安装包、增量块和旧版 `llama.cpp` 也未随迁移自动清理。

## 当前边界与后续

这套重构随 `v2026.12.15-build.5` 正式上线，对应带来两项需要留意的变更：

- macOS 更新渠道与安装包格式由旧版 `cpu`（`.dmg`）调整为 `lite`（`.pkg`），旧渠道不再推送更新，需下载新安装包覆盖迁移。
- Windows CUDA 版不再内置 CPU 回退，运行本地推理需兼容的 NVIDIA 显卡与驱动；不需要本地推理的机器使用轻量版即可。

后续的工程重点放在缩小单次更新下载体积，以及继续补齐跨版本升级和异常中断恢复的自动化回归用例。
