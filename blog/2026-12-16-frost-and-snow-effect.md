---
title: 霜雪效果的实现：双画布落雪、高度场积雪与羽状窗霜
titleEn: "Building the Frost and Snow Effect: Dual-Canvas Snowfall, Height-Field Drift, and Feathered Window Frost"
date: 2026-12-16
description: 拆解知远桌面端霜雪氛围的实现方式：用双 Canvas 分离动态落雪与静态窗霜、一维高度场模拟输入框顶缘积雪与按键震落、固定种子绘制羽状冰晶，以及同源算法在安装启动卡片上的复用。
descriptionEn: "How the desktop frost-and-snow theme works: dual canvases separating falling snow from static window frost, a 1D height field for snow accumulation and keypress shedding along the input edge, seeded ice-crystal growth, and reusing the algorithm on the installer splash card."
tags:
  - 技术笔记
tagsEn:
  - Engineering
---

知远桌面端的 Quiet Winter 主题在会话输入框周围加了一层霜雪氛围：细雪在输入框上方缓缓落下，顶缘逐渐积出薄雪；积雪变厚后，输入框右上角与左下角结出羽状窗霜；开始打字时，积雪被震散、窗霜随之退去。

这套效果全部用原生 HTML5 Canvas 2D 实现，不依赖 WebGL 或粒子库，代码分布在 `WinterAtmosphereLayer.tsx`、`ComposerFrostOverlay.tsx` 和 `useWinterAtmosphere.ts` 三个文件里。

## 整体拆分：双画布与零重渲染联动

界面动画最容易拖慢输入响应的，是每帧触发 React 状态更新，或在动态循环里重绘复杂图形。我们把霜雪拆成两张职责独立的画布：

- **落雪与积雪层（`WinterAtmosphereLayer`）**：覆盖在会话容器上方的透明 Canvas，运行 `requestAnimationFrame`，负责细雪下落、输入框顶缘积雪和打字震落的雪尘。
- **窗霜层（`ComposerFrostOverlay`）**：叠在输入框内层的绝对定位 Canvas，平时**不跑动画循环**，只在容器尺寸、主题或屏幕 DPR 变化时重绘一次。

两层之间不走 React state。落雪层每帧算出当前窗霜浓度后，通过 `useWinterAtmosphere.ts` 里的轻量订阅直接写 `canvas.style.opacity`，变化小于 `0.004` 时跳过写入。这样窗霜浓淡随积雪实时变化，但整个过程零 React 重渲染、零重绘。

## 细雪飘落与一维高度场积雪

### 限定低空雪带

全屏飘雪会干扰正文阅读。落雪区域限定在输入框顶缘上方 `196px` 的低空带内（`SNOW_BAND_PX = 196`），首页 42 粒、会话页 32 粒细雪。雪粒在雪带顶部 96px 内渐显，接近输入框边缘时渐隐，视觉焦点始终留在输入区附近。

### 用 `Float32Array` 模拟顶缘积雪

输入框顶缘的积雪由一维高度场实时计算：

1. 通过 `ResizeObserver` 读取 `.theme-composer-surface` 的位置与宽度，左右各内缩 `22px` 避开圆角。
2. 按 `4px` 一个桶（`BUCKET_PX = 4`）分配 `Float32Array` 高度数组，最大积雪高度限制在 `6.5px`（`MAX_DRIFT_PX = 6.5`）。
3. 每个桶的高度上限由包络函数 `computeDriftCap(u)` 决定：两端按 `Math.pow(Math.sin(u * Math.PI), 0.55)` 平滑归零，使雪丘自然收在圆角内侧，不出现生硬截断。
4. 每当一粒雪落到顶缘，它按高斯权重 `Math.exp(-(d * d) / 18)` 向左右 8 个相邻桶累加高度，再对局部做一次 `[0.08, 0.84, 0.08]` 三点平滑扩散，消除锯齿。

初始进入页面时，雪丘预填到上限的 `36%`（`INITIAL_DRIFT_RATIO = 0.36`），既能立刻看到薄雪轮廓，又低于结霜阈值。

### 打字震落雪尘

在父容器捕获阶段监听 `keydown`，过滤掉纯修饰键、方向键和 `F1–F12`，只对实际字符输入（含输入法组合键）生效。

