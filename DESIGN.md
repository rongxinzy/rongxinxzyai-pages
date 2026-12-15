# DESIGN.md — 知远官网视觉体系

方向：**Quiet Winter Monolith · 冬日美术馆**。暖纸日照展厅（Warm Gallery Paper）与黑曜石暗室（Obsidian Chamber）交替推进的建筑级叙事体系，见 `.impeccable/surfaces/src-editorial-site-tsx.md`。

## 签名元素

- **CloudShader（`src/effects/CloudShader.tsx`）**：零依赖原生 WebGL 冬日云雾 shader，铺满首页与企业页首屏。浅冬雾 `#dce8f5` 渐隐融于暖展纸 `#faf9f6`，无底边接缝。DPR ≤ 2，渲染缓冲上限 1920×1080；滚出视口或切后台即暂停，`prefers-reduced-motion` 只画一帧静态。
- **SmoothScroll（`src/effects/SmoothScroll.tsx`）**：基于 GSAP ScrollTrigger + Lenis 的平滑滚动控制器。`gsap.ticker` 驱动 `lenis.raf`，`lenis.on("scroll", ScrollTrigger.update)`，`lagSmoothing(0)`。在 `prefers-reduced-motion: reduce` 或触屏（`pointer: coarse`）下停用，保持原生手感。

## Token（`src/editorial/site.css` `@theme`）

### Warm Gallery Paper（浅色主展厅）

| Token | 值 | 用途 |
|---|---|---|
| ground | `#faf9f6` | 暖展纸主地面 |
| mist | `#f2f0eb` | 柔石 / 犊皮纸交替带与展托垫板 |
| surface | `#ffffff` | 纯白画框 / 演示窗体底面 |
| ink | `#0b0d12` | 墨黑正文；主行动按钮底色 |
| muted | `#595d66` | 暖石墨次级文字（暖纸底 ≥ 4.8:1） |
| accent | `#1f4b99` | 唯一品牌色：建筑冰川蓝（暖纸底 7.4:1），承担小标签、链接、焦点与进度 |
| accent-2 | `#60a5fa` | 仅作渐变末端与浅底光束，不作浅底文字色 |
| positive / caution | `#166534` / `#9a3412` | 状态语义（已安装、运行中 / 注意事项），不作装饰 |
| hairline | `rgb(11 13 18 / var(--hairline-alpha))` | 唯一边线；默认 0.09，1x 屏升至 0.15 |

### Obsidian Chamber（`.chamber-dark` 暗室作用域）

用于首页本地算力暗室（`#models`）、开源终幕（`OssSection`）以及企业页云原生架构暗室（`#enterprise-arch-title`）。所有组件继续使用同一套语义类名，进入 `.chamber-dark` 自动切换：

| Token | 值 | 用途 |
|---|---|---|
| ground | `#08090c` | 黑曜石暗室地面 |
| mist | `#111319` | 暗室终端与器物底座 |
| surface | `#151821` | 暗室控件表面 |
| ink | `#f4f3ef` | 暖雪主文字 |
| muted | `#9ba1ae` | 银灰次级文字 |
| accent | `#8ab4f8` | 冰霜蓝索引与高亮 |
| positive / caution | `#6ee7b7` / `#fdba74` | 暗室状态语义 |
| hairline | `rgb(244 243 239 / var(--chamber-hairline-alpha))` | 暗室发丝线；默认 0.12，1x 屏升至 0.20 |

禁止直接写 Tailwind 原生色板（`sky-*`、`emerald-*`、`amber-*`、`slate-*` 等）。路线图暗色模式在 `.roadmap-root` 内覆盖同名 token。

### 字体与字号

- **字体**：Geist Variable（显示与正文）、ZhiYuan Editorial Serif / 宋刻与 Baskerville Italic（首屏上行、纪念碑序号与终幕陈述）、JetBrains Mono Variable（仅代码、版本标、数据与索引小标签）。
- **字号 token**：`text-micro`（小于 13px 的唯一写法，11px，1x 屏 12px）、`text-caption`（13px）。不写 `text-[var(--fs-micro)]`：Tailwind v4 会将其解析成颜色。自定义字号已在 `src/lib/utils.ts` 登记给 `tailwind-merge`。

