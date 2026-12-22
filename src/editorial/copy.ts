import type { SiteLocale } from "../shared/site-types";
// Demo-only copy. Product content and labels come from the existing client exports.
const demoZh = {
  title: '交互演示', sample: '示例数据 · 连接账号、启动机器人及访问本机资源需桌面客户端',
  desktopOnly: '当前体验仅使用示例数据。连接账号、启动机器人和访问本机资源请使用桌面客户端。',
  operationFailed: '操作未完成，请重置工作台后重试。',
  start: '开始体验', hint: '点击侧栏、搜索模型，或发送一条任务。',
  reset: '重置演示', expand: '全屏体验', collapse: '退出全屏',
  loading: '正在加载工作台…', error: '演示加载失败，请重试。', retry: '重新加载',
  slowLoading: '加载较慢，仍在等待。', runtimeIssue: '部分操作未完成，可继续使用或重置演示。',
  scenes: '选择演示场景', mobile: '左右滑动查看工作台，通过侧栏切换页面。',
  draft: '根据 sales_q3.xlsx 和 7 月以来的周报写第三季度销售分析报告，指出主要问题并给出建议，输出 Word 文档。',
  reasoning: '读取季度销售表和周报，对比分区域营收、毛利率与预算执行情况，整理报告与建议。',
  tools: ['data/sales_q3.xlsx', 'weekly-reports/', 'python analyze_q3.py --by region --compare 2025Q3', 'output/Q3-sales-report.docx'],
  report: '第三季度销售分析报告\n\n营收：4,826 万元，同比增长 9.8%。\n毛利率：31.2%，环比下降 1.4 个百分点。\n\n主要问题\n1. 华北渠道库存积压。\n2. 9 月集中促销影响毛利。\n3. 新客占比下滑。\n\n建议\n按区域跟进库存与预算执行，调整促销节奏，并持续追踪新客转化。',
};
type DemoCopy = { [Key in keyof typeof demoZh]: (typeof demoZh)[Key] extends string[] ? string[] : string };
const demoEn: DemoCopy = {
  title: 'Live demo', sample: 'Sample data · Accounts, bots and local resources require the desktop app',
  desktopOnly: 'This preview uses sample data. Use the desktop app to connect accounts, start bots, or access local resources.',
  operationFailed: 'The operation could not finish. Reset the demo and try again.',
  start: 'Explore the workspace', hint: 'Use the sidebar, search models, or send a task.',
  reset: 'Reset demo', expand: 'Enter fullscreen', collapse: 'Exit fullscreen',
  loading: 'Loading the workspace…', error: 'The demo could not load. Please retry.', retry: 'Retry',
  slowLoading: 'Loading is taking longer. Still waiting.', runtimeIssue: 'An operation could not finish. Continue or reset the demo.',
  scenes: 'Choose a demo scene', mobile: 'Swipe horizontally to explore and use the sidebar to switch pages.',
  draft: 'Write a Q3 sales analysis from sales_q3.xlsx and weekly reports since July. Identify problems, recommend actions, and produce a Word document.',
  reasoning: 'Read the sales workbook and weekly reports, compare regional revenue, margins, and budget execution, then prepare the report.',
  tools: demoZh.tools,
  report: 'Q3 Sales Analysis\n\nRevenue: CNY 48.26 million, up 9.8% year over year.\nGross margin: 31.2%, down 1.4 percentage points quarter over quarter.\n\nKey issues\n1. Excess inventory in North China.\n2. September promotions reduced margins.\n3. A declining share of new customers.\n\nRecommendations\nTrack inventory and budgets by region, adjust promotion timing, and monitor new customer conversion.',
};

export function demoCopy(locale: SiteLocale): DemoCopy { return locale === 'en' ? demoEn : demoZh; }

export const GITHUB = "https://github.com/rongxinzy/RongxinAI";
export const isEnglish = (locale: SiteLocale) => locale === "en";

type ModelCard = {
  chip: string;
  status: "installed" | "fetch";
  statusText: string;
  title: string;
  desc: string;
  specs: Array<{ key: string; value: string }>;
};

type Principle = {
  title: string;
  body: string;
  foot: string;
};

export type PetStateId = "idle" | "running" | "confirm" | "done";

export type PetCharacterCopy = {
  id:
    | "xiaoyuan"
    | "youli"
    | "tuantuan"
    | "mianmian"
    | "zhuli"
    | "yunmo"
    | "maixiao";
  name: string;
  species: string;
  origin: string;
  accessory: string;
  summary: string;
};

export type PetStateCopy = {
  id: PetStateId;
  label: string;
  bubble: string | null;
  traySuffix: string;
};

