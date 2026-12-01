export type NavItem = {
  href: string;
  label: string;
};

export type Capability = {
  id: string;
  title: string;
  description: string;
  evidence: string;
  href: string;
  linkLabel: string;
};

export type ProjectVisual = "analyzer" | "risk" | "huiwa";

export type FeaturedProject = {
  slug: string;
  number: string;
  title: string;
  organization: string;
  role: string;
  oneLiner: string;
  result: string;
  tags: string[];
  visual: ProjectVisual;
  flagship?: boolean;
};

export type Experience = {
  company: string;
  period: string;
  role: string;
  detail: string;
  tags?: string[];
};

export const siteMeta = {
  name: "刘露露",
  title: "设计 × AI 个人主页",
  description:
    "设计出身，现在在字节跳动做模型运营。日常和 AI 策略、Workflow、AIGC 评测打交道，也喜欢自己动手做顺手的 AI 小工具。",
};

export const navigation: NavItem[] = [
  { href: "/", label: "首页" },
  { href: "/projects", label: "项目" },
  { href: "/about", label: "关于" },
  { href: "/contact", label: "联系" },
];

export const contact = {
  email: "henry135235@gmail.com",
  resumeLink: "/resume.pdf",
  wechatQr: "/images/wechat-qr.jpg",
};

export const resumeIsPublic = true;

export const capabilities: Capability[] = [
  {
    id: "01",
    title: "先看清真实场景，再动手画框",
    description:
      "动手前先弄清楚人在什么情境下会卡住、真正想省掉哪一步，而不是一上来就套 AI。",
    evidence: "Analyzer",
    href: "/projects/ai-job-match-analyzer?from=home#problem",
    linkLabel: "看 AI 岗位匹配分析器的起心动念",
  },
  {
    id: "02",
    title: "分清什么该交给模型，什么留给规则",
    description:
      "大模型擅长发散和理解，但涉及事实核对和关键决策时，我会用规则和人工节点把边界守住。",
    evidence: "风险治理",
    href: "/projects/ai-risk-governance?from=home#reframe",
    linkLabel: "看风险治理里的边界取舍",
  },
  {
    id: "03",
    title: "把零散吐槽翻译成可对比的标尺",
    description:
      "面对用户反馈和 badcase，不靠感觉拍板，而是整理成能复现、能横向对比的评测集。",
    evidence: "绘蛙",
    href: "/projects/huiwa-aigc?from=home#evaluation",
    linkLabel: "看绘蛙 AIGC 的评测思路",
  },
  {
    id: "04",
    title: "把每天都在重复的活，做成顺手的工具",
    description:
      "看到高频繁琐的人工步骤，就忍不住想用 Agent 和轻量工作流把它串起来，让人少做机械劳动。",
    evidence: "风险治理",
    href: "/projects/ai-risk-governance?from=home#loop",
    linkLabel: "看工作流是怎么串起来的",
  },
];

export const featuredProjects: FeaturedProject[] = [
  {
    slug: "ai-job-match-analyzer",
    number: "01",
    title: "AI 岗位匹配分析器",
    organization: "独立项目",
    role: "产品定义 / AI 链路 / 界面与实现",
    oneLiner:
      "最初是为了解救自己反复改简历、整理 JD 的痛苦，后来慢慢打磨成了一套本地优先的 AI 求职小工作台。",
    result: "从一个随手写的 Prompt Demo，迭代成能日常跑起来的本地工具",
    tags: ["独立开发", "Grounded AI", "Local-first"],
    visual: "analyzer",
    flagship: true,
  },
  {
    slug: "ai-risk-governance",
    number: "02",
    title: "AI 风险治理工作流",
    organization: "字节跳动",
    role: "模型运营 · 策略与工作流实践",
    oneLiner:
      "在真实的风控场景里，把原本靠人工反复查归因、写策略、做验证的零散环节，拆解并重组成一套可复用的 Agent 协作流。",
    result: "把几个零散的内部工具串成了能持续迭代的治理流程",
    tags: ["AI Strategy", "Agent / Workflow", "Evaluation"],
    visual: "risk",
  },
  {
    slug: "huiwa-aigc",
    number: "03",
    title: "绘蛙 AIGC 效果评测与体验优化",
    organization: "阿里淘天",
    role: "AI 产品运营实习",
    oneLiner:
      "负责把用户对出图效果的零散吐槽和 badcase 归类成清晰的评测维度，帮产品和算法团队对齐“到底哪里不好看、怎么改”。",
    result: "让原本很主观的出图质量讨论，有了可对比的判断依据",
    tags: ["Model Evaluation", "AIGC", "Badcase"],
    visual: "huiwa",
  },
];

const chaitinExperience = {
  company: "长亭科技",
  period: "2024.06 — 2024.09",
  role: "海外产品运营实习",
} as const;

const nioExperience = {
  company: "蔚来汽车",
  period: "2024.03 — 2024.06",
  role: "用户运营实习",
} as const;

export const careerExperiences: Experience[] = [
  {
    company: "字节跳动",
    period: "2025.07 — 至今",
    role: "模型运营",
    detail: "在真实业务风控场景里折腾 AI 策略、Agent 工作流和模型效果优化。",
  },
  {
    company: "阿里淘天",
    period: "2024.09 — 2025.03",
    role: "AI 产品运营实习",
    detail: "参与「绘蛙」AIGC 产品的用户反馈拆解、badcase 归类与模型评测。",
  },
  {
    ...chaitinExperience,
    detail: "参与海外产品冷启动和内容增长，近距离看产品是怎么走出第一步的。",
  },
  {
    ...nioExperience,
    detail: "做过用户数据梳理与活动协作，学会从真实用户的日常反馈里找线索。",
  },
];

export const additionalExperiences: Experience[] = [
  {
    ...chaitinExperience,
    detail: "参与海外产品冷启动、内容与渠道增长，直观理解好产品怎么被真实用户看见。",
    tags: ["海外增长", "产品运营"],
  },
  {
    ...nioExperience,
    detail: "围绕用户数据、需求整理和活动协作，积累了贴近真实用户现场的体感。",
    tags: ["用户洞察", "业务协作"],
  },
];

export const about = {
  intro:
    "本科做产品与 UI 交互，研究生学工业设计和智能座舱；现在站在设计和 AI 的交界处，依然习惯先看人的感受，再决定怎么用模型。",
  story: [
    "设计背景让我对细节、秩序和体验手感有天然的执念；后来的用户运营和海外增长实习，则把我拉进真实业务里，看到一个好想法要怎么跨过沟通和落地走到用户面前。",
    "在阿里淘天做绘蛙 AIGC 评测时，我开始把“好看不好看”翻译成模型听得懂的标准；到了字节，又进一步处理真实场景里的 AI 策略和工作流。闲下来自己写 AI 小工具，则是为了把脑子里的点子亲手变成能用的东西。",
  ],
  method: "工具一直在变，但对我来说核心没变：先搞清楚人的真实问题，再把复杂的 AI 做顺手。",
};
