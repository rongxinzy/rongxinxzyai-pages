# DESIGN.md — 知远官网视觉体系

方向：云海之上的工作台。白色主题 + Aceternity 组件语法的浅色翻译。用户钉死，见 `.impeccable/surfaces/src-editorial-site-tsx.md` 方向契约。

## 签名元素

CloudShader（`src/effects/CloudShader.tsx`）：零依赖原生 WebGL 云层 shader，铺满首页与企业页首屏。白云慢速漂移，底部渐隐入纯白。DPR ≤2，渲染缓冲上限 1920×1080（低频内容放大不可辨）；滚出视口或切后台即暂停，prefers-reduced-motion 只画一帧静态。

## Token（`src/editorial/site.css` `@theme`）

| Token | 值 | 用途 |
|---|---|---|
| ground | `#ffffff` | 主地面 |
| mist | `#f8fafc` | 分区交替 |
| ink | `#090d16` | 正文墨色；主行动按钮底色 |
| muted | `#525c71` | 次级文字（白底 ≥4.5:1） |
| accent | `#2563eb` | 唯一品牌色：小标签、链接、编号、图标、焦点环、进度。不作按钮底色 |
| accent-2 | `#38bdf8` | 仅作渐变末端与光束，不作文字色 |
| positive / caution | `#047857` / `#b45309` | 只表示状态（已安装、运行中 / 不含本地推理），不作装饰 |
| hairline | `rgb(15 23 42 / 0.08)` | 唯一边线，1x 屏升至 0.14 |

禁止直接写 Tailwind 色板（sky-*、emerald-*、amber-* 等）。路线图暗色模式在 `.roadmap-root` 内覆盖同名 token。

字体：Geist Variable（显示+正文）、JetBrains Mono Variable（仅代码/日志/数据/小标签）。

字号 token：`text-micro`（小于 13px 的唯一写法，11px，1x 屏 12px）、`text-caption`（13px）。不写 `text-[var(--fs-micro)]`：Tailwind v4 会把它解析成颜色。自定义字号已在 `src/lib/utils.ts` 登记给 tailwind-merge，新增字号 token 时同步登记，否则 `cn()` 会把它当颜色丢弃。

## 区块标题

`src/editorial/SectionHead.tsx` 是全站区块标题的唯一写法：品牌色短线 + mono 小标签（`text-micro`，字距 0.16em）、`clamp(30px,3.8vw,46px)` 标题（字距 `-0.03em`，行高 `1.12`）、导语（`max-w-[46ch]`）。文档与博客 h1 用同一标题阶梯。

## 版式

首页与企业页不连续使用「标题 + 三张等大卡片」。可用版式：

- 主次卡片：一张主卡（lg 7/12）配两张次卡（本地模型区）。演示读数放在主卡内，只读，不画滑块把手。
- 吸顶编号列表：左侧标题 sticky，右侧发丝线分隔的编号条目（原则区、企业能力区）。
- 丝线网格：1px 间隙拼成的 2×2 格（企业架构区）。
- 顶线分栏：无卡片的三栏，每栏一条 ink 顶线（企业边界区）。
- 索引列表：日期左栏 + 标题摘要（博客列表）。

## 组件语法（`src/effects/`）

TextGenerateEffect（首屏大标题逐词浮现）、MovingBorderButton（主 CTA 边框光束）、Showcase（第二屏客户端交互演示）、TracingBeam（企业页交付流程）、BackgroundBeams（OSS/联系区衬底）。CardSpotlight、InfiniteMovingCards、AuroraBackground、BentoGrid 已移除，需要时从 git 历史恢复。

### 客户端交互演示

- 官网外壳继续使用本站 token；iframe 内运行真实客户端 App、共享组件、主题 CSS 和动效，通过浏览器 mock bridge 替换 Electron preload。禁止重新描画客户端或给静态 DOM 补点击脚本。
- 演示使用一个 iframe，功能切换使用客户端侧栏，不增加外层场景标签页。滚动到演示窗口时自动启动客户端粒子动画，随后显示会话骨架与示例会话；不再显示开始或全屏按钮。重置恢复初始数据，加载失败可重试。
- 演示有明确的示例数据标记。安装与任务回复在浏览器内模拟，不连接模型、账户或本地文件系统。
- 案例缩略图复用客户端 WebP 与懒加载，缺失资源在构建时拦截。运行期操作失败只在外壳显示非阻断提示；启动超时保留加载并提供重试，整屏失败仅用于启动或 React 根渲染失败。
- 网页预览不提供退出登录、系统窗口控制、本地运行环境、网络访问、模型目录、开机启动、休眠、系统代理、数据库备份或桌宠设置入口。其余控件沿用客户端组件；系统操作与真实连接返回受控拒绝，不能伪造成功。模型启停、删除、重装与参数保存只改变内存数据，必须保持客户端返回结构和列表状态完整。
- 手机不压缩客户端文字，窗口内部横向滚动。窗口下方说明在桌面端使用整行可用宽度，移动端自然换行。减少动态效果时仍提供全部交互。
- 外壳文案集中在 `src/editorial/copy.ts`，客户端内部沿用客户端 i18n。原图集数据由构建脚本提取；操作结果使用正常产品文案，示例标记只放在 iframe 外。

## 规则

- BackgroundBeams 必须带遮罩，光束避开文字区。
- 一次海拔：hairline 边或柔和阴影（`0 24px 70px rgb(9 13 22 / 0.08)`）二选一，不叠加。卡片圆角 12–16px，pill 只用于小控件。
- 玻璃芯片用 `.glass-chip`（白底 0.82 + blur 16px，`@supports` 实底兜底）。
- 数字用 `.tnum`。不用文字渐变、不用 emoji 当图标（`src/editorial/icons.tsx` 1.5 stroke SVG）。
- 深色元素只出现在开源区的 ink 命令条。
- 区块容器统一 `mx-auto max-w-7xl px-6`，纵向节奏由 Home 的 `sectionPad`（`py-28 md:py-40`）单点控制。
- 文案唯一来源 `src/editorial/copy.ts`；AGENTS.md 文案与渲染密度规范适用全站。