export type EditorialCopy = {
  menu: string;
  close: string;
  skip: string;
  brandSub: string;
  navWorkflow: string;
  navInference: string;
  navEnterprise: string;
  navRoadmap: string;
  navDocs: string;
  navBlog: string;
  roadmapBadge: string;
  roadmapTitle: string;
  roadmapLead: string;
  roadmapDone: string;
  roadmapActive: string;
  roadmapPlanned: string;
  roadmapProgress: string;
  roadmapStar: string;
  roadmapStarAria: string;
  roadmapStarCountAria: string;
  articleStarTitle: string;
  articleStarLead: string;
  downloadModalOverline: string;
  downloadModalTitle: string;
  downloadModalLead: string;
  downloadModalReleases: string;
  downloadModalDirectPrefix: string;
  downloadModalDirectLink: string;
  downloadModalClose: string;
  roadmapActiveSection: string;
  roadmapDeliveredSection: string;
  roadmapSwitchLabel: string;
  changelogSwitchLabel: string;
  changelogTitle: string;
  changelogLead: string;
  changelogAll: string;
  headerDownload: string;
  star: string;
  releaseStable: string;
  releaseFallback: string;
  heroBadgeSub: string;
  headlineTop: string;
  headlineAccent: string;
  heroLead: string;
  heroCtaPrimary: string;
  agplChip: string;
  heroCtaSecondary: string;
  platforms: string[];
  showcaseOverline: string;
  showcaseTitle: string;
  showcaseLead: string;
  showcaseCards: Array<{ title: string; desc: string; alt: string }>;
  petsOverline: string;
  petsTitle: string;
  petsLead: string;
  petsAssurance: string;
  petsBlogLink: string;
  petsOriginLink: string;
  petsStageMeta: string;
  petsStateLabel: string;
  petsStateHint: string;
  petsRosterLabel: string;
  petsSpecs: Array<{ key: string; value: string }>;
  petsStates: PetStateCopy[];
  petsItems: PetCharacterCopy[];
  modelsOverline: string;
  modelsTitle: string;
  modelsLead: string;
  monitorLabel: string;
  monitorValue: string;
  monitorState: string;
  modelCards: ModelCard[];
  benchLabel: string;
  benchTitle: string;
  benchNote: string;
  benchCurrent: string;
  benchMax: string;
  benchFlag: string;
  modelsNote: string;
  pillarsOverline: string;
  pillarsTitle: string;
  pillarsLead: string;
  principles: Principle[];
  downloadOverline: string;
  downloadTitle: string;
  downloadLead: string;
  downloadAssurance: string;
  sizeLabel: string;
  releases: string;
  version: string;
  loading: string;
  unavailable: string;
  noPlatform: string;
  windowsNoteTitle: string;
  windowsNote: string;
  windowsGuide: string;
  signingNote: string;
  ossOverline: string;
  ossTitle: string;
  ossBody: string;
  cloneCommand: string;
  copyCommand: string;
  copiedCommand: string;
  copyFailedCommand: string;
  ossStar: string;
  footerBrand: string;
  footerRelease: string;
  footerPlatforms: string;
  footerColumns: Array<{ title: string; links: Array<{ label: string; href: string }> }>;
  footerLegal: string[];
  footerBoundary: string;
  copyright: string;
  enterpriseBadge: string;
  enterpriseTitle: string[];
  enterpriseStatus: string;
  enterpriseVisionOverline: string;
  enterpriseVisionTitle: string;
  enterpriseVisionBody: string;
  enterpriseAudienceTitle: string;
  enterpriseAudienceBody: string;
  enterpriseCapabilitiesOverline: string;
  enterpriseCapabilitiesLead: string;
  enterpriseBenefitsTitle: string;
  enterpriseBenefits: Array<{ title: string; body: string }>;
  enterpriseScenariosOverline: string;
  enterpriseScenariosTitle: string;
  enterpriseScenariosLead: string;
  enterpriseScenarios: Array<{
    kicker: string;
    title: string;
    body: string;
    outcome: string;
  }>;
  enterpriseArchOverline: string;
  enterpriseArchTitle: string;
  enterpriseArchLead: string;
  enterpriseArchSpecs: Array<{ badge: string; title: string; body: string }>;
  enterpriseArchNote: string;
  enterpriseDocsAction: string;
  enterpriseDocsHref: string;
  architectureLead: string;
  enterpriseLead: string;
  contactAction: string;
  scope: string;
  architectureTitle: string;
  architecture: Array<{ title: string; items: string }>;
  deliveryOverline: string;
  deliveryTitle: string;
  delivery: Array<{ title: string; body: string }>;
  comparisonOverline: string;
  comparisonTitle: string;
  comparisonHint: string;
  headers: string[];
  comparison: string[][];
  contactOverline: string;
  contactTitle: string;
  contactBody: string;
  qr: string[];
};

const DOC_BASE = "/docs/";

