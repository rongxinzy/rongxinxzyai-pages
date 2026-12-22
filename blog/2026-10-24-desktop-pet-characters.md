---
title: 桌面伙伴增至七种官方形象
titleEn: Seven Official Desktop Pet Characters
date: 2026-10-24
description: 保留小远，新增游栗、团团、绵绵、竹栗、云墨、麦小六款原创伙伴；通用设置可选官方形象，空闲时播放更长的观察、点头、伸展、庆祝、小憩序列。默认仍关闭，只读展示 Cowork 任务状态。
descriptionEn: Joining Xiaoyuan are six new original companions — Youli, Tuantuan, Mianmian, Zhuli, Yunmo, and Maixiao. Pick any character in General settings with extended idle animations; stays off by default and reflects Cowork task status read-only.
tags:
  - 产品
tagsEn:
  - Product
---

桌面伙伴在 [PR #1327](https://github.com/rongxinzy/RongxinAI/pull/1327) 中扩展为**七种官方形象**。原有「小远」（白色雪鸮）保留；另增六款原创角色，每款含 12 个姿态。功能仍为可选：默认关闭，开启后只在桌面只读投影 Cowork 任务状态，不发起模型调用，也不是第二个 Agent。

若你尚未了解桌面伙伴的定位与边界，可先读 [小远上线说明](/blog/2026-10-19-xiaoyuan)。

## 七种官方形象

| 名称 | 物种 |
| --- | --- |
| 小远 | 雪鸮（原有） |
| 游栗 | 赤狐 |
| 团团 | 海獭 |
| 绵绵 | 垂耳兔 |
| 竹栗 | 小熊猫 |
| 云墨 | 幼龙 |
| 麦小 | 柯基 |

![七种官方形象（浅色背景）](/blog-assets/2026-10-24-desktop-pet-characters-light.png)

![七种官方形象（深色背景）](/blog-assets/2026-10-24-desktop-pet-characters-dark.png)

## 在设置里切换

路径：**设置 → 通用 → 桌面伙伴**。新增「官方形象」下拉选择，选项自动保存；切换形象时，任务与失败提醒状态保留。

![通用设置中的桌面伙伴选项](/blog-assets/2026-10-24-desktop-pet-settings.png)

「显示桌面伙伴」仍为默认关闭。免打扰、应用全屏时隐藏、屏幕漫游、偶尔闲聊等开关行为与此前一致。

## 空闲时的表达序列

每款角色在空闲时可能播放约 6–15 秒的表达序列（随角色节奏略有差异），动作包括观察、点头、伸展、庆祝、小憩，并带有起势、停顿与收势。下列状态仍优先于空闲序列：任务报错、待确认、运行中、拖拽、漫游、隐藏，以及系统「减少动态效果」。

![六款新角色的姿态一览](/blog-assets/2026-10-24-desktop-pet-poses.png)

## 获取方式

合入主线的版本见 [Releases](https://github.com/rongxinzy/RongxinAI/releases)。安装或更新桌面客户端后，在通用设置中开启「显示桌面伙伴」，再选择官方形象即可。
