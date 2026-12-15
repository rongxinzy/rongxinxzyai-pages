---
version: 2
slug: "src-editorial-site-tsx"
primary_target: "src/editorial/Site.tsx"
related_targets: ["src/editorial/Home.tsx","src/editorial/Enterprise.tsx"]
---

# Surface brief — marketing site (src/editorial/Site.tsx, routes / /en/ /enterprise/ /en/enterprise/)

Mode: Persuade. Visitor: AI 工程师 / 研究者 / 开发者，在桌面端评估本地 AI 工作台或企业私有化方案。Success: 首屏内理解产品定位与边界，并在真实交互演示与明暗展厅叙事后完成下载或试点联系。

## Direction contract

THESIS: **Quiet Winter Monolith · 冬日美术馆**（Apple Pro × 原研哉 × 当代建筑美术馆）。跳出常规居中 SaaS 卡片模板，以暖展纸日照画廊（`#faf9f6` / `#f2f0eb`）与黑曜石暗室（`#08090c`）的建筑级明暗交替建立记忆点。首屏保留零依赖 WebGL 云层 shader，调校为浅冬雾（`#dce8f5` → `#faf9f6`）无缝融于暖展纸；进入第二屏以 GSAP ScrollTrigger + Lenis 平滑展开真实客户端工作台，再在本地算力与开源终幕落入深邃黑曜石暗室。

OWN-WORLD: 暖展纸与黑曜石双厅体系。浅厅：主地面 `#faf9f6`、柔石 `#f2f0eb`、纯白画框 `#ffffff`、墨黑 `#0b0d12`、暖石墨 `#595d66`、建筑冰川蓝 `#1f4b99`、发丝线 `rgb(11 13 18 / 0.09)`（1x 屏 `0.15`）。暗厅（`.chamber-dark`）：地面 `#08090c`、底座 `#111319`、表面 `#151821`、暖雪 `#f4f3ef`、银灰 `#9ba1ae`、冰霜蓝 `#8ab4f8`、发丝线 `rgb(244 243 239 / 0.12)`（1x 屏 `0.20`）。完整 token 以 `DESIGN.md` 为准。玻璃芯片使用暖纸半透明并配 `#faf9f6` 实底兜底。字体为 Geist Variable + 宋刻/Baskerville 衬线 + JetBrains Mono Variable。

STORY:
1. 首屏冬日画廊：无框版本索引标、海报级宋黑主标题、墨黑主 CTA、底栏发丝线平台信息与下行索引。
2. 第二屏交互工作台：GSAP ScrollTrigger（`scrub: 0.25`，无钉住死区）展开真实客户端工作台。
3. 第三屏本地算力暗室（`.chamber-dark`）：全出血黑曜石展厅呈现开源本地模型规格与显存占用。
4. 第四屏桌面伙伴展厅：回到暖展纸 `#faf9f6`，无框展示七款官方形象与只读状态投影。
5. 第五屏隐私与边界原则（`#f2f0eb`）、第六屏下载展台（`#faf9f6`）。
6. 第七屏黑曜石开源终幕（`.chamber-dark`）：冰霜银蓝光束、宋刻陈述、终端克隆命令条与 GitHub Star 按钮，其后回到暖展纸页脚收束。

FIRST VIEWPORT: 整屏冬日天空。`CloudShader` 全屏铺满（`#dce8f5` → `#faf9f6`，5 朵白云慢速漂移），底边无接缝融于暖展纸；顶栏滚动后浮现暖纸玻璃背板；居中无框版本标、宋刻引句与 `clamp(44px, 7.8vw, 98px)` 黑曜石掠光主标题；主 CTA 为墨黑 `MovingBorderButton`，次 CTA 为发丝线按钮；底栏发丝线左侧列 `AGPL-3.0 · macOS · Windows`，右侧给出指向 `#workbench` 的静默下行索引。

MOTION: 遵循 `AGENTS.md` 滚动动效规范。`SmoothScroll.tsx` 以 `gsap.ticker` 驱动 `lenis.raf`，`lenis.on("scroll", ScrollTrigger.update)`，`lagSmoothing(0)`；`prefers-reduced-motion: reduce` 或触屏（`pointer: coarse`）自动停用 Lenis 与 ScrollTrigger 展开。

FINISH: unreviewed and undocumented is unfinished; this build ends with DPR 2 / DPR 1 / mobile / EN verification, `DESIGN.md`, and clean builds.

## Showcase implementation

- `src/editorial/Showcase.tsx` 在窗口进入视口时挂载同源 `/client-demo/index.html?locale=zh-CN|en` iframe，自动播放客户端粒子动画，随后显示原生会话骨架与示例会话；外层使用 GSAP ScrollTrigger（`scrub: 0.25`）从 `scale(0.94) y(32)` 展开到 `scale(1) y(0)`，进入全屏时自动撤销外层变换以避免阻断 `position: fixed`。窗口外壳提供全屏切换、重置与加载失败重试。
- `src/client-demo/main.tsx` 挂载 `client-source.json` 锁定提交的干净客户端 React App 与 store，并加载客户端主题 CSS、共享组件和动效。`mock-bridge.ts` 与 `feature-mocks.ts` 替换 `window.electron`，不挂载静态导出 DOM，也不使用官网组件重画客户端。
- 客户端侧栏可进入工作与对话、本地推理、编程、待办、自动化、活动、专家、技能及设置。模型搜索与模拟安装、示例任务回复、技能、待办、自动化和编程等操作由内存数据与模拟事件支持；系统写操作受控拒绝并通过客户端 Toast 提示。示例标记放在 iframe 外。
- `src/editorial/copy.ts` 管理官网中英文演示文案；`src/live-demo/constants.ts` 定义通信协议，收发双方校验来源窗口和 origin。手机保留可读的 1280×800 客户端画布并在窗口内横向滚动（`data-lenis-prevent`）。

## Constraints

- `copy.ts` 文案事实一字不改；release 拉取、平台检测、哈希路由逻辑保留。
- `AGENTS.md` 文案规范、渲染密度规范与滚动动效规范继续有效：1x 与 2x 屏都要验收，`backdrop-filter` 必须有实底兜底，密度取值走 token。
- `.roadmap-root` 暗色模式与文档站主题保持完整可用。