export const COPY: Record<SiteLocale, EditorialCopy> = {
  "zh-CN": {
    menu: "导航菜单",
    close: "关闭菜单",
    skip: "跳到正文",
    brandSub: "AI 工作台",
    navWorkflow: "功能",
    navInference: "本地模型",
    navEnterprise: "企业服务",
    navRoadmap: "路线图",
    navDocs: "文档",
    navBlog: "博客",
    roadmapBadge: "DESKTOP · OPEN SOURCE",
    roadmapTitle: "桌面版路线图",
    roadmapLead: "开源桌面应用的阶段规划与推进状态。每项规划关联对应 Pull Request 或 Issue。",
    roadmapDone: "已完成",
    roadmapActive: "进行中",
    roadmapPlanned: "计划中",
    roadmapProgress: "已完成条目",
    roadmapStar: "在 GitHub 上 Star",
    roadmapStarAria: "在 GitHub 上给 RongxinAI 加 Star",
    roadmapStarCountAria: "在 GitHub 上给 RongxinAI 加 Star，当前 {count} 个",
    articleStarTitle: "知远桌面版已在 GitHub 开源",
    articleStarLead: "给仓库加 Star，关注后续版本发布与路线图进展。",
    downloadModalOverline: "开始下载",
    downloadModalTitle: "安装包已开始下载",
    downloadModalLead:
      "安装包正通过浏览器下载。你可以在 GitHub 上给仓库加 Star，或前往 Releases 查看完整版本记录与校验信息。",
    downloadModalReleases: "查看 GitHub Releases",
    downloadModalDirectPrefix: "如未自动开始，可",
    downloadModalDirectLink: "直接下载安装包",
    downloadModalClose: "关闭弹窗",
    roadmapActiveSection: "推进中",
    roadmapDeliveredSection: "已交付基石",
    roadmapSwitchLabel: "路线图",
    changelogSwitchLabel: "更新日志",
    changelogTitle: "桌面版更新日志",
    changelogLead: "按日期与模块整理的已合并变更记录，每条对应一个 Pull Request。",
    changelogAll: "全部模块",
    headerDownload: "免费下载",
    star: "Star",
    releaseStable: "稳定版",
    releaseFallback: "知远",
    heroBadgeSub: "本地优先的开源桌面 AI 工作台",
    headlineTop: "你的电脑，",
    headlineAccent: "就是 AI 工作台。",
    heroLead:
      "在一个窗口处理文档、表格与代码。本地优先，自带 DeepSeek、OpenAI、Anthropic、OpenRouter 或任意兼容 OpenAI 接口的 API Key，或在 Windows x64 CUDA 版运行本地 GGUF 模型。macOS 与 Windows 轻量版使用云端接口，本地推理不出本机。",
    heroCtaPrimary: "免费下载",
    agplChip: "AGPL-3.0",
    heroCtaSecondary: "查看界面",
    platforms: [
      "macOS · Apple Silicon / Intel",
      "Windows · x64",
    ],
    showcaseOverline: "DESKTOP WORKBENCH",
    showcaseTitle: "在一个工作区完成拆解、执行与交付。",
    showcaseLead:
      "左侧栏切换会话、本地模型与技能。Windows x64 CUDA 版可在模型库下载 GGUF 本地推理，桌面伙伴可在通用设置按需开启。",
    showcaseCards: [
      {
        title: "任务对话",
        desc: "输入目标与参考资料，知远拆解步骤并依次调用工具，过程、参数与产出留在同一会话。",
        alt: "任务对话界面，展示多步骤任务执行记录",
      },
      {
        title: "模型库",
        desc: "界面内搜索、下载并加载 GGUF 模型，后台自动管理推理服务，无需命令行。",
        alt: "模型库界面，列出可下载的本地模型",
      },
      {
        title: "专家与技能",
        desc: "将周报、数据清洗、代码审查等固定流程封装为技能，按任务调用。",
        alt: "专家与技能页面，列出可安装的技能模块",
      },
      {
        title: "本机工作区",
        desc: "仅读写授权目录，结果直接写回本地文件夹。",
        alt: "工作台主界面与任务输入区",
      },
      {
        title: "桌面伙伴",
        desc: "可选角色只读显示任务状态，默认关闭，通用设置提供七种形象。",
        alt: "通用设置中的桌面伙伴与官方形象选择",
      },
    ],
    petsOverline: "DESKTOP PETS",
    petsTitle: "可选桌面宠物",
    petsLead:
      "七只停在屏幕一角的小宠物，随任务进度切换状态。默认关闭，在通用设置开启。",
    petsAssurance: "默认关闭 · 随任务进度切换状态",
    petsBlogLink: "查看七只宠物",
    petsOriginLink: "定位与边界",
    petsStageMeta: "192 × 192 PX · 12 姿态",
    petsStateLabel: "任务状态",
    petsStateHint: "切换状态，预览气泡与托盘文案。",
    petsRosterLabel: "选择桌面宠物",
    petsSpecs: [
      { key: "默认状态", value: "关闭，支持免打扰与全屏隐藏" },
      { key: "运行方式", value: "仅展示任务状态，不调用模型" },
      { key: "设置路径", value: "设置 → 通用 → 桌面宠物" },
    ],
    petsStates: [
      { id: "idle", label: "待机", bubble: null, traySuffix: "随时待命" },
      { id: "running", label: "处理中", bubble: "处理中", traySuffix: "正在处理任务" },
      { id: "confirm", label: "待确认", bubble: "需要确认", traySuffix: "等待你确认" },
      { id: "done", label: "已完成", bubble: "已完成", traySuffix: "任务已完成" },
    ],
    petsItems: [
      {
        id: "xiaoyuan",
        name: "小远",
        species: "雪鸮",
        origin: "原有形象",
        accessory: "蓝紫色围巾",
        summary: "首发白色雪鸮，待机沿屏边漫游。",
      },
      {
        id: "youli",
        name: "游栗",
        species: "赤狐",
        origin: "新增形象",
        accessory: "深蓝三角巾",
        summary: "12 组姿态，切换宠物时保留当前任务提醒。",
      },
      {
        id: "tuantuan",
        name: "团团",
        species: "海獭",
        origin: "新增形象",
        accessory: "青绿色领巾",
        summary: "透明区域穿透点击，置顶不遮挡其他窗口。",
      },
      {
        id: "mianmian",
        name: "绵绵",
        species: "垂耳兔",
        origin: "新增形象",
        accessory: "灰绿色领巾",
        summary: "空闲播放伸展与小憩，开启减少动态效果时自动停用。",
      },
      {
        id: "zhuli",
        name: "竹栗",
        species: "小熊猫",
        origin: "新增形象",
        accessory: "姜黄色领巾",
        summary: "待确认与报错气泡优先显示，不被空闲动画覆盖。",
      },
      {
        id: "yunmo",
        name: "云墨",
        species: "幼龙",
        origin: "新增形象",
        accessory: "暖黄色领巾",
        summary: "右键唤出菜单，查看待办、回角落或收起宠物。",
      },
      {
        id: "maixiao",
        name: "麦小",
        species: "柯基",
        origin: "新增形象",
        accessory: "灰青色领巾",
        summary: "记住上次位置，锁屏或休眠时自动隐藏。",
      },
    ],
    modelsOverline: "LOCAL INFERENCE · POWERED BY LLAMA.CPP",
    modelsTitle: "在本机运行开源模型。",
    modelsLead:
      "Windows x64 CUDA 版内置 llama.cpp，自动管理模型下载、加载与启停，需兼容 NVIDIA 显卡与驱动。可运行规模取决于本机显存与内存。",
    monitorLabel: "显存 / 内存占用",
    monitorValue: "36.4 GB / 64 GB",
    monitorState: "运行中",
    modelCards: [
      {
        chip: "Qwen4 35B-A3B",
        status: "installed",
        statusText: "已安装",
        title: "通用写作、代码与工具调用",
        desc: "稀疏 MoE，每次激活 3B 参数。适合长文档、代码分析与多步工具调用。",
        specs: [
          { key: "量化", value: "GGUF Q4_K_M / Q8_0" },
          { key: "上下文", value: "128K tokens" },
          { key: "显存 / 内存", value: "Q4 需 ≥ 36 GB" },
        ],
      },
      {
        chip: "Gemma 4 26B-A4B",
        status: "fetch",
        statusText: "可下载",
        title: "多模态视觉与文档识别",
        desc: "视觉语言 MoE，每次激活 4B 参数，配 mmproj 权重，适合截图与文档识别。",
        specs: [
          { key: "量化", value: "Q4_K_M / Q4_0" },
          { key: "上下文", value: "128K tokens" },
          { key: "显存 / 内存", value: "Q4 需 ≥ 18 GB" },
        ],
      },
      {
        chip: "MiniCPM5 15B-A2.5B",
        status: "fetch",
        statusText: "可下载",
        title: "单卡高速推理与日常辅助",
        desc: "轻量 MoE，每次激活 2.5B 参数，16 GB 显存或统一内存即可运行。",
        specs: [
          { key: "量化", value: "Q4_K_M / Q8_0" },
          { key: "上下文", value: "64K tokens" },
          { key: "显存 / 内存", value: "Q4 需 ≥ 12 GB" },
        ],
      },
    ],
    benchLabel: "参数设置",
    benchTitle: "上下文长度",
    benchNote: "按任务调节上下文，窗口越大显存占用越高。",
    benchCurrent: "当前：32,768 tokens",
    benchMax: "模型上限：最高 128K",
    benchFlag: "GPU 加速已开启",
    modelsNote:
      "推理速度取决于显卡、内存带宽与量化精度。库内另含 Qwen3 4B / 8B 等 8 GB 级模型。当前官方安装包仅 Windows x64 CUDA 版内置本地推理（无 CPU 回退）；macOS 安装包与 Windows 轻量版不含本地推理。macOS Metal 本地推理、Windows CPU 及 Linux 构建属源码构建或路线图项。",
    pillarsOverline: "PRIVACY & CONTROL",
    pillarsTitle: "数据位置与执行边界可控。",
    pillarsLead:
      "限定文件读写目录，按任务切换本地或云端模型，执行前核对工具参数。",
    principles: [
      {
        title: "本地优先，数据留在本机",
        body: "会话、索引与配置默认保存在本机，仅读写明确授权的文件夹。",
        foot: "Windows CUDA 版支持离线本地推理",
      },
      {
        title: "自带 API Key 或本地模型",
        body: "自带 DeepSeek、OpenAI、Anthropic、OpenRouter 或任意兼容 OpenAI 接口的 API Key；需离线运行时，在 Windows x64 CUDA 版加载本地 GGUF 模型。",
        foot: "API 密钥加密存储于本机",
      },
      {
        title: "调用参数可见，操作留痕",
        body: "运行代码、抓取网页或写文件前展示具体参数，自动化脚本在沙箱内执行。",
        foot: "完整操作日志可逐条回查",
      },
    ],
    downloadOverline: "DOWNLOAD",
    downloadTitle: "下载知远",
    downloadLead: "按系统选择安装包，接入自带 API Key 或配置本地 GGUF 模型后开始使用。",
    downloadAssurance: "Certum 与 Apple 代码签名 · SHA-256 校验",
    sizeLabel: "大小",
    releases: "版本记录",
    version: "稳定版",
    loading: "正在获取版本信息…",
    unavailable: "未能获取版本信息。请刷新页面，或前往 GitHub Releases 下载。",
    noPlatform: "当前版本未提供该平台安装包。",
    windowsNoteTitle: "Windows 版本说明：",
    windowsNote:
      "轻量版不含本地推理，体积较小。CUDA 版内置 NVIDIA CUDA 本地推理，需兼容显卡与驱动，不提供 CPU 回退。本机运行 GGUF 需选 CUDA 版，两版均支持离线安装。",
    windowsGuide: "查看 Windows 安装指南",
    signingNote:
      "Windows 经 Certum 签名，macOS 签名版通过 Apple 公证。更新清单附签名与 SHA-256 校验值。",
    ossOverline: "OPEN SOURCE · AGPL-3.0",
    ossTitle: "核心代码开源，可检视、可构建。",
    ossBody:
      "工作流编排、界面与本地模型管理代码托管于 GitHub，以 AGPL-3.0 发布，支持自行构建或提交 PR 参与。",
    cloneCommand: "git clone --depth 1 https://github.com/rongxinzy/RongxinAI.git",
    copyCommand: "复制命令",
    copiedCommand: "已复制",
    copyFailedCommand: "复制失败，请手动复制命令。",
    ossStar: "在 GitHub 上 Star",
    footerBrand:
      "本地优先的开源桌面 AI 工作台，支持自带 API Key 与多步骤本机任务；Windows x64 CUDA 版内置 llama.cpp 本地推理。",
    footerRelease: "稳定版",
    footerPlatforms: "macOS / Windows",
    footerColumns: [
      {
        title: "产品",
        links: [
          { label: "下载", href: "/#download" },
          { label: "产品界面", href: "/#workbench" },
          { label: "企业服务", href: "/enterprise/" },
          { label: "路线图", href: "/roadmap/" },
          { label: "更新日志", href: "/changelog/" },
          { label: "博客", href: "/blog/" },
          { label: "版本记录", href: `${GITHUB}/releases` },
        ],
      },
      {
        title: "技术",
        links: [
          { label: "使用文档", href: DOC_BASE },
          { label: "本地模型指南", href: `${DOC_BASE}guide/model/local` },
          { label: "源代码", href: GITHUB },
          { label: "贡献指南", href: `${DOC_BASE}developer/contributing` },
          { label: "开源协议", href: `${GITHUB}/blob/main/LICENSE` },
        ],
      },
      {
        title: "支持",
        links: [
          { label: "常见问题", href: `${DOC_BASE}faq/` },
          { label: "安装说明", href: `${DOC_BASE}faq/install` },
          { label: "隐私说明", href: `${DOC_BASE}faq/privacy` },
          { label: "问题反馈", href: `${GITHUB}/issues` },
        ],
      },
    ],
    footerLegal: ["AGPL-3.0 开源协议", "版本记录", "隐私说明"],
    footerBoundary: `${DOC_BASE}faq/privacy`,
    copyright: "© 2026 北京容芯致远科技有限公司",
    enterpriseBadge: "ZHIYUAN ENTERPRISE",
    enterpriseTitle: ["AI Native", "经营底座"],
    enterpriseLead:
      "企业级数字员工运行与治理平台。将自然语言交办转化为可追踪、可验收的业务交付。",
    enterpriseStatus:
      "支持 Kubernetes 私有化与离线内网交付。接入范围与验收标准按场景在评估阶段确认。",
    enterpriseVisionOverline: "AI NATIVE",
    enterpriseVisionTitle: "受治理的组织上下文与人机协作",
    enterpriseVisionBody:
      "员工用自然语言交办，个人搭档持续跟进并协调授权数字员工与同事。经确认的交付与决议在权限边界内沉淀为可溯源的组织上下文，按场景渐进落地，不要求先改组织架构。",
    enterpriseAudienceTitle: "为谁而做",
    enterpriseAudienceBody:
      "对权限隔离、内网部署与合规审计有明确要求的组织。通常从财务汇总、项目跟进、制度咨询或 IT 巡检等边界清晰的岗位试点切入。",
    enterpriseCapabilitiesOverline: "CAPABILITIES",
    enterpriseCapabilitiesLead:
      "从岗位配属到权限审计，四层能力覆盖完整交付闭环。",
    enterpriseBenefitsTitle: "核心能力体系",
    enterpriseBenefits: [
      {
        title: "岗位数字员工与个人搭档",
        body: "数字员工按岗位配属知识库、连接器与工具，经验可交接。个人搭档归属企业账号，在独立工作区承接跨日任务与协作。",
      },
      {
        title: "自然交办与持久任务闭环",
        body: "识别目标、责任人与截止时间，支持单次与周期调度。打通工作台、邮箱、授权群聊与语音，成果回送原对话并支持退回修订。",
      },
      {
        title: "企业连接器与资产纳管",
        body: "接入企业知识库 WeKnora、业务 API 与 MCP 工具。受控纳管 SSH 服务器，定期巡检日志，区分只读查询与变更审批。",
      },
      {
        title: "权限隔离、审批与全链路审计",
        body: "按原请求者身份与数据范围校验权限，跨人委托不提权。敏感外发与系统变更经对话内审批，全程记录审计日志。",
      },
    ],
    enterpriseScenariosOverline: "SCENARIOS",
    enterpriseScenariosTitle: "典型企业应用场景",
    enterpriseScenariosLead:
      "切入职责明确的高频岗位，以可检查的业务产物验收。",
    enterpriseScenarios: [
      {
        kicker: "跨部门协同 · 财务 / 经营管理",
        title: "预算汇总与事项催办",
        body: "按确认口径拆分各部门待办，经消息与邮件收集材料、核对差异，逾期按规则提醒与升级。",
        outcome: "交付物：预算汇总表 + 未确认缺口清单",
      },
      {
        kicker: "团队交付 · 项目 / 业务推进",
        title: "项目跟进与成果审阅",
        body: "在授权群与协作空间跟踪任务、责任人与截止时间，定期汇总阻塞，对话内审阅或退回修订。",
        outcome: "交付物：实时进展视图 + 可追溯版本记录",
      },
      {
        kicker: "技术保障 · IT / 运维支持",
        title: "服务器巡检与受控运维",
        body: "定期巡检纳管 SSH 资产状态与配置，分析异常日志并通知负责人，变更经审批后执行留痕。",
        outcome: "交付物：周期巡检报告 + 审批留痕变更记录",
      },
    ],
    enterpriseArchOverline: "CLOUD-NATIVE ARCHITECTURE",
    enterpriseArchTitle: "云原生架构与私有化交付",
    enterpriseArchLead:
      "Kubernetes 声明式编排、控数分离与隔离沙箱，适配企业内网与安全评审。",
    enterpriseArchSpecs: [
      {
        badge: "K8S + HELM",
        title: "声明式编排与离线交付",
        body: "全栈收编于 zhiyuan-stack Helm 伞图，由 de-operator 调和。提供离线镜像包导入私有 Harbor，支持无公网运行。",
      },
      {
        badge: "ZERO-SECRET EDGE",
        title: "控制面与数据面分离",
        body: "AEP 管理身份与授权。模型请求经网关服务端注入凭证，密钥不下发至运行时或客户端，支持商用与私有模型路由。",
      },
      {
        badge: "ISOLATED RUNTIME",
        title: "统一运行时与硬隔离沙箱",
        body: "pi-durable 运行时双模承载个人与企业场景。工作区支持容器与 Firecracker microVM 隔离，代码与文档走独立沙箱网关。",
      },
      {
        badge: "AUDIT & DECOUPLED STATE",
        title: "状态分层解耦与合规审计",
        body: "会话、记忆、知识库与工作区磁盘相互隔离，私聊默认不入公共库。统一输出身份、委托、审批与模型调用审计。",
      },
    ],
    enterpriseArchNote:
      "部署拓扑、离线镜像清单、模型网关与隔离配置在方案评审阶段按集群条件确认。",
    enterpriseDocsAction: "阅读企业版产品说明",
    enterpriseDocsHref: "/docs/guide/what-is-zhiyuan",
    contactAction: "讨论企业试点",
    scope: "功能状态、部署方式与验收标准在评估阶段确认，交付以合同为准。",
    architectureTitle: "治理边界与原则",
    architectureLead:
      "数字员工、个人搭档与人类负责人分责运行。权限默认拒绝，不因接入组织上下文扩大可见范围。",
    architecture: [
      { title: "逻辑统一、执行分责", items: "数字员工按岗位配属 · 个人搭档归属单账号 · 每项任务唯一承接主体" },
      { title: "按请求者裁剪视野", items: "服务端校验原请求者范围 · 委托不提权 · 敏感外发与变更未经批准不执行" },
      { title: "私域隔离、正式产物入脑", items: "私聊与草稿默认不入公共库 · 仅正式交付沉淀 · 事实来源与模型记忆分离" },
    ],
    deliveryOverline: "LANDING",
    deliveryTitle: "怎么落地",
    delivery: [
      {
        title: "岗位梳理与内网演示",
        body: "隔离环境演示工作台与后台，确认试点岗位、任务边界与验收标准。",
      },
      {
        title: "能力接入与权限配置",
        body: "部署私有环境，接入组织架构、模型、知识库与连接器，配置最小权限与审批。",
      },
      {
        title: "真实场景试运行",
        body: "在选定部门用真实任务验证交付质量、权限拦截与异常处理，逐项核对清单。",
      },
      {
        title: "持续运营与范围扩展",
        body: "按完成时长、转述次数与验收率迭代配置，验收通过后再扩展岗位。",
      },
    ],
    comparisonOverline: "OPEN DESKTOP & ENTERPRISE",
    comparisonTitle: "开源桌面与企业版",
    comparisonHint: "左右滑动查看对比",
    headers: ["维度", "开源桌面版", "知远企业版"],
    comparison: [
      ["定位", "个人本机开源工作台", "企业级数字员工运行与治理平台"],
      ["使用入口", "macOS / Windows 桌面应用", "Web 工作台、管理后台、企业邮箱与 IM"],
      ["部署与运行", "本机安装，Windows CUDA 版内置本地 GGUF 推理", "K8s 私有化或离线部署，多模型统一路由"],
      ["身份与权限", "用户自配模型、工具与授权目录", "企业身份、请求者范围校验、对话审批与审计"],
      ["知识与资产", "本地文件夹与个人 MCP 工具", "WeKnora 知识库、业务连接器与 SSH 资产纳管"],
      ["起步方式", "官网下载安装，按文档配置", "需求评估、内网演示、岗位试点、分阶段交付"],
    ],
    contactOverline: "CONTACT",
    contactTitle: "确定第一个试点场景",
    contactBody:
      "告知试点部门、典型任务、人数与待接入系统，我们据此评估部署条件与交付范围。",
    qr: ["用户社区", "官方公众号"],
  },

  en: {
    menu: "Navigation menu",
    close: "Close menu",
    skip: "Skip to content",
    brandSub: "Seriya · Powered by RongxinAI",
    navWorkflow: "Features",
    navInference: "Local models",
    navEnterprise: "For teams",
    navRoadmap: "Roadmap",
    navDocs: "Docs",
    navBlog: "Blog",
    roadmapBadge: "DESKTOP · OPEN SOURCE",
    roadmapTitle: "Desktop roadmap",
    roadmapLead: "Active tracks and delivered milestones for the open-source desktop app. Each item links to its pull request or issue.",
    roadmapDone: "Done",
    roadmapActive: "In progress",
    roadmapPlanned: "Planned",
    roadmapProgress: "Items done",
    roadmapStar: "Star on GitHub",
    roadmapStarAria: "Star RongxinAI on GitHub",
    roadmapStarCountAria: "Star RongxinAI on GitHub, {count} stars",
    articleStarTitle: "Seriya Desktop is open source on GitHub",
    articleStarLead:
      "Star the repository to follow upcoming releases and roadmap updates.",
    downloadModalOverline: "DOWNLOAD STARTED",
    downloadModalTitle: "Your download has started",
    downloadModalLead:
      "The installer is downloading in your browser. Star the repository on GitHub to follow releases, or inspect release notes and checksums on GitHub Releases.",
    downloadModalReleases: "View GitHub Releases",
    downloadModalDirectPrefix: "If the download did not start, ",
    downloadModalDirectLink: "download directly",
    downloadModalClose: "Close dialog",
    roadmapActiveSection: "Active & planned",
    roadmapDeliveredSection: "Delivered foundation",
    roadmapSwitchLabel: "Roadmap",
    changelogSwitchLabel: "Changelog",
    changelogTitle: "Desktop changelog",
    changelogLead: "Merged changes grouped by date and area. Each entry links to its pull request.",
    changelogAll: "All areas",
    headerDownload: "Download",
    star: "Star",
    releaseStable: "stable",
    releaseFallback: "Seriya",
    heroBadgeSub: "Powered by open-source RongxinAI (ZhiYuan Agent)",
    headlineTop: "Your desktop,",
    headlineAccent: "with an intelligent companion.",
    heroLead:
      "Seriya, powered by open-source RongxinAI (ZhiYuan Agent). A local-first desktop AI agent for reports, spreadsheets, and code. Bring your own API key (DeepSeek, OpenAI, Anthropic, OpenRouter, or any OpenAI-compatible API) on macOS and Windows Lite, or run local GGUF models on Windows CUDA.",
    heroCtaPrimary: "Download for free",
    agplChip: "AGPL-3.0",
    heroCtaSecondary: "Product tour",
    platforms: [
      "macOS · Apple Silicon / Intel",
      "Windows · x64",
    ],
    showcaseOverline: "LOCAL-FIRST DESKTOP",
    showcaseTitle: "From task breakdown to file delivery in one workspace.",
    showcaseLead:
      "Switch sessions, models, and skills from the sidebar. On Windows x64 CUDA, download GGUF weights for local inference; enable optional desktop companions under General settings.",
    showcaseCards: [
      {
        title: "Task chat",
        desc: "Give a goal and reference files. Seriya breaks down steps, calls tools in order, and keeps every argument and output in one thread.",
        alt: "Task chat view showing multi-step task execution",
      },
      {
        title: "Model library",
        desc: "Search, download, and load GGUF models in the UI. Seriya manages the inference server automatically.",
        alt: "Model library listing downloadable local models",
      },
      {
        title: "Experts & skills",
        desc: "Save recurring flows—weekly reports, data cleanup, code review—as reusable skills invoked per task.",
        alt: "Experts and skills view listing installable skill modules",
      },
      {
        title: "Local workspace",
        desc: "Reads and writes only in authorized folders, saving outputs straight to disk.",
        alt: "Main desktop window and task input area",
      },
      {
        title: "Desktop companion",
        desc: "Optional read-only status character, off by default. Seven scarf companions available in General settings.",
        alt: "General settings for the desktop companion and appearance picker",
      },
    ],
    petsOverline: "DESKTOP PETS",
    petsTitle: "Optional desktop pets",
    petsLead:
      "Seven small pets for the corner of your screen that reflect task progress. Off by default in General settings.",
    petsAssurance: "Off by default · Reflects task progress",
    petsBlogLink: "Meet all seven",
    petsOriginLink: "Design notes (ZH)",
    petsStageMeta: "192 × 192 PX · 12 POSES",
    petsStateLabel: "Task status",
    petsStateHint: "Switch states to preview bubble and tray updates.",
    petsRosterLabel: "Select a desktop pet",
    petsSpecs: [
      { key: "Default", value: "Off; supports DND and fullscreen hide" },
      { key: "Behavior", value: "Reflects task status with zero model calls" },
      { key: "Location", value: "Settings → General → Desktop pets" },
    ],
    petsStates: [
      { id: "idle", label: "Idle", bubble: null, traySuffix: "Standing by" },
      { id: "running", label: "Running", bubble: "Working", traySuffix: "Working on a task" },
      { id: "confirm", label: "Approval", bubble: "Needs approval", traySuffix: "Waiting for approval" },
      { id: "done", label: "Done", bubble: "Completed", traySuffix: "Task completed" },
    ],
    petsItems: [
      {
        id: "xiaoyuan",
        name: "Xiaoyuan",
        species: "Snowy Owl",
        origin: "Original",
        accessory: "Indigo scarf",
        summary: "Lead snowy owl that roams screen edges while idle.",
      },
      {
        id: "youli",
        name: "Youli",
        species: "Red Fox",
        origin: "Added",
        accessory: "Navy kerchief",
        summary: "12 poses; switching pets keeps active task alerts intact.",
      },
      {
        id: "tuantuan",
        name: "Tuantuan",
        species: "Sea Otter",
        origin: "Added",
        accessory: "Teal kerchief",
        summary: "Transparent areas pass clicks through without blocking windows.",
      },
      {
        id: "mianmian",
        name: "Mianmian",
        species: "Lop Rabbit",
        origin: "Added",
        accessory: "Sage kerchief",
        summary: "Plays stretch and nap idle loops; pauses under reduced motion.",
      },
      {
        id: "zhuli",
        name: "Zhuli",
        species: "Red Panda",
        origin: "Added",
        accessory: "Ochre kerchief",
        summary: "Approval and error bubbles take priority over idle motion.",
      },
      {
        id: "yunmo",
        name: "Yunmo",
        species: "Baby Dragon",
        origin: "Added",
        accessory: "Amber kerchief",
        summary: "Right-click to view tasks, return to corner, or hide.",
      },
      {
        id: "maixiao",
        name: "Maixiao",
        species: "Corgi",
        origin: "Added",
        accessory: "Slate-teal kerchief",
        summary: "Remembers its last position and hides on lock or sleep.",
      },
    ],
    modelsOverline: "LOCAL INFERENCE · POWERED BY LLAMA.CPP",
    modelsTitle: "Run open models on your machine.",
    modelsLead:
      "The Windows x64 CUDA installer bundles llama.cpp to manage downloads, loading, and server lifecycle (NVIDIA GPU required, no CPU fallback). Usable model sizes depend on your VRAM and RAM.",
    monitorLabel: "Memory in use",
    monitorValue: "36.4 GB / 64 GB",
    monitorState: "Running",
    modelCards: [
      {
        chip: "Qwen4 35B-A3B",
        status: "installed",
        statusText: "Installed",
        title: "Writing, code and tool calling",
        desc: "Sparse MoE activating 3B parameters per token. Built for long documents, code analysis, and tool calling.",
        specs: [
          { key: "Quant", value: "GGUF Q4_K_M / Q8_0" },
          { key: "Context", value: "128K tokens" },
          { key: "Memory", value: "≥ 36 GB for Q4" },
        ],
      },
      {
        chip: "Gemma 4 26B-A4B",
        status: "fetch",
        statusText: "Available",
        title: "Multimodal vision and OCR",
        desc: "Vision-language MoE activating 4B parameters with mmproj weights for screenshot and document OCR.",
        specs: [
          { key: "Quant", value: "Q4_K_M / Q4_0" },
          { key: "Context", value: "128K tokens" },
          { key: "Memory", value: "≥ 18 GB for Q4" },
        ],
      },
      {
        chip: "MiniCPM5 15B-A2.5B",
        status: "fetch",
        statusText: "Available",
        title: "Single-GPU daily inference",
        desc: "Compact MoE activating 2.5B parameters. Runs on 16 GB VRAM or unified memory for daily tasks.",
        specs: [
          { key: "Quant", value: "Q4_K_M / Q8_0" },
          { key: "Context", value: "64K tokens" },
          { key: "Memory", value: "≥ 12 GB for Q4" },
        ],
      },
    ],
    benchLabel: "Settings",
    benchTitle: "Context length",
    benchNote: "Adjust per task. Larger windows use more memory.",
    benchCurrent: "Current: 32,768 tokens",
    benchMax: "Model max: up to 128K",
    benchFlag: "GPU offload enabled",
    modelsNote:
      "Speed depends on hardware, bandwidth, and quantization. The library also includes 8 GB-class models such as Qwen3 4B and 8B. Among shipped installers, only Windows x64 CUDA bundles local inference (NVIDIA GPU required, no CPU fallback); macOS .pkg and Windows Lite exclude local inference. macOS Metal local inference, Windows CPU, and Linux builds are source-build or roadmap items.",
    pillarsOverline: "PRIVACY & CONTROL",
    pillarsTitle: "Control over files, models and execution.",
    pillarsLead:
      "Scope directory access, pick local or cloud models per task, and review tool arguments before execution.",
    principles: [
      {
        title: "Local-first, stored on device",
        body: "Sessions, indexes, and settings stay on your machine. Access is limited to explicitly authorized folders.",
        foot: "Offline local inference on Windows CUDA",
      },
      {
        title: "Bring your own API key or local models",
        body: "Connect DeepSeek, OpenAI, Anthropic, OpenRouter, or any OpenAI-compatible API. For offline inference, run local GGUF models on Windows x64 CUDA.",
        foot: "API keys encrypted on disk",
      },
      {
        title: "Visible parameters and audit log",
        body: "Tool parameters are shown before running code, fetching pages, or writing files. Scripts execute in a sandbox.",
        foot: "Full operation log for inspection",
      },
    ],
    downloadOverline: "DOWNLOAD",
    downloadTitle: "Download Seriya",
    downloadLead:
      "Pick your OS installer, add your own API key or load a local GGUF model, and start.",
    downloadAssurance: "Certum & Apple code-signed · SHA-256 verified",
    sizeLabel: "Size",
    releases: "Release notes",
    version: "Stable",
    loading: "Loading release info…",
    unavailable: "Unable to load release info. Refresh the page or download from GitHub Releases.",
    noPlatform: "No installer for this platform in the current release.",
    windowsNoteTitle: "Windows editions: ",
    windowsNote:
      "Lite has no local inference and is smaller. CUDA bundles NVIDIA CUDA local inference; it requires a compatible GPU and driver and does not fall back to CPU. Choose CUDA to run GGUF models locally. Both install offline.",
    windowsGuide: "Windows setup guide",
    signingNote:
      "Windows installers are Certum code-signed; signed macOS builds are Apple-notarized. Update manifests include signatures and SHA-256 checksums.",
    ossOverline: "OPEN SOURCE · AGPL-3.0",
    ossTitle: "Core source code open for inspection and builds.",
    ossBody:
      "Workflow orchestration, task UI, and local model management live on GitHub under AGPL-3.0. Clone to build from source or contribute via PRs.",
    cloneCommand: "git clone --depth 1 https://github.com/rongxinzy/RongxinAI.git",
    copyCommand: "Copy",
    copiedCommand: "Copied",
    copyFailedCommand: "Copy failed. Select and copy the command manually.",
    ossStar: "Star on GitHub",
    footerBrand:
      "Seriya, powered by open-source RongxinAI (ZhiYuan Agent). Local-first desktop AI agent for files and multi-step tasks; supports BYOK cloud APIs and bundled llama.cpp GGUF inference on Windows CUDA.",
    footerRelease: "Stable",
    footerPlatforms: "macOS / Windows",
    footerColumns: [
      {
        title: "Product",
        links: [
          { label: "Download", href: "/en/#download" },
          { label: "Product tour", href: "/en/#workbench" },
          { label: "For teams", href: "/en/enterprise/" },
          { label: "Roadmap", href: "/en/roadmap/" },
          { label: "Changelog", href: "/en/changelog/" },
          { label: "Blog", href: "/en/blog/" },
          { label: "Release notes", href: `${GITHUB}/releases` },
        ],
      },
      {
        title: "Technology",
        links: [
          { label: "Docs", href: "/en/docs/" },
          { label: "Local model guide", href: "/en/docs/guide/model/local/" },
          { label: "Source code", href: GITHUB },
          { label: "Contributing", href: "/en/docs/developer/contributing/" },
          { label: "License", href: `${GITHUB}/blob/main/LICENSE` },
        ],
      },
      {
        title: "Support",
        links: [
          { label: "FAQ", href: "/en/docs/faq/" },
          { label: "Installation", href: "/en/docs/faq/install/" },
          { label: "Privacy", href: "/en/docs/faq/privacy/" },
          { label: "Issue tracker", href: `${GITHUB}/issues` },
        ],
      },
    ],
    footerLegal: ["AGPL-3.0 License", "Release notes", "Privacy"],
    footerBoundary: "/en/docs/faq/privacy/",
    copyright: "© 2026 Beijing Rongxin Zhiyuan Technology Co., Ltd.",
    enterpriseBadge: "SERIYA ENTERPRISE",
    enterpriseTitle: ["AI Native", "operating foundation"],
    enterpriseLead:
      "Run and govern digital employees at scale. Turn natural delegation into traceable, auditable business deliverables.",
    enterpriseStatus:
      "Private Kubernetes and air-gapped intranet delivery. Integration scope and acceptance criteria are confirmed per scenario.",
    enterpriseVisionOverline: "AI NATIVE",
    enterpriseVisionTitle: "Governed context and human–AI operations",
    enterpriseVisionBody:
      "Employees delegate in plain language; personal companions follow through with authorized digital employees and colleagues. Accepted deliverables accumulate as traceable organizational context inside enterprise permission boundaries—rolled out scenario by scenario, with no upfront reorganization.",
    enterpriseAudienceTitle: "Who it is for",
    enterpriseAudienceBody:
      "Organizations requiring strict permission isolation, private deployment, and compliance auditing. Pilots typically start with bounded roles such as budget consolidation, project tracking, policy Q&A, or IT inspection.",
    enterpriseCapabilitiesOverline: "CAPABILITIES",
    enterpriseCapabilitiesLead:
      "Four layers from role assignment to full-chain compliance auditing.",
    enterpriseBenefitsTitle: "Core capability stack",
    enterpriseBenefits: [
      {
        title: "Role digital employees and personal companions",
        body: "Digital employees are assigned by role with knowledge bases, connectors, and tools that hand over cleanly. Personal companions belong to one account with an isolated workspace for multi-day follow-ups.",
      },
      {
        title: "Natural delegation and durable task lifecycle",
        body: "Captures goals, owners, and deadlines on one-off or recurring schedules across web workbench, email, authorized chats, and voice—returning deliverables to the thread for review.",
      },
      {
        title: "Enterprise connectors, knowledge base and IT assets",
        body: "Connects WeKnora knowledge bases, internal APIs, and MCP tools. Manages SSH servers for scheduled health checks, separating read-only queries from approved changes.",
      },
      {
        title: "Permission isolation, approval and full audit trail",
        body: "Enforces the original requester's identity and data scope on every call; delegation never escalates privileges. Sensitive actions run through in-thread approvals with full audit logs.",
      },
    ],
    enterpriseScenariosOverline: "SCENARIOS",
    enterpriseScenariosTitle: "Typical enterprise scenarios",
    enterpriseScenariosLead:
      "Start with high-frequency, clearly scoped roles judged by inspectable deliverables.",
    enterpriseScenarios: [
      {
        kicker: "Cross-team coordination · Finance / Operations",
        title: "Budget consolidation and follow-up",
        body: "Splits departmental tasks by reporting rules, gathers inputs via chat and email, flags discrepancies, and escalates overdue responses.",
        outcome: "Deliverables: Consolidated budget sheet + open gaps list",
      },
      {
        kicker: "Team delivery · Projects / Execution",
        title: "Project tracking and deliverable review",
        body: "Tracks tasks, owners, and deadlines across authorized spaces, surfaces blockers on schedule, and handles in-thread deliverable review.",
        outcome: "Deliverables: Live progress view + traceable version history",
      },
      {
        kicker: "Technical operations · IT / SRE",
        title: "Server inspection and governed maintenance",
        body: "Runs scheduled checks on managed SSH assets, analyzes error logs, alerts owners, and executes approved changes with audit logs.",
        outcome: "Deliverables: Scheduled inspection report + approved change log",
      },
    ],
    enterpriseArchOverline: "CLOUD-NATIVE ARCHITECTURE",
    enterpriseArchTitle: "Cloud-native architecture and private deployment",
    enterpriseArchLead:
      "Declarative Kubernetes orchestration, control/data plane separation, and isolated sandboxes built for enterprise security review.",
    enterpriseArchSpecs: [
      {
        badge: "K8S + HELM",
        title: "Declarative orchestration and offline delivery",
        body: "Packaged in the zhiyuan-stack Helm chart with de-operator reconciliation. Offline image bundles import into private Harbor registries for air-gapped clusters.",
      },
      {
        badge: "ZERO-SECRET EDGE",
        title: "Control plane and data plane separation",
        body: "AEP governs identity and scope. The gateway injects upstream credentials server-side—never exposing secrets to agents or clients—across commercial and private models.",
      },
      {
        badge: "ISOLATED RUNTIME",
        title: "Unified runtime and isolated sandboxes",
        body: "Unified pi-durable runtime serves personal and enterprise modes. Workspaces support container and Firecracker microVM isolation; execution routes through a dedicated sandbox gateway.",
      },
      {
        badge: "AUDIT & DECOUPLED STATE",
        title: "Decoupled state and compliance auditing",
        body: "Sessions, memory, knowledge bases, and workspace disks stay isolated so private chats never leak. Exports structured audits for identity, delegation, approvals, and model calls.",
      },
    ],
    enterpriseArchNote:
      "Deployment topology, offline image BOM, model gateway, and isolation profile are confirmed during solution review.",
    enterpriseDocsAction: "Read the enterprise product overview",
    enterpriseDocsHref: "/en/docs/guide/what-is-seriya/",
    contactAction: "Discuss a pilot",
    scope: "Capabilities, deployment, and acceptance criteria are confirmed during evaluation; the contract defines deliverables.",
    architectureTitle: "Governance boundaries",
    architectureLead:
      "Digital employees, personal companions, and human owners operate with clear accountability. Checks fail closed so shared context never widens access.",
    architecture: [
      { title: "Unified view, split accountability", items: "Role-assigned digital employees · Single-account companions · One active owner per task" },
      { title: "Requester-scoped visibility", items: "Server-verified requester scope · No privilege escalation · Approval required for writes" },
      { title: "Private isolation, formal knowledge only", items: "Private chats stay out of shared context · Accepted deliverables only · Citations separate from memory" },
    ],
    deliveryOverline: "LANDING",
    deliveryTitle: "How to land",
    delivery: [
      {
        title: "Role scoping and intranet demo",
        body: "Demo workbench and admin console in an isolated environment; define pilot roles, boundaries, and acceptance criteria.",
      },
      {
        title: "Integration and policy setup",
        body: "Deploy privately, connect directory, models, knowledge bases, and connectors, and set least-privilege approvals.",
      },
      {
        title: "Real-workflow pilot",
        body: "Run real tasks in the pilot department to verify deliverable quality, permission checks, and exception handling.",
      },
      {
        title: "Ongoing operations and expansion",
        body: "Iterate on cycle time, handoffs, and acceptance rate, then expand to additional roles after sign-off.",
      },
    ],
    comparisonOverline: "OPEN DESKTOP & ENTERPRISE",
    comparisonTitle: "Open desktop and enterprise",
    comparisonHint: "Scroll to compare",
    headers: ["Dimension", "Open-source desktop", "Seriya Enterprise"],
    comparison: [
      ["Focus", "Individual local open-source workbench", "Enterprise digital employee platform"],
      ["Entry points", "macOS / Windows desktop app", "Web workbench, admin console, email & IM"],
      ["Deployment", "Local install; bundled GGUF inference on Windows CUDA", "Private or air-gapped Kubernetes, multi-model gateway"],
      ["Identity & access", "User-configured models, tools, and folders", "Enterprise identity, requester scope, approvals & audit"],
      ["Knowledge & assets", "Local folders and personal MCP tools", "WeKnora knowledge base, connectors & SSH assets"],
      ["Getting started", "Download from website and follow docs", "Evaluation, intranet demo, pilot & phased delivery"],
    ],
    contactOverline: "CONTACT",
    contactTitle: "Define your first pilot",
    contactBody:
      "Share the pilot department, typical tasks, user count, and target systems. We will assess deployment requirements and delivery scope.",
    qr: ["User community", "Official account"],
  },
};
