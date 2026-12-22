---
title: 官网滚动动画的三次重写：从「看起来对」到「测过才对」
titleEn: "Three Rewrites of Our Scroll Animation: From Looking Right to Verified Smoothness"
date: 2026-10-06
description: 第二屏手牌翻页从 CSS scroll-timeline 迁到 GSAP ScrollTrigger，再接入 Lenis。记录基准测试方法、涩感的三个来源，以及可复用的验证清单。
descriptionEn: Migrating the card-stack scroll section from CSS scroll-timeline to GSAP ScrollTrigger and Lenis. Covers the benchmark setup, three sources of scroll roughness, and a reusable verification checklist.
tags:
  - 技术笔记
tagsEn:
  - Engineering
---

官网第二屏是四张产品截图的手牌翻页：页面钉住，滚动依次把每张牌从扇形叠放转正。这屏重写了三次。第一次用 CSS scroll-timeline，第二次迁到 GSAP ScrollTrigger，第三次接 Lenis。每次重写都由一个具体的失败驱动，记下来备查。

## 先测，再选库

迁移 GSAP 之前做了一组对照实验。同一个牌堆页面，DOM、图片、姿态数学完全一致，仅切换驱动方式：CSS scroll-timeline 对 GSAP scrub。用 CDP 合成滚轮输入匀速滚过牌堆，同时采集三路数据：合成器实际输出帧（screencast）、页面 rAF 帧间隔、长任务。变量是 CPU 4 倍节流和注入的主线程阻塞（每 100ms 卡 45ms，模拟低端机上的渲染突发）。

结果在 headless 和真窗口下一致：两种驱动逐帧相同，rAF 中位数都是 16.7ms；主线程阻塞时两者同步劣化，最大帧间隔都是 67–69ms。CSS 方案在理论上多一个合成器线程优势，但这个优势只在真实触摸板输入的滚动管线上成立，合成输入下复现不出来。

结论：CSS scroll-timeline 与 GSAP 之间没有帧率差距。选 GSAP 的理由是时间轴编排能力和后续复杂动效的空间，不是性能。这也纠正了一个常见说法——「原生 CSS 一定比 JS 库流畅」，在我们的场景里测不出来。

## 「涩」不在动画，在输入和节奏

迁移完成后滚动依然发涩。定位出三个来源，没有一个是动画引擎的：

**滚轮输入是阶梯的。** 滚轮一格跳 100 像素以上，scrub 动画只能跟着一格一格跳。修复是 Lenis：把阶梯输入插值成带惯性的连续滚动。标准接法是由 `gsap.ticker` 驱动 `lenis.raf`，`lenis.on("scroll", ScrollTrigger.update)`，关闭 `lagSmoothing`。reduced-motion 下不启用，触屏保持原生手感。

**停驻段是死区。** 原设计的停点表里，44% 的轨道长度用于「牌面静止展示」。页面被钉住、画面不动、滚动没有反馈，读起来就是卡住。修复是把停驻段砍半、结尾死区单独压缩、轨道从 380vh 降到 330vh。每张牌的停留仍够看清，但不再有大段滚动无响应。

**平滑只能有一层。** Lenis 的惯性叠加 GSAP 的 `scrub: 0.5` 追帧，两层平滑变成拖泥带水。scrub 降到 0.3，让 Lenis 做主要的平滑，scrub 只消除残余抖动。

## 编排细节

牌堆的姿态全部是一个纯函数的输出：`q = 牌序 − 进度`。q 大于零，牌在扇形位等待；等于零，转正；小于零，上抬淡出。每张牌拆两条 tween，transform 和 opacity 各自的关键帧。退场牌的透明度在转场前半段就归零，否则半透明残影会盖住下一张牌。

说明文字不进交叉淡化，先出后进，转场中点留一段空隙。两段文字同时半透明叠在一起的观感比重排延迟更差。

`prefers-reduced-motion` 下降级为静态网格，四张图带说明平铺，不加载动画。

## 验证清单

滚动动画的验收用截图回归，覆盖：DPR 2 和 DPR 1 桌面、移动端竖屏、英文版、reduced-motion 降级。脚本里 instant 跳转后至少等 1 秒再截图，Lenis 同步和 scrub 追帧都需要时间，立刻截图拍到的是中间态。

性能结论以测量为准，以真实输入为准。文献里的线程模型优势是成立条件，不是保证。
