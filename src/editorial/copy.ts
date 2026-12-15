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
    heroBadgeSub: "本地模型与任务自动化的桌面工作台",
    headlineTop: "你的电脑，",
    headlineAccent: "就是 AI 工作台。",
    heroLead:
      "在一个窗口中撰写报告、整理表格和修改代码。知远内置 llama.cpp，在本机运行开源模型。本地推理不向云端发送输入，联网工具按所选服务处理数据。",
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
      "左侧栏集中切换会话、本地模型与技能。在模型库检索并下载 GGUF 权重，即可启动本地推理服务。通用设置可开启桌面伙伴，七种官方形象可选。",
    showcaseCards: [
      {
        title: "任务对话",
        desc: "输入任务目标与参考资料，知远拆解步骤并依次调用工具。执行过程、调用参数与产出文件保留在同一会话中。",
        alt: "任务对话界面，展示多步骤任务执行记录",
      },
      {
        title: "模型库",
        desc: "在界面内搜索、下载并加载 GGUF 模型。知远在后台管理推理服务启停，无需命令行配置。",
        alt: "模型库界面，列出可下载的本地模型",
      },
      {
        title: "专家与技能",
        desc: "将周报撰写、数据清洗、代码审查等固定流程封装为技能，在对应任务中按需调用。",
        alt: "专家与技能页面，列出可安装的技能模块",
      },
      {
        title: "本机工作区",
        desc: "知远仅在授权目录内读写文件，生成的结果直接写回本地文件夹。",
        alt: "工作台主界面与任务输入区",
      },
      {
        title: "桌面伙伴",
        desc: "可选的桌面角色只读展示任务状态，默认关闭。七种官方形象可在通用设置切换，含原有小远与六款新角色。",
        alt: "通用设置中的桌面伙伴与官方形象选择",
      },
    ],
    petsOverline: "DESKTOP COMPANIONS",
    petsTitle: "七种官方形象，只读映照任务状态。",
    petsLead:
      "桌面伙伴默认关闭，可在通用设置中开启并切换形象。它以独立透明小窗停留在桌面一角，只读展示 Cowork 任务进度，不发起模型调用。",
    petsAssurance: "默认关闭 · 只读投影 · 不调用模型",
    petsBlogLink: "七款角色说明",
    petsOriginLink: "定位与边界",
    petsStageMeta: "192 × 192 PX · 12 姿态",
    petsStateLabel: "任务状态投影",
    petsStateHint: "切换状态以预览桌面气泡与托盘文案的同步变化。",
    petsRosterLabel: "选择官方桌面伙伴",
    petsSpecs: [
      { key: "默认状态", value: "关闭，支持免打扰与全屏隐藏" },
      { key: "工作边界", value: "只读状态投影，不消耗模型算力" },
      { key: "设置路径", value: "设置 → 通用 → 桌面伙伴" },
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
        summary:
          "首发白色雪鸮形象。待机时可沿屏幕边缘轻步漫游，空闲播放观察、点头与展翅序列。",
      },
      {
        id: "youli",
        name: "游栗",
        species: "赤狐",
        origin: "新增形象",
        accessory: "深蓝三角巾",
        summary:
          "赤狐形象，含 12 组状态姿态。在通用设置中切换形象时，当前任务与失败提醒状态保留。",
      },
      {
        id: "tuantuan",
        name: "团团",
        species: "海獭",
        origin: "新增形象",
        accessory: "青绿色领巾",
        summary:
          "海獭形象。透明像素区域穿透鼠标点击，置顶显示而不影响其他窗口操作。",
      },
      {
        id: "mianmian",
        name: "绵绵",
        species: "垂耳兔",
        origin: "新增形象",
        accessory: "灰绿色领巾",
        summary:
          "垂耳兔形象。空闲时播放 6–15 秒的伸展与小憩序列，系统开启减少动态效果时自动停用。",
      },
      {
        id: "zhuli",
        name: "竹栗",
        species: "小熊猫",
        origin: "新增形象",
        accessory: "姜黄色领巾",
        summary:
          "小熊猫形象。任务出现待确认或报错时，状态气泡优先显示，不与空闲序列冲突。",
      },
      {
        id: "yunmo",
        name: "云墨",
        species: "幼龙",
        origin: "新增形象",
        accessory: "暖黄色领巾",
        summary:
          "幼龙形象。右键打开系统原生菜单，可直接查看待处理任务、回到角落或收起伙伴。",
      },
      {
        id: "maixiao",
        name: "麦小",
        species: "柯基",
        origin: "新增形象",
        accessory: "灰青色领巾",
        summary:
          "柯基形象。窗口记住上次停留位置，锁屏或休眠时隐藏，醒来后按当前设置恢复。",
      },
    ],
    modelsOverline: "LOCAL INFERENCE · POWERED BY LLAMA.CPP",
    modelsTitle: "在本机运行开源模型。",
    modelsLead:
      "知远内置 llama.cpp 推理引擎，负责模型下载、加载与服务启停。可运行的参数规模取决于本机内存与显存容量。",
    monitorLabel: "显存 / 内存占用",
    monitorValue: "36.4 GB / 64 GB",
    monitorState: "运行中",
    modelCards: [
      {
        chip: "Qwen4 35B-A3B",
        status: "installed",
        statusText: "已安装",
        title: "通用写作、代码与工具调用",
        desc: "稀疏 MoE 架构，每次推理激活 3B 参数。适用于长文档整理、代码分析与多步骤工具调用。",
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
        desc: "视觉语言 MoE 模型，每次激活 4B 参数，配套 mmproj 视觉投影权重，适用于截图解析、文档识别与推理。",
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
        desc: "轻量 MoE 模型，每次激活 2.5B 参数，可在 16 GB 显存或统一内存设备运行，适用于日常写作、摘要与代码辅助。",
        specs: [
          { key: "量化", value: "Q4_K_M / Q8_0" },
          { key: "上下文", value: "64K tokens" },
          { key: "显存 / 内存", value: "Q4 需 ≥ 12 GB" },
        ],
      },
    ],
    benchLabel: "参数设置",
    benchTitle: "上下文长度",
    benchNote: "按任务调节上下文窗口。窗口越大，显存与内存占用越高。",
    benchCurrent: "当前：32,768 tokens",
    benchMax: "模型上限：最高 128K",
    benchFlag: "GPU 加速已开启",
    modelsNote:
      "推理速度受芯片架构、内存带宽与量化精度影响。模型库另含 Qwen3 4B / 8B 等 8 GB 级轻量模型。Windows 轻量版不含本地推理，CPU 与 CUDA 版内置。",
    pillarsOverline: "PRIVACY & CONTROL",
    pillarsTitle: "数据位置与执行边界可控。",
    pillarsLead:
      "处理源代码、会议记录和业务表格时，你可以限定文件读写目录、按任务切换本地或云端模型，并在操作执行前核对参数。",
    principles: [
      {
        title: "数据保存在本机",
        body: "会话记录、文档索引与配置保存在本地设备。知远仅读写你明确授权的文件夹。",
        foot: "macOS 支持离线运行",
      },
      {
        title: "按任务选择本地或云端",
        body: "敏感资料交由本机模型处理。需要更大参数量时，可接入兼容 OpenAI 接口的云端服务。",
        foot: "API 密钥加密存储于本机",
      },
      {
        title: "调用参数可见，操作留痕",
        body: "运行代码、抓取网页或写入文件前，界面会列出具体参数。自动化脚本在沙箱环境中执行。",
        foot: "完整操作日志可逐条回查",
      },
    ],
    downloadOverline: "DOWNLOAD",
    downloadTitle: "下载知远",
    downloadLead: "按操作系统选择安装包。安装后配置本地或云端模型即可开始任务。",
    downloadAssurance: "Certum 与 Apple 代码签名 · SHA-256 校验",
    sizeLabel: "大小",
    releases: "版本记录",
    version: "稳定版",
    loading: "正在获取版本信息…",
    unavailable: "未能获取版本信息。请刷新页面，或前往 GitHub Releases 下载。",
    noPlatform: "当前版本未提供该平台安装包。",
    windowsNoteTitle: "Windows 版本说明：",
    windowsNote:
      "Windows 提供三个版本：轻量版不含本地推理，体积最小；CPU 版内置 CPU 与 Vulkan 推理；CUDA 版适用于配备 RTX 40 系列显卡的电脑（显卡不可用时回退到 CPU）。如需在本机运行 GGUF 模型，请选择 CPU 版或 CUDA 版。三个版本均可离线安装。",
    windowsGuide: "查看 Windows 安装指南",
    signingNote:
      "Windows 安装包经 Certum 代码签名，macOS 签名版本通过 Apple 公证。更新清单附带签名与 SHA-256 校验值。",
    ossOverline: "OPEN SOURCE · AGPL-3.0",
    ossTitle: "核心代码开源，可检视、可构建。",
    ossBody:
      "工作流编排、任务界面与本地模型管理的代码托管于 GitHub，采用 AGPL-3.0 协议发布。你可以克隆仓库自行构建，或通过 Issue 与 Pull Request 参与开发。",
    cloneCommand: "git clone https://github.com/rongxinzy/RongxinAI.git",
    copyCommand: "复制命令",
    copiedCommand: "已复制",
    copyFailedCommand: "复制失败，请手动复制命令。",
    ossStar: "在 GitHub 上 Star",
    footerBrand:
      "知远是开源的桌面 AI 工作台，内置 llama.cpp 本地推理，支持本机文件处理与多步骤任务执行。",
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
      "面向企业生产的数字员工运行与管理平台。通过岗位数字员工、专属个人搭档与全链路权限治理，将自然交办转化为可追踪、可验收的业务交付。",
    enterpriseStatus:
      "支持 Kubernetes 私有化与离线内网交付，按业务场景分阶段推进。可用能力、接入范围与验收标准在项目评估中逐项确认。",
    enterpriseVisionOverline: "AI NATIVE",
    enterpriseVisionTitle: "受治理的公司大脑与人机协作",
    enterpriseVisionBody:
      "传统层级承担了大量信息路由、状态汇总与跨部门转述。知远企业版将岗位能力、个人工作连续性与受权组织上下文收拢至受控平台：员工用自然语言交办，个人搭档持续推进并联系获授权的数字员工与同事，正式交付与协作决议在企业权限边界内沉淀为可查询、可溯源的组织上下文。建设按具体业务场景逐步验证，不要求先行调整现有组织架构。",
    enterpriseAudienceTitle: "为谁而做",
    enterpriseAudienceBody:
      "需要把人机协作纳入日常经营、且对权限隔离、内网部署与合规审计有明确要求的组织。常见起点是财务汇总、项目跟进、制度咨询或 IT 巡检等职责清晰的岗位试点。",
    enterpriseCapabilitiesOverline: "CAPABILITIES",
    enterpriseCapabilitiesLead:
      "覆盖岗位数字员工、个人搭档、持续任务、企业连接器与合规审计四层能力。",
    enterpriseBenefitsTitle: "核心能力体系",
    enterpriseBenefits: [
      {
        title: "岗位数字员工与个人搭档",
        body: "数字员工按部门、小组或岗位配属，接入知识库、业务连接器与专业工具，职责与经验可交接。个人搭档固定归属企业账号并配独立工作区，承接跨日任务、邮件代办与跨人协作。",
      },
      {
        title: "自然交办与持久任务闭环",
        body: "识别目标、责任人与截止时间，支持一次性与周期定时安排。贯通员工工作台、企业邮箱、授权群聊与语音渠道，跨日跟进阻塞并将成果回送原对话，支持版本提交与退回修订。",
      },
      {
        title: "企业连接器、知识库与资产纳管",
        body: "接入企业知识库（WeKnora）、业务系统 API 与 MCP 工具，生成结构化交付。支持 SSH 服务器受控纳管，定期巡检状态与日志，区分只读查询与变更审批。",
      },
      {
        title: "权限隔离、审批与全链路审计",
        body: "按原请求者身份与数据范围校验工具和资料权限，跨人委托不提权。敏感外发与系统变更经对话内审批执行，全链路记录身份、委托与调用事件。",
      },
    ],
    enterpriseScenariosOverline: "SCENARIOS",
    enterpriseScenariosTitle: "典型企业应用场景",
    enterpriseScenariosLead:
      "从职责明确、高频跟进的岗位任务切入，以可检查的业务产物作为验收依据。",
    enterpriseScenarios: [
      {
        kicker: "跨部门协同 · 财务 / 经营管理",
        title: "预算汇总与事项催办",
        body: "确认汇总口径后拆分各部门待办，经消息与邮件收集材料、核对数据差异，对逾期未复人员按规则提醒与升级。",
        outcome: "交付物：预算汇总表 + 未确认缺口清单",
      },
      {
        kicker: "团队交付 · 项目 / 业务推进",
        title: "项目跟进与成果审阅",
        body: "在授权项目群与协作空间中跟踪任务、责任人与截止时间，定期汇总阻塞项，在对话内完成成果审阅或退回修订。",
        outcome: "交付物：实时进展视图 + 可追溯版本记录",
      },
      {
        kicker: "技术保障 · IT / 运维支持",
        title: "服务器巡检与受控运维",
        body: "对纳管 SSH 资产按周期巡检运行状态与关键配置，分析异常日志并通知资产负责人，变更操作经审批后执行并留痕。",
        outcome: "交付物：周期巡检报告 + 审批留痕变更记录",
      },
    ],
    enterpriseArchOverline: "CLOUD-NATIVE ARCHITECTURE",
    enterpriseArchTitle: "云原生架构与私有化交付",
    enterpriseArchLead:
      "基于 Kubernetes 声明式编排、控制面与数据面分离、统一运行时与隔离沙箱构建，适配企业内网与安全评审。",
    enterpriseArchSpecs: [
      {
        badge: "K8S + HELM",
        title: "声明式编排与离线交付",
        body: "全栈组件收编于 zhiyuan-stack Helm 伞图，由 de-operator 调和实例。提供离线镜像包导入企业私有 Harbor，支持无公网内网集群运行。",
      },
      {
        badge: "ZERO-SECRET EDGE",
        title: "控制面与数据面分离",
        body: "AEP 控制面负责企业身份、数据范围与授权；模型请求经网关鉴权并由服务端注入上游凭证，密钥不下发至 Agent 运行环境或客户端，支持商用与私有模型路由。",
      },
      {
        badge: "ISOLATED RUNTIME",
        title: "统一运行时与硬隔离沙箱",
        body: "统一 pi-durable 运行时以个人与企业双模承载；个人工作区支持容器与 Firecracker microVM 内核级隔离，代码与文档执行走独立沙箱网关。",
      },
      {
        badge: "AUDIT & DECOUPLED STATE",
        title: "状态分层解耦与合规审计",
        body: "会话存储、长期记忆、企业知识库与工作区磁盘相互隔离，私人对话默认不进入公共库。统一输出身份映射、委托链路、审批与模型调用审计记录。",
      },
    ],
    enterpriseArchNote:
      "具体部署拓扑、离线镜像清单、模型网关与硬件隔离配置按客户集群条件在方案评审阶段确认。",
    enterpriseDocsAction: "阅读企业版产品说明",
    enterpriseDocsHref: "/docs/guide/what-is-zhiyuan",
    contactAction: "讨论企业试点",
    scope: "功能状态、部署方式、数据范围与验收标准在项目评估中确认，交付内容以合同约定为准。",
    architectureTitle: "治理边界与原则",
    architectureLead:
      "岗位数字员工、个人搭档与人类负责者分责运行；权限校验遵循默认拒绝（fail-closed），不因接入组织上下文而扩大可见范围。",
    architecture: [
      { title: "逻辑统一、执行分责", items: "数字员工按岗位或服务范围配属 / 个人搭档归属单个账号 / 每项任务保持唯一当前承接主体" },
      { title: "按请求者裁剪视野", items: "服务端校验原请求者身份与数据范围 / 跨人跨部门委托不提权 / 敏感外发与变更未经批准不执行" },
      { title: "私域隔离、正式产物入脑", items: "私聊、草稿与个人工作区默认不入公共库 / 仅经确认的正式交付与受权知识沉淀 / 事实来源与模型记忆分离" },
    ],
    deliveryOverline: "LANDING",
    deliveryTitle: "怎么落地",
    delivery: [
      {
        title: "岗位梳理与内网演示",
        body: "在隔离环境演示员工工作台与管理后台，确定试点岗位、典型任务、网络边界与成果验收标准。",
      },
      {
        title: "能力接入与权限配置",
        body: "部署企业私有环境，接入组织架构、模型、知识库、业务连接器或通道，配置最小权限与审批规则。",
      },
      {
        title: "真实场景试运行",
        body: "在选定部门使用真实任务验证交付质量、权限拦截与异常处理，逐项核对验收清单。",
      },
      {
        title: "持续运营与范围扩展",
        body: "依据任务完成时长、人工转述次数与验收通过率迭代配置，试点验收后再扩展岗位与部门。",
      },
    ],
    comparisonOverline: "OPEN DESKTOP & ENTERPRISE",
    comparisonTitle: "开源桌面与企业版",
    comparisonHint: "左右滑动查看对比",
    headers: ["维度", "开源桌面版", "知远企业版"],
    comparison: [
      ["定位", "个人在本机使用开源工作台", "企业级数字员工运行与管理平台"],
      ["使用入口", "macOS / Windows 桌面应用", "员工 Web 工作台、管理后台，支持接入企业邮箱与 IM 渠道"],
      ["部署与运行", "本机安装运行，支持本地 GGUF 模型", "Kubernetes 私有化或内网离线部署，支持商用与私有化多模型统一路由"],
      ["身份与权限", "用户自行配置模型、工具与授权目录", "企业身份、岗位配属、请求者数据范围校验、对话内审批与审计日志"],
      ["知识与资产", "本机文件夹与个人配置 MCP 工具", "企业知识库（WeKnora）、受管业务连接器、协作空间与 SSH 资产纳管"],
      ["起步方式", "官网下载安装，按文档配置使用", "需求评估、内网演示、岗位试点与分阶段交付"],
    ],
    contactOverline: "CONTACT",
    contactTitle: "确定第一个试点场景",
    contactBody:
      "请提供使用部门、典型任务、预计人数与需接入的系统。我们据此评估现有能力、部署条件与交付范围。",
    qr: ["用户社区", "官方公众号"],
  },

  en: {
    menu: "Navigation menu",
    close: "Close menu",
    skip: "Skip to content",
    brandSub: "Desktop AI companion",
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
    heroBadgeSub: "Local models, task automation, optional desktop companions",
    headlineTop: "Your desktop,",
    headlineAccent: "with an intelligent companion.",
    heroLead:
      "Write reports, organize spreadsheets and edit code in one window. Seriya includes llama.cpp for running open models locally. Local inference does not send inputs to cloud models, while online tools process data through the services you configure.",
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
      "Switch between sessions, local models and skills from the sidebar. Search and download GGUF weights in the model library to start the local inference service. Seven scarf companions live under General settings; the snowy owl is the lead mark.",
    showcaseCards: [
      {
        title: "Task chat",
        desc: "Provide a goal and reference files. Seriya breaks the task into steps and calls tools in sequence, keeping every action, argument and output in the thread.",
        alt: "Task chat view showing multi-step task execution",
      },
      {
        title: "Model library",
        desc: "Search, download and load GGUF models from the UI. Seriya manages the inference server in the background without terminal setup.",
        alt: "Model library listing downloadable local models",
      },
      {
        title: "Experts & skills",
        desc: "Package recurring workflows such as weekly reports, data cleanup and code review into reusable skills and invoke them per task.",
        alt: "Experts and skills view listing installable skill modules",
      },
      {
        title: "Local workspace",
        desc: "Seriya reads and writes only within directories you authorize, saving generated files directly back to the local folder.",
        alt: "Main desktop window and task input area",
      },
      {
        title: "Desktop companion",
        desc: "An optional on-desktop character reflects task state read-only and stays off by default. General settings offer seven scarf companions, led by the snowy owl.",
        alt: "General settings for the desktop companion and appearance picker",
      },
    ],
    petsOverline: "DESKTOP COMPANIONS",
    petsTitle: "Seven companions for read-only task status.",
    petsLead:
      "Desktop companions stay off by default and can be enabled or switched under General settings. Each sits in a transparent corner window, projecting Cowork task state read-only without calling any model.",
    petsAssurance: "Off by default · Read-only · Zero model calls",
    petsBlogLink: "Character notes (ZH)",
    petsOriginLink: "Design boundaries (ZH)",
    petsStageMeta: "192 × 192 PX · 12 POSES",
    petsStateLabel: "Task state projection",
    petsStateHint: "Switch states to preview the status bubble and tray label.",
    petsRosterLabel: "Select an official desktop companion",
    petsSpecs: [
      { key: "Default", value: "Off; DND and fullscreen hide supported" },
      { key: "Boundary", value: "Read-only projection; zero model calls" },
      { key: "Location", value: "Settings → General → Companion" },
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
        summary:
          "Lead white snowy owl companion. Supports screen-edge roaming while idle and plays look-around, nod, and wing-stretch sequences.",
      },
      {
        id: "youli",
        name: "Youli",
        species: "Red Fox",
        origin: "Added",
        accessory: "Navy kerchief",
        summary:
          "Red fox with 12 state poses. Switching companions in General settings preserves active task status and error reminders.",
      },
      {
        id: "tuantuan",
        name: "Tuantuan",
        species: "Sea Otter",
        origin: "Added",
        accessory: "Teal kerchief",
        summary:
          "Sea otter companion. Transparent pixels pass pointer events through so the always-on-top window never blocks other apps.",
      },
      {
        id: "mianmian",
        name: "Mianmian",
        species: "Lop Rabbit",
        origin: "Added",
        accessory: "Sage kerchief",
        summary:
          "Lop rabbit companion. Plays 6–15 s idle stretch and nap sequences, paused automatically when reduced motion is enabled.",
      },
      {
        id: "zhuli",
        name: "Zhuli",
        species: "Red Panda",
        origin: "Added",
        accessory: "Ochre kerchief",
        summary:
          "Red panda companion. Approval requests and error status bubbles always take priority over idle sequences.",
      },
      {
        id: "yunmo",
        name: "Yunmo",
        species: "Baby Dragon",
        origin: "Added",
        accessory: "Amber kerchief",
        summary:
          "Baby dragon companion. Right-click opens the native menu to inspect pending tasks, return to corner, or hide.",
      },
      {
        id: "maixiao",
        name: "Maixiao",
        species: "Corgi",
        origin: "Added",
        accessory: "Slate-teal kerchief",
        summary:
          "Corgi companion. Remembers its last screen position and hides automatically on lock or sleep.",
      },
    ],
    modelsOverline: "LOCAL INFERENCE · POWERED BY LLAMA.CPP",
    modelsTitle: "Run open models on your machine.",
    modelsLead:
      "Seriya embeds llama.cpp to handle model downloads, loading and server lifecycle. Supported model sizes depend on your system memory and GPU VRAM.",
    monitorLabel: "Memory in use",
    monitorValue: "36.4 GB / 64 GB",
    monitorState: "Running",
    modelCards: [
      {
        chip: "Qwen4 35B-A3B",
        status: "installed",
        statusText: "Installed",
        title: "Writing, code and tool calling",
        desc: "Sparse MoE activating 3B parameters per token. Suited to long documents, code analysis and tool calling.",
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
        desc: "Vision-language MoE activating 4B parameters per token with paired mmproj weights for screenshot inspection, document OCR and reasoning.",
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
        desc: "Compact MoE activating 2.5B parameters per token. Runs on 16 GB VRAM or unified memory for drafting, summarization and coding.",
        specs: [
          { key: "Quant", value: "Q4_K_M / Q8_0" },
          { key: "Context", value: "64K tokens" },
          { key: "Memory", value: "≥ 12 GB for Q4" },
        ],
      },
    ],
    benchLabel: "Settings",
    benchTitle: "Context length",
    benchNote: "Adjust the context window per task. Larger windows require more memory.",
    benchCurrent: "Current: 32,768 tokens",
    benchMax: "Model max: up to 128K",
    benchFlag: "GPU offload enabled",
    modelsNote:
      "Inference speed depends on chip architecture, memory bandwidth and quantization. The model library also includes 8 GB-class options such as Qwen3 4B and 8B. The Windows lite edition has no local inference; the CPU and CUDA editions bundle it.",
    pillarsOverline: "PRIVACY & CONTROL",
    pillarsTitle: "Control over files, models and execution.",
    pillarsLead:
      "When working with source code, meeting notes and business sheets, you define which directories Seriya can access, choose local or cloud models per task, and review tool parameters before execution.",
    principles: [
      {
        title: "Data stored on device",
        body: "Session history, document indexes and settings are stored on your computer. Seriya only accesses directories you explicitly authorize.",
        foot: "Offline mode on macOS",
      },
      {
        title: "Local or cloud per task",
        body: "Process sensitive materials with a local model. Connect any OpenAI-compatible API when a task requires larger cloud models.",
        foot: "API keys encrypted on disk",
      },
      {
        title: "Visible parameters and audit log",
        body: "Before running code, fetching web pages or writing files, the UI lists the exact parameters. Automation scripts execute in a sandbox.",
        foot: "Full operation log for inspection",
      },
    ],
    downloadOverline: "DOWNLOAD",
    downloadTitle: "Download Seriya",
    downloadLead:
      "Select an installer for your operating system. Configure a local or cloud model after installation to start a task.",
    downloadAssurance: "Certum & Apple code-signed · SHA-256 verified",
    sizeLabel: "Size",
    releases: "Release notes",
    version: "Stable",
    loading: "Loading release info…",
    unavailable: "Unable to load release info. Refresh the page or download from GitHub Releases.",
    noPlatform: "No installer for this platform in the current release.",
    windowsNoteTitle: "Windows editions: ",
    windowsNote:
      "Windows comes in three editions: Lite is the smallest and has no local inference; CPU bundles CPU and Vulkan inference; CUDA is for PCs with an RTX 40-series GPU (with a CPU fallback). To run GGUF models locally, pick CPU or CUDA. All three install offline.",
    windowsGuide: "Windows setup guide",
    signingNote:
      "Windows installers are Certum code-signed, and signed macOS builds are notarized by Apple. Update manifests include signatures and SHA-256 checksums.",
    ossOverline: "OPEN SOURCE · AGPL-3.0",
    ossTitle: "Core source code open for inspection and builds.",
    ossBody:
      "Workflow orchestration, the task UI and local model management are hosted on GitHub under AGPL-3.0. Clone the repository to build from source, or contribute via issues and pull requests.",
    cloneCommand: "git clone https://github.com/rongxinzy/RongxinAI.git",
    copyCommand: "Copy",
    copiedCommand: "Copied",
    copyFailedCommand: "Copy failed. Select and copy the command manually.",
    ossStar: "Star on GitHub",
    footerBrand:
      "Seriya is an open-source, local-first desktop AI companion with built-in llama.cpp inference for local file processing and multi-step tasks.",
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
          { label: "Blog", href: "/blog/" },
          { label: "Release notes", href: `${GITHUB}/releases` },
        ],
      },
      {
        title: "Technology",
        links: [
          { label: "Docs", href: "/en/docs/" },
          { label: "Local model guide", href: "/en/docs/guide/model/local" },
          { label: "Source code", href: GITHUB },
          { label: "Contributing", href: "/en/docs/developer/contributing" },
          { label: "License", href: `${GITHUB}/blob/main/LICENSE` },
        ],
      },
      {
        title: "Support",
        links: [
          { label: "FAQ", href: "/en/docs/faq/" },
          { label: "Installation", href: "/en/docs/faq/install" },
          { label: "Privacy", href: "/en/docs/faq/privacy" },
          { label: "Issue tracker", href: `${GITHUB}/issues` },
        ],
      },
    ],
    footerLegal: ["AGPL-3.0 License", "Release notes", "Privacy"],
    footerBoundary: "/en/docs/faq/privacy",
    copyright: "© 2026 Beijing Rongxin Zhiyuan Technology Co., Ltd.",
    enterpriseBadge: "SERIYA ENTERPRISE",
    enterpriseTitle: ["AI Native", "operating foundation"],
    enterpriseLead:
      "Seriya Enterprise is a platform for running and governing digital employees. Role-based digital employees, personal companions and end-to-end access controls turn natural requests into auditable deliverables.",
    enterpriseStatus:
      "Supports Kubernetes private and air-gapped intranet deployment, rolled out by scenario. Capabilities, integration scope and acceptance criteria are confirmed per project.",
    enterpriseVisionOverline: "AI NATIVE",
    enterpriseVisionTitle: "Governed organizational context and human–AI collaboration",
    enterpriseVisionBody:
      "Traditional hierarchies spend significant effort routing information, summarizing status and relaying context across teams. Seriya Enterprise consolidates role capabilities, personal task continuity and authorized organizational context in one governed platform: employees delegate in plain language, personal companions follow through with authorized digital employees and colleagues, and accepted deliverables accumulate as traceable organizational context inside enterprise permission boundaries. Rollout proceeds scenario by scenario without requiring upfront reorganization.",
    enterpriseAudienceTitle: "Who it is for",
    enterpriseAudienceBody:
      "Organizations bringing human–AI collaboration into daily operations with strict requirements for permission isolation, private deployment and compliance auditing. Typical pilots start with bounded roles such as budget consolidation, project tracking, policy Q&A or IT inspection.",
    enterpriseCapabilitiesOverline: "CAPABILITIES",
    enterpriseCapabilitiesLead:
      "Four capability layers covering digital employees, personal companions, durable tasks, enterprise connectors and compliance auditing.",
    enterpriseBenefitsTitle: "Core capability stack",
    enterpriseBenefits: [
      {
        title: "Role digital employees and personal companions",
        body: "Digital employees are assigned to departments, teams or roles with knowledge bases, connectors and tools that can be handed over cleanly. Personal companions belong to one enterprise account with an isolated workspace for multi-day follow-ups, email handling and cross-person coordination.",
      },
      {
        title: "Natural delegation and durable task lifecycle",
        body: "Identifies goals, owners and deadlines, with one-off and recurring schedules. Works across the employee web workbench, enterprise email, authorized group chats and voice, returning deliverables to the original thread with version review and revision loops.",
      },
      {
        title: "Enterprise connectors, knowledge base and IT assets",
        body: "Connects enterprise knowledge bases (WeKnora), internal APIs and MCP tools to produce structured deliverables. Supports managed SSH servers for scheduled health checks and log analysis, separating read-only queries from approved changes.",
      },
      {
        title: "Permission isolation, approval and full audit trail",
        body: "Enforces the original requester's identity and data scope on every tool and document access, preventing privilege escalation during delegation. Sensitive outbound actions and changes run through in-thread approval cards with end-to-end audit records.",
      },
    ],
    enterpriseScenariosOverline: "SCENARIOS",
    enterpriseScenariosTitle: "Typical enterprise scenarios",
    enterpriseScenariosLead:
      "Start with high-frequency, clearly scoped role workflows judged by inspectable deliverables.",
    enterpriseScenarios: [
      {
        kicker: "Cross-team coordination · Finance / Operations",
        title: "Budget consolidation and follow-up",
        body: "Splits departmental tasks after confirming reporting rules, gathers inputs via messages and email, flags discrepancies and sends scheduled reminders or escalations for overdue responses.",
        outcome: "Deliverables: Consolidated budget sheet + open gaps list",
      },
      {
        kicker: "Team delivery · Projects / Execution",
        title: "Project tracking and deliverable review",
        body: "Tracks tasks, owners and deadlines across authorized project groups and collaboration spaces, summarizes blockers on schedule and supports in-thread deliverable review or revision requests.",
        outcome: "Deliverables: Live progress view + traceable version history",
      },
      {
        kicker: "Technical operations · IT / SRE",
        title: "Server inspection and governed maintenance",
        body: "Runs scheduled status and configuration checks on managed SSH servers, analyzes error logs, alerts asset owners and executes approved recovery actions with full audit logs.",
        outcome: "Deliverables: Scheduled inspection report + approved change log",
      },
    ],
    enterpriseArchOverline: "CLOUD-NATIVE ARCHITECTURE",
    enterpriseArchTitle: "Cloud-native architecture and private deployment",
    enterpriseArchLead:
      "Built on declarative Kubernetes orchestration, strict control/data plane separation, a unified runtime and isolated sandboxes for enterprise security review.",
    enterpriseArchSpecs: [
      {
        badge: "K8S + HELM",
        title: "Declarative orchestration and offline delivery",
        body: "Full stack packaged in the zhiyuan-stack Helm umbrella chart with de-operator reconciling instances. Offline image bundles import into private Harbor registries for air-gapped intranet clusters.",
      },
      {
        badge: "ZERO-SECRET EDGE",
        title: "Control plane and data plane separation",
        body: "AEP manages enterprise identity, data scope and authorization. Model traffic authenticates at the gateway where upstream credentials are injected server-side—never exposed to agent containers or clients—routing across commercial and private models.",
      },
      {
        badge: "ISOLATED RUNTIME",
        title: "Unified runtime and isolated sandboxes",
        body: "The unified pi-durable runtime serves both personal and enterprise modes. Personal workspaces support container and Firecracker microVM isolation; code and document tasks run in a dedicated sandbox gateway.",
      },
      {
        badge: "AUDIT & DECOUPLED STATE",
        title: "Decoupled state and compliance auditing",
        body: "Session storage, long-term memory, enterprise knowledge bases and workspace disks are isolated so private chats never leak into shared knowledge. Exports structured audit events covering identity, delegation, approvals and model calls.",
      },
    ],
    enterpriseArchNote:
      "Exact deployment topology, offline image BOM, model gateway routing and isolation profile are confirmed against your cluster requirements during solution review.",
    enterpriseDocsAction: "Read the enterprise product overview",
    enterpriseDocsHref: "/en/docs/guide/what-is-seriya",
    contactAction: "Discuss a pilot",
    scope: "Feature availability, deployment, data scope and acceptance criteria are confirmed during evaluation. The contract defines deliverables.",
    architectureTitle: "Governance boundaries",
    architectureLead:
      "Role digital employees, personal companions and human owners operate with clear accountability. Permission checks fail closed so organizational context never widens access.",
    architecture: [
      { title: "Unified view, split accountability", items: "Digital employees assigned by role or service scope / Personal companions bound to one account / Each task has one active owner at a time" },
      { title: "Requester-scoped visibility", items: "Server verifies original requester identity and data scope / Delegation never escalates privileges / Outbound writes and changes wait for approval" },
      { title: "Private isolation, formal knowledge only", items: "Private chats, drafts and personal workspaces stay out of shared context / Only accepted deliverables and authorized knowledge enter shared context / Source citations stay separate from summaries" },
    ],
    deliveryOverline: "LANDING",
    deliveryTitle: "How to land",
    delivery: [
      {
        title: "Role scoping and intranet demo",
        body: "Demonstrate the employee workbench and admin console in an isolated environment. Define pilot roles, typical tasks, network boundaries and acceptance criteria.",
      },
      {
        title: "Integration and policy setup",
        body: "Deploy in your private environment, connect directory, models, knowledge bases, business connectors or channels, and configure least-privilege approval rules.",
      },
      {
        title: "Real-workflow pilot",
        body: "Run real tasks in the selected department to verify deliverable quality, permission enforcement and exception handling against the acceptance checklist.",
      },
      {
        title: "Ongoing operations and expansion",
        body: "Iterate based on completion time, manual handoffs and acceptance rate, then expand to additional roles and departments after pilot sign-off.",
      },
    ],
    comparisonOverline: "OPEN DESKTOP & ENTERPRISE",
    comparisonTitle: "Open desktop and enterprise",
    comparisonHint: "Scroll to compare",
    headers: ["Dimension", "Open-source desktop", "Seriya Enterprise"],
    comparison: [
      ["Focus", "Individual use of the open desktop companion on a local machine", "Enterprise platform for running and governing digital employees"],
      ["Entry points", "macOS / Windows desktop app", "Employee web workbench, admin console, plus enterprise email and IM channels"],
      ["Deployment", "Local install with optional local GGUF inference", "Private or air-gapped Kubernetes deployment with multi-model gateway routing"],
      ["Identity & access", "User-configured models, tools and authorized folders", "Enterprise identity, role assignment, requester data-scope checks, in-thread approvals and audit logs"],
      ["Knowledge & assets", "Local folders and user-configured MCP tools", "Enterprise knowledge base (WeKnora), managed connectors, collaboration spaces and SSH asset management"],
      ["Getting started", "Download from the website and follow the docs", "Evaluation, intranet demo, role pilot and phased delivery"],
    ],
    contactOverline: "CONTACT",
    contactTitle: "Define your first pilot",
    contactBody:
      "Tell us the department, typical tasks, expected number of users and systems involved. We will assess available capabilities, deployment requirements and delivery scope.",
    qr: ["User community", "Official account"],
  },
};
