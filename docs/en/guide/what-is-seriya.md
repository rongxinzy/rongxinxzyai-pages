---
title: What Is Seriya
description: Seriya, powered by open-source RongxinAI (ZhiYuan Agent), is a local-first desktop AI agent for reports, spreadsheets, and code. Bring your own API key on macOS and Windows Lite, or run local llama.cpp GGUF models on Windows CUDA.
alternateRoute: guide/what-is-zhiyuan
---

# What Is Seriya

Seriya, powered by open-source [RongxinAI (ZhiYuan Agent)](https://github.com/rongxinzy/RongxinAI), is a desktop AI agent developed by Beijing Rongxin Zhiyuan. It runs on your computer and connects files, the terminal, models, Skills, and tools to help you push a goal through to a deliverable result.

Seriya is not a chat tool that only answers questions, nor does it simply forward questions to a model. It can understand tasks, break them into steps, call tools, process materials, and show progress during execution. Whether a tool operation needs your confirmation is decided by the permission mode in the task input area; see [Creating and Running Tasks](./tasks.md#permission-modes).

## What Seriya Can Do

Seriya is suited to work that requires multiple steps, materials, or real operations, for example:

- Researching materials, organizing information, and writing reports.
- Reading, generating, and processing documents, spreadsheets, and presentations.
- Completing web operations in the browser after installing the Playwright connector.
- Using the terminal for file handling and development-related work.
- Running Skills in areas such as writing, research, office work, marketing, data, and coding.
- Connecting MCP tools and other services to extend the range of executable work.
- Creating recurring tasks such as scheduled briefings, follow-ups, and reports; see [Automation and Todos](./automation.md).
- Assigning tasks to Seriya from WeChat, DingTalk, Feishu, WeCom, and QQ; see [Messaging Channels and Email](./channels.md).

You can look up usage by task type in the [Capabilities Guide](../capabilities/index.md).

## What Local-First Means

Seriya stores conversations, configuration, and task metadata locally. Among shipped installers, Windows x64 CUDA bundles `llama.cpp` for running GGUF models locally (NVIDIA GPU required, no CPU fallback); macOS `.pkg` and Windows Lite `.exe` connect to cloud or OpenAI-compatible API models. macOS Metal local inference, Windows CPU, and Linux builds are source-build or roadmap items.

Whether to use cloud models and which materials are sent to external services depend on your model and tool configuration. Before processing sensitive materials, confirm the data scope and how it is used.

## How Seriya Completes a Task

A task usually goes through the following process:

1. You describe the goal on the Work Page and provide the necessary materials and context.
2. Seriya selects models, Skills, and tools based on the task.
3. Seriya executes the task step by step, continuously showing progress and tool status.
4. When the permission mode is **Ask before sensitive actions**, sensitive actions pause before they run and wait for you to approve or deny them.
5. After the task completes, the result stays on the Work Page and can also be delivered through configured messaging or email channels.

## Basic Concepts

- **Work Page**: the main working area that holds tasks, materials, context, and results. Seriya offers Work and Chat modes: Work mode handles multi-step tasks, and Chat mode handles everyday Q&A.
- **Model**: the model responsible for understanding tasks and generating results. Bring your own API key (DeepSeek, OpenAI, Anthropic, OpenRouter, or any OpenAI-compatible API), or run local GGUF models on the Windows x64 CUDA edition.
- **Skills**: reusable capabilities for specific types of work. Seriya ships with dozens of built-in Skills covering office work, research, writing, marketing, data, and coding, and also supports creating custom Skills.
- **Tools**: capabilities that help Seriya search, read and write files, run commands, or complete other work.
- **MCP**: an extension mechanism for connecting external tool services or internal services.

## Where to Start

If this is your first time using Seriya, it is recommended to complete the [Quick Start](./quick-start.md) first, configure a model, [create your first Work Page](./first-work-page.md), and then start with a small, clearly scoped task.

## Enterprise: Digital employee platform and governance

The open-source desktop edition is for individuals working on their own computer. Seriya Enterprise is built for production use and cross-team collaboration, combining role-based digital employees, personal companions and end-to-end governance.

- **Role digital employees**: assigned to departments, teams or roles with enterprise knowledge bases (WeKnora), business connectors and MCP tools. Role capabilities stay maintainable and transferable across owner changes.
- **Personal companions**: bound to one enterprise account with an isolated personal workspace (supporting container and Firecracker microVM isolation) for multi-day follow-ups, email handling and cross-person coordination.
- **Natural delegation and durable tasks**: connects the employee web workbench, enterprise email, authorized group chats and voice, supporting one-off and recurring schedules, follow-up reminders and in-thread deliverable review.
- **Enterprise governance and cloud-native deployment**: packaged on Kubernetes (`zhiyuan-stack` Helm chart) for private and air-gapped intranet deployment. The AEP control plane enforces original requester identity and data scope so delegation never escalates privileges. Model credentials are injected at the gateway rather than agent containers, private chats stay out of shared knowledge, and sensitive outbound or SSH actions require in-thread approval with full audit logs.

### Typical scenarios

- **Budget consolidation and follow-up**: splits departmental tasks by reporting rules, collects inputs via messages and email, flags discrepancies and sends overdue reminders.
- **Project tracking and deliverable review**: tracks tasks, owners and deadlines across authorized project groups and collaboration spaces, summarizing blockers with versioned review loops.
- **Server inspection and governed maintenance**: runs scheduled status and log checks on managed SSH servers, alerts asset owners and executes approved changes with audit records.

### Delivery scope

Enterprise delivery is phased by scenario. Deployment topology, offline image BOM, model gateway routing, task resumption and cross-employee collaboration are confirmed item by item during project evaluation. The enterprise product is separate from the open-source desktop download and installation guide.

A pilot defines departments, typical tasks, data scope, connected systems and acceptance criteria. Data flows depend on deployment and configured models and tools; desktop local-storage descriptions do not apply to enterprise deployments.

See the [enterprise page](/en/enterprise/) for the product overview and contact details.