每次按键按 `KEYSTROKE_MELT_FRACTION = 0.14` 削减积雪高度——连续输入约 7 个键就会清空满雪。同时在雪丘表面生成散开的雪尘粒子（`ShakenPuff`，上限 48 粒），带初速度和重力飘散。停止打字 5 秒（`IDLE_RESUME_MS = 5000`）后，落雪平滑恢复。

## 羽状窗霜的生成与消退

### 非对称速度的结霜曲线

窗霜只在积雪足够厚时出现。当雪丘平均填充率超过 `0.48`（`FROST_ONSET_RATIO = 0.48`）后，目标浓度通过三次 Smoothstep 曲线映射到 `[0, 1]`：

```ts
const normalized = (snowRatio - 0.48) / (1 - 0.48);
const target = normalized * normalized * (3 - 2 * normalized);
```

实际透明度追随目标值时采用非对称步长：结霜每帧步进 `0.025`，化霜步进 `0.1`。停手时霜花慢慢爬上窗角；一旦开始打字，霜花迅速退散，不抢输入注意力。

### 固定种子的四层绘制

`ComposerFrostOverlay` 使用固定种子 `20261204` 的确定性伪随机数生成器，保证窗口缩放或主题切换重绘后，霜花骨架形态稳定，不会随机跳变。一次完整绘制按四层叠加：

1. **边角霜雾**：在右上角（主霜区）和左下角（伴随霜区）铺一层径向渐变薄雾，色调直接读取当前主题的 CSS Token（浅色模式用 `--zy-component-palette-blue-400`，深色模式用 `--zy-text-primary`）。
2. **羽状冰晶叶脉（`drawFrostFern`）**：从两个对角沿弯曲主脉分步推进，线宽和透明度随步进渐细；每步向两侧以随机夹角分出不对称侧针，较长侧针再分出二级细倒刺。
3. **磨砂霜粒（`drawRimeGrain`）**：用幂函数分布（`Math.pow(rand(), 1.9)` 与 `1.7`）把结晶微粒密集聚在玻璃边缘，向内自然稀疏。
4. **中央打字通道挖空**：最后切到 `globalCompositeOperation = 'destination-out'`，在输入框中心做一次椭圆径向擦除，确保文字输入区域完全干净、不遮挡光标和正文。

## 性能与低分屏约束

装饰层不能消耗明显 CPU，也不能在低分屏上发糊：

- **按需暂停循环**：页面不可见（`visibilitychange`）、窗口隐藏，或 AI 正在流式输出回复时，暂停 `requestAnimationFrame`，只保留当前静态积雪。组件卸载时将 Canvas 宽高归零释放显存。
- **1x / 高分屏双密度适配**：Canvas DPR 上限钳制在 `2`，并监听 `matchMedia('(max-resolution: 1.6dppx)')` 响应跨屏拖动。在低 DPR 屏上，窗霜适当抬高冰脉和侧针的最小线宽、把霜粒数量降到 `72%`，避免 1x 屏上细线断掉或噪点发灰。
- **默认尊重系统偏好**：首次启用检查 `prefers-reduced-motion: reduce`，减少动态效果模式下默认关闭；界面角落提供一键开关，状态写入 `localStorage`。

## 延伸到安装启动卡片

这套霜雪视觉也在 `v2026.12.15-build.5` 中复用到了 Windows Velopack 安装器的启动卡片上（[#1575](https://github.com/rongxinzy/RongxinAI/pull/1575)、[#1576](https://github.com/rongxinzy/RongxinAI/pull/1576)）。

Velopack 启动卡支持直接嵌入 GIF。我们把同源的羽状窗霜算法与顶部 `114px` 细雪飘落预渲染成一张 `600×360`、60 帧 20fps、3 秒连续循环的 `splash.gif`（116 KB），并附带不透明 RGB 静帧 `splash.png`（51 KB）作为回退，字标与正文区保持无遮挡。

落地时踩过一个小细节：Velopack 在 Windows 上会把原生进度条固定画在卡片底边、高度 `12 * dpi_scale`。初版进度条用了纯黑 `#0A0A0B`，在白底卡片上显得像一条厚黑边；在 [#1576](https://github.com/rongxinzy/RongxinAI/pull/1576) 中改成与霜雪同源的冰霜蓝 `#60A5FA` 后，底部进度条才与顶部细雪统一。