## 区块标题与首页叙事节奏

`src/editorial/SectionHead.tsx` 是全站区块标题的唯一写法：冰川蓝短线 + mono 索引标（`text-micro`，字距 `0.18em`）、`clamp(32px, 4vw, 52px)` 主标题（支持默认建筑无衬线与 `serif` 宋刻陈述）、导语（`max-w-[46ch]`），在 `.chamber-dark` 内自动切换配色。

首页明暗建筑节奏：

1. **Act I · 冬日画廊首屏**（`#faf9f6` + `CloudShader`）：极轻版本索引标、宋黑对排海报级大标题（`clamp(44px, 7.8vw, 98px)`）、墨黑主按钮与极简线框次按钮、底栏发丝线配平台与下行索引。
2. **Act II · 影院透视演示窗**（`#faf9f6`）：GSAP ScrollTrigger（`scrub: 0.25`，无钉住死区）将演示窗从 `scale(0.94) y(32)` 平滑展开至 `scale(1) y(0)`。
3. **Act III · 黑曜石本地算力暗室**（`.chamber-dark` `#08090c`）：`Models.tsx` 独立持有全出血暗室。
4. **Act IV · 暖纸桌宠展厅**（`#faf9f6`）：`DesktopPetGallery.tsx` 独立持有无框展厅回归。
5. **Act V · 暖石原则展墙**（`#f2f0eb`）：`Pillars.tsx` 吸顶左侧标题 + 右侧纪念碑宋刻序号列表。
6. **Act VI · 日光下载展台**（`#faf9f6`）：`Downloads.tsx` 统一版本顶栏与双平台建筑分栏。
7. **Act VII · 黑曜石开源终幕**（`.chamber-dark` `#08090c`）：冰霜银蓝 `BackgroundBeams`、宋刻陈述、发光终端命令条与雪白 GitHub Star 按钮，其后回到暖展纸页脚收束。

## 客户端交互演示

- 官网外壳使用本站 token；iframe 内运行真实客户端 App、共享组件、主题 CSS 和动效，通过浏览器 mock bridge 替换 Electron preload。禁止重画客户端或给静态 DOM 补点击脚本。
- 外层画框垫板（`bg-mist/75` + `border-hairline`）与内层纯白演示窗（`bg-surface` + 柔和单层阴影）各守一次海拔，不叠重框。进入全屏时撤销外层 ScrollTrigger 变换，保证 `position: fixed` 全屏回退正常。
- 演示使用单个 iframe，功能切换走客户端侧栏；滚动进入视口自动启动，提供全屏切换、重置与加载失败重试。
- 演示有明确的示例数据标记，仅使用内存模拟数据，不连接真实模型、账户或本地文件系统。手机端保持 1280×800 画布内部横向滚动，`data-lenis-prevent` 防止与外层平滑滚动冲突。

## 规则

- `BackgroundBeams` 必须带径向遮罩，路径走 `var(--color-hairline)`，暗室内光斑切换冰霜蓝银光晕。
- 一次海拔：发丝线边框或柔和阴影二选一，不在同一元素上叠重边与重影。
- 玻璃背板用 `.glass-chip`（暖展纸 `rgb(250 249 246 / 0.82)` + `blur(18px)`，`@supports` 实底 `#faf9f6` 兜底）。
- 数字用 `.tnum`，图标统一 `src/editorial/icons.tsx`（描边走 `--icon-stroke`，1x 屏升至 2）。
- `html { scroll-padding-top: 6rem; }` 与 Lenis 锚点偏移 `-96px` 保持一致，避免悬浮顶栏遮挡区块标题。
- 文案唯一来源 `src/editorial/copy.ts`；`AGENTS.md` 文案、渲染密度与滚动动效规范适用全站。
