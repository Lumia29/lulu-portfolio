export type WindowId = "about" | "works" | "ailab" | "daily" | "compass" | "gallery";
export type Mode = "focus" | "chill";

export interface HotspotItem {
  id: string;
  label: string;
  focusLabel?: string;
  chillLabel?: string;
  emoji: string;
  x: number; // 百分比定位，方便微调
  y: number;
  action: WindowId | "toggle-mode";
  crtTag: string;
  crtDesc: string;
  focusCrtDesc?: string;
  chillCrtDesc?: string;
}

export interface WorkItem {
  id: string;
  org: string;
  title: string;
  tag: string;
  href: string;
  summary: string;
  highlight: string;
}

export const HOTSPOTS: HotspotItem[] = [
  {
    id: "window",
    label: "窗外天色",
    focusLabel: "切到晴天",
    chillLabel: "切到月夜",
    emoji: "🪟",
    x: 9,
    y: 44,
    action: "toggle-mode",
    crtTag: "ENV // SKY_SWITCH",
    crtDesc: "点击切换 🌙月夜搞 AI / ☀️晴天自然醒",
    focusCrtDesc: "点一下拉开晴天蓝天白云 · 睡到自然醒",
    chillCrtDesc: "点一下切到月夜星空 + 开台灯 · 认真搞 AI",
  },
  {
    id: "cow",
    label: "关于露露",
    emoji: "🐮",
    x: 30,
    y: 69,
    action: "about",
    crtTag: "EXE // ABOUT_LULU",
    crtDesc: "勇敢牛牛 · 设计出身的 AI 产品探索者",
  },
  {
    id: "notebook",
    label: "作品画廊",
    emoji: "📓",
    x: 19,
    y: 91,
    action: "works",
    crtTag: "APP // SELECTED_WORKS",
    crtDesc: "字节风控流 · 绘蛙 AIGC · 独立 AI 工具",
  },
  {
    id: "radio",
    label: "AI 实验室",
    emoji: "📻",
    x: 91,
    y: 61,
    action: "ailab",
    crtTag: "WAV // AI_LAB_RADIO",
    crtDesc: "正在折腾的 Agent 脑洞与个人小玩具",
  },
  {
    id: "dumbbell",
    label: "养成系日常",
    emoji: "💙",
    x: 90,
    y: 90,
    action: "daily",
    crtTag: "ROM // DAILY_STATS",
    crtDesc: "力量训练 · 温水调养 · 反差感拉满",
  },
  {
    id: "compass",
    label: "松弛签 & 留言",
    emoji: "🧭",
    x: 81,
    y: 76,
    action: "compass",
    crtTag: "TXT // COMPASS_NOTES",
    crtDesc: "抽一句今日松弛签，顺便留张小纸条",
  },
  {
    id: "lamp",
    label: "开关台灯",
    focusLabel: "关灯看晴天",
    chillLabel: "开灯搞 AI",
    emoji: "💡",
    x: 80,
    y: 47,
    action: "toggle-mode",
    crtTag: "HW // BANKER_LAMP",
    crtDesc: "点击开关晴空蓝台灯，切换桌面光影",
    focusCrtDesc: "点一下关掉台灯，回到晴天多巴胺书桌",
    chillCrtDesc: "点一下点亮晴空蓝台灯，进入深夜专注模式",
  },
  {
    id: "cat-frame",
    label: "灵感相册",
    emoji: "🐱",
    x: 71,
    y: 63,
    action: "gallery",
    crtTag: "IMG // MY_GALLERY",
    crtDesc: "作品集海报、个人写真与灵感收藏夹",
  },
  {
    id: "poster-portfolio",
    label: "作品集海报",
    emoji: "🎨",
    x: 31,
    y: 9,
    action: "works",
    crtTag: "PORTFOLIO // WALL",
    crtDesc: "Lulu's Portfolio · 查看精选作品与个人经历",
  },
];

export const WORKS: WorkItem[] = [
  {
    id: "01",
    org: "独立项目",
    title: "AI 岗位匹配分析器",
    tag: "Local-first · AI Workflow",
    href: "/projects/ai-job-match-analyzer",
    summary:
      "最初是为了解救自己反复改简历、整理 JD 的痛苦，后来慢慢打磨成了一套本地优先的 AI 求职小工作台。",
    highlight: "从一个随手写的 Prompt Demo，迭代成能日常跑起来的本地工具。",
  },
  {
    id: "02",
    org: "字节跳动 · 模型运营",
    title: "AI 风险治理工作流",
    tag: "AI Strategy · Agent",
    href: "/projects/ai-risk-governance",
    summary:
      "在真实的风控场景里，把原本靠人工反复查归因、写策略、做验证的零散环节，拆解并重组成一套可复用的 Agent 协作流。",
    highlight: "分清什么该交给模型发散，什么必须由规则和人工节点兜底。",
  },
  {
    id: "03",
    org: "阿里淘天 · 绘蛙 AIGC",
    title: "AIGC 效果评测与体验优化",
    tag: "Model Evaluation · Badcase",
    href: "/projects/huiwa-aigc",
    summary:
      "把用户对出图效果的零散吐槽和 badcase 归类成清晰的评测维度，帮产品和算法团队对齐“到底哪里不好看、怎么改”。",
    highlight: "把设计师对画面的主观直觉，翻译成模型听得懂的可量化标尺。",
  },
];

export const CONTRASTS = [
  "一边想成为厉害的 AI 产品人，一边只想睡到自然醒。",
  "一边给自己列满成长计划，一边又很讨厌被计划束缚。",
  "一边很在意重要的人怎么看自己，一边又在努力找回松弛感。",
  "一边对未来有很多野心，一边又希望人生不必那么累。",
];

export const FORTUNE_QUOTES = [
  "今天允许自己先摸鱼五分钟，再决定要不要启动计划。",
  "不用向谁证明什么，按自己的节奏慢慢调养就很好。",
  "好点子往往不是硬逼出来的，是睡饱之后顺手掉出来的。",
  "把复杂的事拆小一点，剩下的交给时间和一点点好运气。",
  "勇敢牛牛今日宜：喝温水、早点关电脑、放过完美主义。",
];

export const INITIAL_NOTES = [
  { id: 1, author: "Lulu", text: "欢迎来到我的书桌！点开桌上的小物件随便逛 🥛", color: "#FEF08A" },
  { id: 2, author: "路过的设计师", text: "奶油黄配蓝台灯好治愈，月夜切灯那一瞬间太舒服了！", color: "#BAE6FD" },
];
