import { GenerationMode, DesignTask } from "./ai-task";

export interface UIStyle {
  id: string;
  name: string;
  category: string;
  keywords: string;
  primaryColors: string;
  effects: string;
  bestFor: string;
  aiPromptKeywords: string;
  cssKeywords: string;
  previewBg: string;
  previewText: string;
  previewRadius?: string;
  previewBorder?: string;
  previewShadow?: string;
  previewAccent?: string;
}

export interface ColorPalette {
  id: string;
  name: string;
  primary: string;
  onPrimary: string;
  secondary: string;
  onSecondary: string;
  accent: string;
  onAccent: string;
  background: string;
  foreground: string;
  card: string;
  cardForeground: string;
  muted: string;
  mutedForeground: string;
  border: string;
  destructive: string;
  onDestructive: string;
  ring: string;
  notes: string;
}

export interface FontPairing {
  id: string;
  name: string;
  category: string;
  headingFont: string;
  bodyFont: string;
  mood: string;
  bestFor: string;
  googleFontsUrl: string;
}

export const UI_STYLES: UIStyle[] = [
  // ========== SemVis 应用主题风格 ==========
  {
    id: "app-minimalism",
    name: "素白",
    category: "应用主题",
    keywords: "中性灰蓝主色、适度圆角、低饱和极简、功能导向、大量留白",
    primaryColors: "灰蓝 #475569、纯白 #FFFFFF、近黑 #1F2937",
    effects: "微妙悬停、平滑过渡（200ms）、轻阴影、无发光",
    bestFor: "企业应用、后台面板、SaaS、文档站点",
    aiPromptKeywords: "设计素白极简界面。使用：#FAFAFA背景、#FFFFFF卡片、#475569强调色、6px小圆角、Inter无衬线字体、大量留白、克制用色、高对比文字、单色品牌",
    cssKeywords: "background: #FAFAFA, color: #1F2937, border-radius: 6px, font-family: 'Inter', 'PingFang SC', sans-serif, box-shadow: 0 2px 4px rgba(31,41,55,0.06), transition: 200ms",
    previewBg: "#FAFAFA",
    previewText: "#1F2937",
    previewRadius: "6px",
    previewBorder: "1px solid #E8EAED",
    previewShadow: "0 2px 4px rgba(31,41,55,0.06)",
    previewAccent: "#475569",
  },
  {
    id: "app-mint-green",
    name: "薄荷",
    category: "应用主题",
    keywords: "极低饱和薄荷青、柔和无重阴影、低对比文字、清新自然",
    primaryColors: "薄荷青 #38A89D、纯白 #FFFFFF、深绿灰 #1F3A37",
    effects: "柔和阴影（4-12px）、平滑过渡（250ms）、无发光、无模糊",
    bestFor: "健康应用、冥想平台、生活方式、自然品牌",
    aiPromptKeywords: "设计薄荷清新界面。使用：#F4FAF8背景、#FFFFFF卡片、#38A89D强调色、12px圆角、系统字体、极低饱和、柔和阴影、低对比度文字",
    cssKeywords: "background: #F4FAF8, color: #1F3A37, border-radius: 12px, font-family: 'PingFang SC', 'Microsoft YaHei', 'Inter', sans-serif, box-shadow: 0 4px 12px rgba(31,58,55,0.08), transition: 250ms",
    previewBg: "#F4FAF8",
    previewText: "#1F3A37",
    previewRadius: "12px",
    previewBorder: "1px solid #E2F0EC",
    previewShadow: "0 4px 12px rgba(31,58,55,0.08)",
    previewAccent: "#38A89D",
  },
  {
    id: "app-warm-paper",
    name: "天青",
    category: "应用主题",
    keywords: "淡蓝灰基底、天青点缀、清雅通透、衬线优雅",
    primaryColors: "天青 #2788D9、纯白 #FFFFFF、深蓝灰 #1A2938",
    effects: "柔和阴影、平滑过渡（250ms）、细边框",
    bestFor: "文化品牌、阅读应用、教育平台、优雅展示",
    aiPromptKeywords: "设计天青雅致界面。使用：#F7FAFD背景、#FFFFFF卡片、#2788D9强调色、12px圆角、衬线字体、淡蓝灰基底、清雅通透",
    cssKeywords: "background: #F7FAFD, color: #1A2938, border-radius: 12px, font-family: 'Noto Serif SC', 'Songti SC', 'PingFang SC', serif, box-shadow: 0 4px 12px rgba(26,41,56,0.08), transition: 250ms",
    previewBg: "#F7FAFD",
    previewText: "#1A2938",
    previewRadius: "12px",
    previewBorder: "1px solid #E4EDF5",
    previewShadow: "0 4px 12px rgba(26,41,56,0.08)",
    previewAccent: "#2788D9",
  },
  {
    id: "app-parallax-narrative",
    name: "纸墨",
    category: "应用主题",
    keywords: "暖石白基底、衬线体、复古砖红点缀、叙事感、长过渡",
    primaryColors: "砖红 #B87A5C、纯白 #FFFFFF、暖深灰 #292524",
    effects: "双层柔和阴影、长过渡（600ms）、悬浮景深、细边框",
    bestFor: "文学博客、叙事网站、复古品牌、杂志排版",
    aiPromptKeywords: "设计纸墨叙事界面。使用：#FAFAF9背景、#FFFFFF卡片、#B87A5C强调色、6px小圆角、衬线字体、暖石白基底、复古砖红点缀、长过渡动画、双层阴影",
    cssKeywords: "background: #FAFAF9, color: #292524, border-radius: 6px, font-family: 'Noto Serif SC', Georgia, serif, box-shadow: 0 1px 2px rgba(41,37,36,0.04), transition: 600ms cubic-bezier(0.22, 0.61, 0.36, 1)",
    previewBg: "#FAFAF9",
    previewText: "#292524",
    previewRadius: "6px",
    previewBorder: "1px solid #E7E5E4",
    previewShadow: "0 1px 2px rgba(41,37,36,0.04)",
    previewAccent: "#B87A5C",
  },
  {
    id: "app-memphis",
    name: "孟菲斯",
    category: "应用主题",
    keywords: "暖白基底、柔粉点缀、年轻化创意、活泼明快、DM Sans",
    primaryColors: "柔粉 #F472A8、纯白 #FFFFFF、近黑 #1A1A1A",
    effects: "轻阴影、快速过渡（150ms）、无发光",
    bestFor: "创意agency、年轻产品、趣味平台",
    aiPromptKeywords: "设计孟菲斯活力界面。使用：#FDFCFA背景、#FFFFFF卡片、#F472A8强调色、8px圆角、DM Sans字体、暖白基底、柔粉点缀、年轻化创意",
    cssKeywords: "background: #FDFCFA, color: #1A1A1A, border-radius: 8px, font-family: 'DM Sans', 'PingFang SC', sans-serif, box-shadow: 0 2px 4px rgba(26,26,26,0.06), transition: 150ms",
    previewBg: "#FDFCFA",
    previewText: "#1A1A1A",
    previewRadius: "8px",
    previewBorder: "1px solid #EDEAE4",
    previewShadow: "0 2px 4px rgba(26,26,26,0.06)",
    previewAccent: "#F472A8",
  },
  {
    id: "app-millennial",
    name: "千禧",
    category: "应用主题",
    keywords: "淡紫白基底、紫罗兰点缀、柔和梦幻、圆润亲和、Nunito",
    primaryColors: "紫罗兰 #A855F7、纯白 #FFFFFF、深紫灰 #1E1B2E",
    effects: "柔和阴影、弹性过渡（280ms）、无发光",
    bestFor: "社交应用、年轻品牌、创意平台",
    aiPromptKeywords: "设计千禧梦幻界面。使用：#FBF8FF背景、#FFFFFF卡片、#A855F7强调色、8px圆角、Nunito圆体字体、淡紫白基底、柔和梦幻",
    cssKeywords: "background: #FBF8FF, color: #1E1B2E, border-radius: 8px, font-family: 'Nunito', 'PingFang SC', sans-serif, box-shadow: 0 4px 8px rgba(30,27,46,0.08), transition: 280ms cubic-bezier(0.34, 1.4, 0.4, 1)",
    previewBg: "#FBF8FF",
    previewText: "#1E1B2E",
    previewRadius: "8px",
    previewBorder: "1px solid #E4E0EE",
    previewShadow: "0 4px 8px rgba(30,27,46,0.08)",
    previewAccent: "#A855F7",
  },
  {
    id: "app-deep-space-blue",
    name: "星夜",
    category: "应用主题",
    keywords: "深邃星空蓝基底、磨砂玻璃分层、柔和星空浅蓝、科技感",
    primaryColors: "星空蓝 #43A0F5、深蓝 #0B1428、浅蓝 #B0C8E8",
    effects: "背景模糊（16px）、径向渐变光晕、深色阴影、柔和过渡（300ms）",
    bestFor: "科技面板、数据可视化、夜间应用、金融监控",
    aiPromptKeywords: "设计星夜科技界面。使用：#0B1428深蓝背景、#1A2D4D卡片、#43A0F5强调色、12px圆角、Inter字体、磨砂玻璃效果、径向渐变光晕、深色阴影",
    cssKeywords: "background: #0B1428, color: #EDF4FF, border-radius: 12px, font-family: 'Inter', sans-serif, backdrop-filter: blur(16px), box-shadow: 0 4px 14px rgba(0,0,0,0.30), transition: 300ms",
    previewBg: "#0B1428",
    previewText: "#EDF4FF",
    previewRadius: "12px",
    previewBorder: "1px solid rgba(100, 150, 220, 0.18)",
    previewShadow: "0 4px 14px rgba(0,0,0,0.30)",
    previewAccent: "#43A0F5",
  },
  {
    id: "app-twilight-purple",
    name: "暮紫",
    category: "应用主题",
    keywords: "暮紫深靛基底、哑光磨砂玻璃、柔雾紫罗兰、神秘优雅",
    primaryColors: "紫罗兰 #B278E0、深靛 #18142E、柔雾紫 #C8BEE0",
    effects: "背景模糊（14px）、径向渐变光晕、深色阴影、柔和过渡（300ms）",
    bestFor: "高端SaaS、创意平台、夜间应用、艺术展示",
    aiPromptKeywords: "设计暮紫优雅界面。使用：#18142E深靛背景、#3D3660卡片、#B278E0强调色、12px圆角、Inter字体、哑光磨砂玻璃、径向渐变光晕",
    cssKeywords: "background: #18142E, color: #F0EBFA, border-radius: 12px, font-family: 'Inter', sans-serif, backdrop-filter: blur(14px), box-shadow: 0 4px 14px rgba(0,0,0,0.30), transition: 300ms",
    previewBg: "#18142E",
    previewText: "#F0EBFA",
    previewRadius: "12px",
    previewBorder: "1px solid #4A4270",
    previewShadow: "0 4px 14px rgba(0,0,0,0.30)",
    previewAccent: "#B278E0",
  },
  {
    id: "app-gov-blue",
    name: "沉稳深蓝",
    category: "商务企业",
    keywords: "政务系统、国企后台、政府管理平台、规范严谨、轻量化、板式整洁",
    primaryColors: "主色调深蓝色 #0052CC，辅助色浅蓝、中性灰",
    effects: "无渐变，无玻璃拟态，轻薄弱阴影，简约实体边框",
    bestFor: "政府监管平台、国资企业管理、设备监控、审批流程系统",
    aiPromptKeywords: "国企政务后台页面，纯白/浅灰底色，不要渐变背景。卡片圆角6px，简洁矩形布局，禁止大圆角。主按钮深蓝色，文字对比度高，排版规整。去除花哨装饰，不使用粉、紫等高饱和颜色，风格严肃规范。列表/卡片布局清晰，分割线使用浅灰色实线。",
    cssKeywords: "solid borders, subtle shadow, low rounded, flat design, no gradient",
    previewBg: "#F5F7FA",
    previewText: "#1D2129",
    previewRadius: "6px",
    previewBorder: "1px solid #DCDFE6",
    previewShadow: "0 1px 3px rgba(0,0,0,0.08)",
    previewAccent: "#0052CC",
  },
  {
    id: "app-enterprise-navy",
    name: "商务藏青",
    category: "商务企业",
    keywords: "企业运维、设备管理、内部管控、沉稳内敛、冷调",
    primaryColors: "藏青 #1A365D、纯白 #FFFFFF、深灰蓝 #4A5568",
    effects: "无渐变、轻阴影、实体边框、冷调",
    bestFor: "大中型企业运维、设备管理、内部管控平台",
    aiPromptKeywords: "企业运维后台页面，纯白/浅灰底色，不要渐变背景。卡片圆角5px，简洁矩形布局。主按钮藏青色，状态标签使用低饱和绿、红色。不使用柔和渐变背景，卡片简约，线条干净。",
    cssKeywords: "solid borders, subtle shadow, low rounded, flat design, no gradient",
    previewBg: "#F8FAFC",
    previewText: "#1A202C",
    previewRadius: "5px",
    previewBorder: "1px solid #E2E8F0",
    previewShadow: "0 1px 3px rgba(0,0,0,0.07)",
    previewAccent: "#1A365D",
  },
  {
    id: "app-official-gray",
    name: "中性雅灰",
    category: "商务企业",
    keywords: "审计、档案、统计、极简中性灰、低视觉冲击",
    primaryColors: "深灰 #4A5568、纯白 #FFFFFF、浅灰 #F7FAFC",
    effects: "无渐变、极简阴影、实体边框、几乎无装饰",
    bestFor: "审计、档案、统计类偏严肃后台",
    aiPromptKeywords: "极简中性灰官方后台，纯白/浅灰底色，不要渐变背景。卡片圆角4px，最严肃最小圆角。主色深灰，仅重要操作按钮突出。几乎无多余装饰，依靠线条与间距区分模块。适合长时间查看大量表格、台账。",
    cssKeywords: "solid borders, minimal shadow, low rounded, flat design, no gradient",
    previewBg: "#F7FAFC",
    previewText: "#171923",
    previewRadius: "4px",
    previewBorder: "1px solid #E2E8F0",
    previewShadow: "0 1px 3px rgba(0,0,0,0.06)",
    previewAccent: "#4A5568",
  },
  {
    id: "app-mountain-cyan",
    name: "山河青蓝",
    category: "商务企业",
    keywords: "能源、水利、自然资源、工程、青绿稳重",
    primaryColors: "青蓝 #007C85、纯白 #FFFFFF、浅青灰 #F6FAFB",
    effects: "无渐变、轻阴影、实体边框、青绿稳重",
    bestFor: "水利、自然资源、基建、工程、能源国企",
    aiPromptKeywords: "工程国企后台页面，青绿色主调，扁平化设计。页面浅青灰纯色背景，无渐变。卡片圆角6px，简洁实线分割。适合工程项目、资源监控系统，风格严谨务实。在线状态使用低饱和青绿色标签，避免鲜艳亮色。",
    cssKeywords: "solid borders, subtle shadow, low rounded, flat design, no gradient",
    previewBg: "#F6FAFB",
    previewText: "#1A292B",
    previewRadius: "6px",
    previewBorder: "1px solid #D0E4E6",
    previewShadow: "0 1px 3px rgba(0,0,0,0.07)",
    previewAccent: "#007C85",
  },
  {
    id: "app-finance-indigo",
    name: "金融深靛",
    category: "商务企业",
    keywords: "财务、风控、资产、台账、金融、深靛蓝",
    primaryColors: "深靛 #2D3E70、纯白 #FFFFFF、浅靛灰 #F7F8FC",
    effects: "无渐变、轻阴影、实体边框、专业冷静",
    bestFor: "集团财务、风控、资产台账、投融资、金融类国企后台",
    aiPromptKeywords: "金融集团企业后台，深靛蓝主色，极简正式。大量表格、台账布局优先。弱化装饰元素，重视数据可读性。禁止柔和渐变，布局规整对齐，适合长时间查看财务报表。",
    cssKeywords: "solid borders, subtle shadow, low rounded, flat design, no gradient",
    previewBg: "#F7F8FC",
    previewText: "#1C202C",
    previewRadius: "5px",
    previewBorder: "1px solid #D9DCEC",
    previewShadow: "0 1px 3px rgba(0,0,0,0.07)",
    previewAccent: "#2D3E70",
  },
  {
    id: "app-official-green",
    name: "稳重墨绿",
    category: "商务企业",
    keywords: "生态、农林、安监、政务监管、墨绿",
    primaryColors: "墨绿 #2C5C48、纯白 #FFFFFF、浅绿灰 #F7FAF8",
    effects: "无渐变、轻阴影、实体边框、生态稳重",
    bestFor: "生态环境、农林、应急安监、自然资源监管平台",
    aiPromptKeywords: "生态安监政务管理平台，墨绿色主色调，扁平化严谨风格。页面纯色浅绿灰背景，无装饰渐变。适合监管巡查、资源台账页面，色彩克制不刺眼。",
    cssKeywords: "solid borders, subtle shadow, low rounded, flat design, no gradient",
    previewBg: "#F7FAF8",
    previewText: "#1A2420",
    previewRadius: "6px",
    previewBorder: "1px solid #D2E0D9",
    previewShadow: "0 1px 3px rgba(0,0,0,0.07)",
    previewAccent: "#2C5C48",
  },
  {
    id: "app-standard-red",
    name: "规范砖红",
    category: "商务企业",
    keywords: "党建、国资、政务审批、党政、庄重砖红",
    primaryColors: "砖红 #9E2B2B、纯白 #FFFFFF、浅砖红灰 #FCF7F7",
    effects: "无渐变、极小圆角、轻阴影、庄重正统",
    bestFor: "党政平台、党建系统、国资管理、行政审批平台",
    aiPromptKeywords: "党政政务审批后台，庄重砖红色主色，风格严肃正统。圆角偏小，布局工整对称。禁止任何柔和渐变、花哨装饰，优先表格、表单布局，适用于党建、国资、公文审批系统。",
    cssKeywords: "solid borders, subtle shadow, low rounded, flat design, no gradient",
    previewBg: "#FCF7F7",
    previewText: "#291C1C",
    previewRadius: "4px",
    previewBorder: "1px solid #E9D3D3",
    previewShadow: "0 1px 3px rgba(0,0,0,0.06)",
    previewAccent: "#9E2B2B",
  },
  {
    id: "app-steel-blue",
    name: "冷调钢蓝",
    category: "商务企业",
    keywords: "工业制造、物联网、设备运维、工控、冷钢蓝",
    primaryColors: "钢蓝 #335577、纯白 #FFFFFF、浅钢蓝灰 #F5F8FB",
    effects: "无渐变、轻阴影、实体边框、工业化冷静",
    bestFor: "工业制造、物联网、设备运维、工控、监控平台",
    aiPromptKeywords: "工业物联网设备运维后台，冷钢蓝色，冷静工业化风格。适配服务器、工作站监控卡片页面。页面纯色浅灰蓝背景，卡片简洁，在线/离线状态标识清晰，不使用柔和渐变装饰。",
    cssKeywords: "solid borders, subtle shadow, low rounded, flat design, no gradient",
    previewBg: "#F5F8FB",
    previewText: "#1E2933",
    previewRadius: "5px",
    previewBorder: "1px solid #D0DCE8",
    previewShadow: "0 1px 3px rgba(0,0,0,0.07)",
    previewAccent: "#335577",
  },
  // ========== 通用设计风格 ==========
  { id: "minimalism", name: "极简瑞士风", category: "极简现代", keywords: "干净、简洁、开阔、功能导向、留白、高对比", primaryColors: "单色、黑 #000000、白 #FFFFFF", effects: "微妙悬停、平滑过渡、锐利阴影", bestFor: "企业应用、后台面板、文档站点、SaaS", aiPromptKeywords: "设计一个极简落地页。使用：大量留白、几何布局、无衬线字体、高对比", cssKeywords: "display: grid, gap: 2rem, font-family: sans-serif, clean borders", previewBg: "#FFFFFF", previewText: "#000000", previewRadius: "0px", previewBorder: "2px solid #000000", previewShadow: "none" },
  { id: "neumorphism", name: "柔和拟态", category: "创意艺术", keywords: "柔和UI、浮雕、凹雕、凸面、凹面、光源感", primaryColors: "浅粉彩：柔蓝 #C8E0F4、柔粉 #F5E0E8、柔灰 #E8E8E8", effects: "柔和多层阴影、按压反馈（150ms）", bestFor: "健康/养生应用、冥想平台、健身追踪", aiPromptKeywords: "创建柔和拟态UI，使用浅粉彩、圆角（12-16px）", cssKeywords: "border-radius: 12-16px, box-shadow: -5px -5px 15px, background: linear-gradient", previewBg: "#E8E8E8", previewText: "#8899aa", previewRadius: "12px", previewBorder: "none", previewShadow: "-6px -6px 14px rgba(255,255,255,0.7), 6px 6px 14px rgba(0,0,0,0.15)" },
  { id: "glassmorphism", name: "玻璃拟态", category: "创意艺术", keywords: "磨砂玻璃、透明、模糊背景、层次感", primaryColors: "半透明白：rgba(255,255,255,0.1-0.3)", effects: "背景模糊（10-20px）、细边框、光线反射", bestFor: "现代SaaS、金融面板、高端企业", aiPromptKeywords: "设计玻璃拟态界面，使用背景模糊（10-20px）", cssKeywords: "backdrop-filter: blur(15px), background: rgba(255,255,255,0.15)", previewBg: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", previewText: "rgba(255,255,255,0.9)", previewRadius: "12px", previewBorder: "1px solid rgba(255,255,255,0.3)", previewShadow: "0 8px 32px rgba(31,38,135,0.37)" },
  { id: "brutalism", name: "粗犷主义", category: "创意艺术", keywords: " raw、不加修饰、 stark、高对比、纯文字、显式边框", primaryColors: "原色：红 #FF0000、蓝 #0000FF、黄 #FFFF00、黑 #000000", effects: "无平滑过渡（即时）、尖角（0px）、粗体排版", bestFor: "设计作品集、艺术项目、反文化品牌", aiPromptKeywords: "创建粗犷主义设计，使用纯原色、 stark 美学", cssKeywords: "border-radius: 0px, transition: none, font-weight: 700+", previewBg: "#FFFFFF", previewText: "#FF0000", previewRadius: "0px", previewBorder: "3px solid #0000FF", previewShadow: "4px 4px 0px #FFFF00" },
  { id: "hyperrealism", name: "3D超写实", category: "创意艺术", keywords: "深度、真实纹理、3D模型、空间导航、触感", primaryColors: "深海军蓝 #001F3F、森林绿 #228B22、勃艮第红 #800020", effects: "WebGL/Three.js 3D、真实阴影、物理光照、视差", bestFor: "游戏、产品展示、沉浸式体验、高端电商", aiPromptKeywords: "构建沉浸式3D界面，使用真实纹理、3D模型、复杂阴影", cssKeywords: "transform: translate3d, perspective: 1000px, WebGL canvas", previewBg: "linear-gradient(145deg, #001F3F, #0a2a5c)", previewText: "#FFD700", previewRadius: "8px", previewBorder: "none", previewShadow: "inset 0 0 20px rgba(0,0,0,0.5), 0 10px 30px rgba(0,0,0,0.4)" },
  { id: "vibrant", name: "活力区块", category: "创意艺术", keywords: " bold、活力、趣味、区块布局、几何图形", primaryColors: "霓虹绿 #39FF14、电光紫 #BF00FF、鲜艳粉 #FF1493", effects: "大间距（48px+）、动态图案、 bold 悬停", bestFor: "初创公司、创意 agency、游戏、社交媒体", aiPromptKeywords: "设计充满活力的界面，使用 bold 区块布局、几何图形", cssKeywords: "display: flex/grid with large gaps (48px+), font-size: 32px+", previewBg: "linear-gradient(45deg, #39FF14, #BF00FF, #FF1493)", previewText: "#FFFFFF", previewRadius: "0px", previewBorder: "none", previewShadow: "none" },
  { id: "dark-oled", name: "暗黑模式", category: "创意艺术", keywords: "暗色主题、弱光、高对比、深黑、午夜蓝", primaryColors: "深黑 #000000、深灰 #121212、午夜蓝 #0A0E27", effects: "微光晕（text-shadow）、暗到亮过渡、低白光发射", bestFor: "夜间应用、代码平台、娱乐、OLED设备", aiPromptKeywords: "创建OLED优化的暗色界面，使用深黑、深灰", cssKeywords: "background: #000000, color: #FFFFFF, text-shadow: 0 0 10px neon-color", previewBg: "#000000", previewText: "#39FF14", previewRadius: "8px", previewBorder: "1px solid #333", previewShadow: "0 0 12px rgba(57,255,20,0.3)" },
  { id: "claymorphism", name: "黏土拟态", category: "创意艺术", keywords: "柔和3D、厚重、趣味、玩具感、泡泡感、粗边框", primaryColors: "粉彩：柔桃 #FDBCB4、婴儿蓝 #ADD8E6、薄荷 #98FF98", effects: "内外阴影（柔和）、按压反馈（200ms ease-out）、蓬松元素", bestFor: "教育应用、儿童应用、SaaS平台、创意工具", aiPromptKeywords: "设计趣味玩具感界面，使用柔和3D、厚重元素、泡泡美学", cssKeywords: "border-radius: 16-24px, border: 3-4px solid, box-shadow: inset -2px -2px 8px", previewBg: "#FDBCB4", previewText: "#8B5A3C", previewRadius: "20px", previewBorder: "3px solid #E8A598", previewShadow: "inset -4px -4px 10px rgba(255,255,255,0.6), 4px 4px 10px rgba(0,0,0,0.15)" },
  { id: "aurora", name: "极光渐变", category: "创意艺术", keywords: "鲜艳渐变、平滑融合、极光效果、网格渐变", primaryColors: "互补色：蓝-橙、紫-黄、电光蓝 #0080FF", effects: "大面积流动CSS/SVG渐变、8-12s微妙动画、色彩分层深度", bestFor: "现代SaaS、创意 agency、品牌、音乐平台", aiPromptKeywords: "创建极光渐变界面，使用网格渐变、平滑色彩混合", cssKeywords: "background: conic-gradient or radial-gradient, animation: @keyframes gradient (8-12s)", previewBg: "linear-gradient(135deg, #0080FF, #BF00FF, #FF1493, #00FFFF)", previewText: "#FFFFFF", previewRadius: "16px", previewBorder: "none", previewShadow: "0 4px 20px rgba(0,128,255,0.3)" },
  { id: "retro-futurism", name: "复古未来", category: "创意艺术", keywords: "复古科幻、80年代美学、霓虹光晕、几何图案、CRT扫描线", primaryColors: "霓虹蓝 #0080FF、热粉 #FF006E、青 #00FFFF、深黑 #1A1A2E", effects: "CRT扫描线、霓虹光晕（text-shadow+box-shadow）、故障效果", bestFor: "游戏、娱乐、音乐平台、科技品牌、赛博朋克", aiPromptKeywords: "构建复古未来界面，使用霓虹色、深黑背景、80年代美学", cssKeywords: "color: neon colors, text-shadow: 0 0 10px neon, background: #000", previewBg: "#0a0a1a", previewText: "#FF006E", previewRadius: "0px", previewBorder: "1px solid #0080FF", previewShadow: "0 0 10px rgba(255,0,110,0.5)" },
  { id: "flat", name: "扁平设计", category: "极简现代", keywords: "2D、极简、 bold 色、无阴影、干净线条、简单形状", primaryColors: "纯色明亮：红、橙、蓝、绿，有限调色板（最多4-6色）", effects: "无渐变/阴影、简单悬停（颜色/透明度变化）、快速加载", bestFor: "网页应用、移动应用、跨平台、初创MVP、SaaS", aiPromptKeywords: "创建扁平2D界面，使用 bold 色、无阴影/渐变、干净线条", cssKeywords: "box-shadow: none, background: solid color, border-radius: 0-4px", previewBg: "#F97316", previewText: "#FFFFFF", previewRadius: "2px", previewBorder: "none", previewShadow: "none" },
  { id: "liquid-glass", name: "液态玻璃", category: "创意艺术", keywords: "流动玻璃、变形、平滑过渡、流体效果、半透明", primaryColors: "鲜艳彩虹色、半透明底色配合透明度变化", effects: "变形元素（SVG/CSS）、流体动画（400-600ms曲线）、动态模糊", bestFor: "高端SaaS、高端电商、创意平台、奢侈品作品集", aiPromptKeywords: "创建高端液态玻璃效果，使用变形形状、流动动画", cssKeywords: "animation: morphing SVG paths (400-600ms), backdrop-filter: blur + saturate", previewBg: "linear-gradient(120deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))", previewText: "#FFFFFF", previewRadius: "24px", previewBorder: "1px solid rgba(255,255,255,0.2)", previewShadow: "0 8px 32px rgba(31,38,135,0.2)", previewAccent: "linear-gradient(90deg, #FF00FF, #00FFFF)" },
  { id: "motion-driven", name: "动效驱动", category: "创意艺术", keywords: "重动画、微交互、平滑过渡、滚动效果、视差", primaryColors: " bold 色强调动感、高对比动画、动态渐变", effects: "滚动动画（Intersection Observer）、悬停（300-400ms）、入场、视差（3-5层）", bestFor: "作品集网站、叙事平台、交互体验", aiPromptKeywords: "构建重动画界面，使用滚动触发动画、视差滚动", cssKeywords: "animation: @keyframes scroll-reveal, transform: translateY/X, will-change: transform", previewBg: "linear-gradient(90deg, #FF0080, #7928CA, #FF0080)", previewText: "#FFFFFF", previewRadius: "12px", previewBorder: "none", previewShadow: "0 4px 15px rgba(255,0,128,0.3)" },
  { id: "micro-interactions", name: "微交互", category: "创意艺术", keywords: "小动画、手势驱动、触感反馈、微妙动画", primaryColors: "微妙色彩偏移（10-20%）、反馈色：绿 #22C55E、红 #EF4444", effects: "小悬停（50-100ms）、加载动画、成功/错误状态动画、手势触发", bestFor: "移动应用、触屏UI、效率工具、消费应用", aiPromptKeywords: "设计愉悦微交互：小50-100ms动画、手势响应", cssKeywords: "animation: short 50-100ms, transition: hover states, :active for press", previewBg: "#F8FAFC", previewText: "#22C55E", previewRadius: "8px", previewBorder: "1px solid #E2E8F0", previewShadow: "0 2px 4px rgba(0,0,0,0.05)" },
  { id: "hero-centric", name: "首屏聚焦", category: "落地页", keywords: "大首屏区、吸睛标题、高对比CTA、产品展示", primaryColors: "品牌主色、白/浅色背景形成对比、强调色用于CTA", effects: "平滑滚动显现、首屏淡入动画、微妙背景视差", bestFor: "SaaS落地页、产品发布、服务落地页", aiPromptKeywords: "设计首屏聚焦落地页：全宽首屏、吸睛标题", cssKeywords: "min-height: 100vh, display: flex, align-items: center, background: linear-gradient", previewBg: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", previewText: "#FFFFFF", previewRadius: "0px", previewBorder: "none", previewShadow: "none" },
  { id: "conversion", name: "转化优化", category: "落地页", keywords: "表单导向、极简设计、单一CTA焦点、高对比、紧迫感元素", primaryColors: "品牌主色、高对比白/浅色背景、警告/紧迫感色", effects: "CTA悬停状态（颜色偏移、轻微缩放）、表单焦点动画、加载动画", bestFor: "电商产品页、免费试用注册、线索获取、SaaS定价", aiPromptKeywords: "设计转化优化落地页：单一主CTA、最小干扰", cssKeywords: "form with focus states, input:focus ring, button: primary color high contrast", previewBg: "#FFFFFF", previewText: "#EA580C", previewRadius: "8px", previewBorder: "2px solid #EA580C", previewShadow: "none" },
  { id: "feature-rich", name: "功能展示", category: "落地页", keywords: "多特性区块、网格布局、利益卡片、视觉特性演示", primaryColors: "品牌主色、明亮副色用于特性卡片、对比强调色用于CTA", effects: "卡片悬停效果（抬升/缩放）、滚动图标动画、特性切换动画", bestFor: "企业SaaS、软件工具落地页、平台服务", aiPromptKeywords: "设计功能展示落地页：网格布局展示特性（3-4列）", cssKeywords: "display: grid, grid-template-columns: repeat(auto-fit, minmax(280px, 1fr))", previewBg: "#F8FAFC", previewText: "#1E293B", previewRadius: "12px", previewBorder: "1px solid #E2E8F0", previewShadow: "0 4px 6px rgba(0,0,0,0.05)" },
  { id: "data-dense", name: "数据密集", category: "BI/分析", keywords: "多图表/组件、数据表格、KPI卡片、最小间距、网格布局", primaryColors: "中性主色（浅灰/白 #F5F5F5）、数据色（蓝/绿/红）", effects: "悬停提示、点击图表缩放、行悬停高亮、平滑筛选动画", bestFor: "商业智能面板、金融分析、企业报表", aiPromptKeywords: "设计数据密集面板：多图表组件、KPI卡片行、数据表格", cssKeywords: "display: grid, grid-template-columns: repeat(12, 1fr), gap: 8px", previewBg: "#F5F5F5", previewText: "#2563EB", previewRadius: "4px", previewBorder: "1px solid #E2E8F0", previewShadow: "none" },
  { id: "heatmap", name: "热力图", category: "BI/分析", keywords: "色码网格/矩阵、数据强度可视化、地理热力图", primaryColors: "渐变尺度：冷（蓝 #0080FF）到热（红 #FF0000）、中性中间（白/黄）", effects: "数据变化时的色彩渐变过渡、悬停单元格高亮、提示显现", bestFor: "地理分析、性能矩阵、相关性分析", aiPromptKeywords: "设计热力图可视化：色彩渐变尺度（冷到热）、单元格网格", cssKeywords: "display: grid, background: linear-gradient for legend, cell hover states", previewBg: "linear-gradient(90deg, #0080FF, #FFFFFF, #FF0000)", previewText: "#000000", previewRadius: "4px", previewBorder: "none", previewShadow: "none" },
  { id: "executive", name: "高管看板", category: "BI/分析", keywords: "高层摘要、KPI聚焦、干净图表、最小杂乱、战略视角", primaryColors: "专业蓝和灰、微妙强调色用于告警", effects: "平滑数字递增动画、微妙悬停显现、干净过渡", bestFor: "C级高管、战略概览、董事会演示", aiPromptKeywords: "设计高管看板：高层KPI摘要、干净极简图表", cssKeywords: "KPI cards with large numbers, clean chart design, minimal padding", previewBg: "#FFFFFF", previewText: "#0F172A", previewRadius: "8px", previewBorder: "1px solid #E2E8F0", previewShadow: "0 2px 8px rgba(0,0,0,0.04)" },
  { id: "realtime", name: "实时监控", category: "BI/分析", keywords: "实时数据流、状态指示器、告警面板、时序图表", primaryColors: "状态色：绿（正常）、琥珀（警告）、红（严重）、中性暗底", effects: "实时指示器脉冲动画、平滑数据更新、告警闪烁效果", bestFor: "DevOps监控、IoT面板、系统状态、网络监控", aiPromptKeywords: "设计实时监控面板：实时数据流、状态指示器", cssKeywords: "Live indicator pulse animation, smooth chart updates, alert panel styling", previewBg: "#0F172A", previewText: "#22C55E", previewRadius: "6px", previewBorder: "1px solid #334155", previewShadow: "0 0 8px rgba(34,197,94,0.4)" },
  { id: "bento", name: "便当盒网格", category: "创意艺术", keywords: "模块化网格布局、卡片区块、有序内容块、视觉层次", primaryColors: "柔和中性背景、鲜艳卡片强调色、清晰对比", effects: "卡片悬停抬升、平滑布局过渡、微妙阴影深度", bestFor: "产品展示、作品集网站、内容密集型落地页", aiPromptKeywords: "设计便当盒网格布局：模块化卡片区块、有序内容块", cssKeywords: "grid-template-columns with varied span sizes, card-based layout, gap spacing", previewBg: "#F8FAFC", previewText: "#1E293B", previewRadius: "16px", previewBorder: "1px solid #E2E8F0", previewShadow: "0 4px 12px rgba(0,0,0,0.08)" },
  { id: "cyberpunk", name: "赛博朋克", category: "创意艺术", keywords: "霓虹光晕、暗色背景、高科技美学、反乌托邦氛围、网格叠加", primaryColors: "霓虹青 #00FFFF、洋红 #FF00FF、电光黄 #FFFF00、深黑", effects: "故障效果、扫描线、霓虹闪烁、全息元素", bestFor: "游戏UI、科技演示、未来应用、娱乐平台", aiPromptKeywords: "设计赛博朋克UI：霓虹光晕效果、暗色背景、高科技美学", cssKeywords: "text-shadow: 0 0 10px cyan, background: #0a0a0a, grid overlays", previewBg: "#0a0a0a", previewText: "#00FFFF", previewRadius: "0px", previewBorder: "1px solid #FF00FF", previewShadow: "0 0 15px rgba(0,255,255,0.5)" },
  { id: "organic", name: "自然有机", category: "创意艺术", keywords: "自然灵感、流动形状、大地色调、植物元素、宁静感", primaryColors: "鼠尾草绿 #9CAF88、暖沙 #D4C5B5、软陶 #C4A77D、奶油色", effects: "平滑有机曲线、柔和淡入过渡、自然缓动", bestFor: " wellness 应用、可持续品牌、生活方式产品、水疗", aiPromptKeywords: "设计自然有机界面：自然灵感元素、流动形状", cssKeywords: "border-radius: varied organic curves, earthy color palette, gentle transitions", previewBg: "#F5F0E8", previewText: "#5C7A50", previewRadius: "24px", previewBorder: "none", previewShadow: "0 4px 12px rgba(92,122,80,0.15)" },
  { id: "ai-native", name: "AI原生", category: "创意艺术", keywords: "智能UI、预测元素、对话界面、自适应布局", primaryColors: "紫渐变 #7C3AED 到 #A78BFA、柔和白、微妙光晕", effects: "打字动画、思考指示器、平滑内容显现、闪烁加载", bestFor: "AI助手、聊天机器人、生成工具、智能平台", aiPromptKeywords: "设计AI原生界面：智能UI元素、对话布局", cssKeywords: "typing animation, thinking dots, shimmer loading, purple gradient accents", previewBg: "linear-gradient(135deg, #7C3AED, #A78BFA)", previewText: "#FFFFFF", previewRadius: "16px", previewBorder: "none", previewShadow: "0 0 20px rgba(124,58,237,0.3)" },
  { id: "memphis", name: "孟菲斯", category: "创意艺术", keywords: " bold 图案、几何形状、鲜艳色彩、趣味、80年代灵感", primaryColors: "亮粉、青、黄、黑白图案", effects: "动态图案、旋转形状、 bold 悬停状态、趣味过渡", bestFor: "创意 agency、时尚品牌、年轻产品、趣味应用", aiPromptKeywords: "设计孟菲斯风格界面： bold 几何图案、鲜艳色彩", cssKeywords: "bold patterns, geometric clip-paths, vibrant color blocks", previewBg: "#FFD600", previewText: "#FF006E", previewRadius: "0px", previewBorder: "3px solid #000000", previewShadow: "4px 4px 0px #00CFFF" },
  { id: "vaporwave", name: "蒸汽波", category: "创意艺术", keywords: "复古数字、粉彩渐变、古典雕像、90年代互联网美学", primaryColors: "粉彩粉 #FFB6C1、青 #00CED1、日落橙、深紫", effects: "故障效果、CRT扭曲、色差、平滑渐变动画", bestFor: "艺术项目、音乐平台、复古游戏、创意作品集", aiPromptKeywords: "设计蒸汽波界面：粉彩渐变、复古数字美学", cssKeywords: "pastel gradients, chromatic aberration filter, retro typography", previewBg: "linear-gradient(180deg, #FF71CE, #01CDFE)", previewText: "#FFFFFF", previewRadius: "0px", previewBorder: "none", previewShadow: "none" },
  { id: "kinetic-typo", name: "动态文字", category: "创意艺术", keywords: "动画文字、动感标题、动态布局、文字作为视觉元素", primaryColors: "高对比黑/白、 bold 强调色", effects: "文字显现动画、滚动驱动文字效果、动态缩放", bestFor: "创意作品集、 agency 网站、品牌体验、编辑设计", aiPromptKeywords: "设计动态文字界面：动画文字、动感标题", cssKeywords: "text animations, scroll-driven transforms, dynamic font scaling", previewBg: "#000000", previewText: "#FFFFFF", previewRadius: "0px", previewBorder: "none", previewShadow: "none" },
  { id: "swiss2", name: "瑞士现代主义2.0", category: "极简现代", keywords: "网格基础、排版层次、功能美学、非对称平衡", primaryColors: "单色配单一 bold 强调色、高对比", effects: "精确网格对齐、微妙悬停显现、干净过渡", bestFor: "编辑网站、设计作品集、高端品牌、 agency", aiPromptKeywords: "设计瑞士现代主义2.0界面：精确网格布局、排版层次", cssKeywords: "strict grid alignment, asymmetric layouts, typographic scale system", previewBg: "#FFFFFF", previewText: "#000000", previewRadius: "0px", previewBorder: "2px solid #000000", previewShadow: "none" },
  // ========== 向导补充风格 ==========
  { id: "default", name: "标准现代", category: "极简现代", keywords: "标准现代、简洁专业、适用广泛、中性色调", primaryColors: "靛蓝 #6366F1、纯白 #FFFFFF、深灰 #1F2937", effects: "标准阴影、平滑过渡（200ms）、清晰层级", bestFor: "通用网页、企业官网、SaaS应用", aiPromptKeywords: "设计标准现代界面。使用：#F8FAFC背景、#FFFFFF卡片、#6366F1强调色、8px圆角、Inter无衬线字体、清晰层级、标准阴影", cssKeywords: "background: #F8FAFC, color: #1F2937, border-radius: 8px, font-family: 'Inter', sans-serif, box-shadow: 0 4px 6px rgba(0,0,0,0.05)", previewBg: "#F8FAFC", previewText: "#1F2937", previewRadius: "8px", previewBorder: "1px solid #E2E8F0", previewShadow: "0 4px 6px rgba(0,0,0,0.05)", previewAccent: "#6366F1" },
  { id: "pure-white", name: "纯白", category: "极简现代", keywords: "纯白背景、细线分割、极致干净、无干扰", primaryColors: "纯白 #FFFFFF、浅灰 #F8F8F8、深灰 #333333", effects: "细线边框、无阴影、极简排版", bestFor: "极简作品集、高端展示、阅读应用", aiPromptKeywords: "设计纯白极简界面。使用：#FFFFFF纯白背景、细线分割（1px #E5E5E5）、深灰文字、无阴影、极简排版", cssKeywords: "background: #FFFFFF, color: #333333, border: 1px solid #E5E5E5, box-shadow: none", previewBg: "#FFFFFF", previewText: "#333333", previewRadius: "0px", previewBorder: "1px solid #E5E5E5", previewShadow: "none", previewAccent: "#666666" },
  { id: "pure-black", name: "纯黑", category: "极简现代", keywords: "纯黑背景、OLED优化、高对比、沉浸", primaryColors: "纯黑 #000000、深灰 #121212、霓虹绿 #39FF14", effects: "霓虹光晕、暗到亮过渡、低白光", bestFor: "夜间应用、OLED设备、代码平台", aiPromptKeywords: "设计纯黑OLED界面。使用：#000000纯黑背景、#121212卡片、#39FF14霓虹强调色、高对比文字、微光晕效果", cssKeywords: "background: #000000, color: #FFFFFF, text-shadow: 0 0 10px rgba(57,255,20,0.3)", previewBg: "#000000", previewText: "#39FF14", previewRadius: "8px", previewBorder: "1px solid #333333", previewShadow: "0 0 12px rgba(57,255,20,0.3)" },
  { id: "gradient", name: "渐变", category: "创意艺术", keywords: "丰富渐变、色彩流动、活力现代、背景渐变", primaryColors: "紫蓝渐变 #667eea→#764ba2、白 #FFFFFF、珊瑚红 #FF6B6B", effects: "大面积渐变背景、卡片叠加、柔和阴影", bestFor: "现代SaaS、创意品牌、音乐平台", aiPromptKeywords: "设计渐变活力界面。使用：135度紫蓝渐变背景、白色内容卡片、珊瑚红强调色、16px圆角、卡片叠加在渐变上", cssKeywords: "background: linear-gradient(135deg, #667eea, #764ba2), card: #FFFFFF, border-radius: 16px", previewBg: "linear-gradient(135deg, #667eea, #764ba2)", previewText: "#FFFFFF", previewRadius: "16px", previewBorder: "none", previewShadow: "0 4px 20px rgba(0,0,0,0.15)" },
  { id: "skeuomorphism", name: "拟物化", category: "创意艺术", keywords: "真实材质、纹理光影、立体感、皮革金属", primaryColors: "米色 #f0f0f0、银灰 #d4d4d4、皮革棕 #8b4513", effects: "真实阴影、纹理叠加、光泽反射", bestFor: "音乐播放器、工具应用、复古设计", aiPromptKeywords: "设计拟物化界面。使用：真实材质纹理（皮革、金属）、复杂光影、立体感强、光泽反射效果", cssKeywords: "background-image with texture, box-shadow: inset and outset combined, border-radius: 4px", previewBg: "#f0f0f0", previewText: "#8b4513", previewRadius: "4px", previewBorder: "1px solid #c0c0c0", previewShadow: "inset 0 1px 0 rgba(255,255,255,0.8), 0 2px 4px rgba(0,0,0,0.2)" },
  { id: "editorial", name: "杂志排版", category: "创意艺术", keywords: "大标题、精致排版、图文混排、留白艺术", primaryColors: "暖白 #fafafa、近黑 #1a1a1a、金色 #c9a96e", effects: "优雅过渡、精致间距、衬线字体", bestFor: "杂志网站、博客、文化品牌", aiPromptKeywords: "设计杂志排版界面。使用：大标题（衬线字体）、大量留白、图文混排、精致排版、金色点缀", cssKeywords: "font-family: serif, large headings, generous whitespace, asymmetric layouts", previewBg: "#fafafa", previewText: "#1a1a1a", previewRadius: "0px", previewBorder: "none", previewShadow: "none", previewAccent: "#c9a96e" },
  { id: "dark-neon", name: "深色霓虹", category: "创意艺术", keywords: "深色背景、霓虹渐变、发光效果、未来感", primaryColors: "深黑 #0a0a0a、霓虹粉 #ff007f、霓虹青 #00f0ff", effects: "霓虹渐变发光、暗色背景、脉冲效果", bestFor: "夜店、游戏、科技展示", aiPromptKeywords: "设计深色霓虹界面。使用：#0a0a0a深黑背景、霓虹粉到青的渐变发光效果、发光边框", cssKeywords: "background: #0a0a0a, text-shadow: 0 0 10px gradient, border with glow", previewBg: "#0a0a0a", previewText: "#ff007f", previewRadius: "8px", previewBorder: "1px solid rgba(255,0,127,0.5)", previewShadow: "0 0 15px rgba(255,0,127,0.4)" },
  { id: "retro-pixel", name: "复古像素", category: "创意艺术", keywords: "8-bit像素、复古游戏、像素字体、经典色彩", primaryColors: "深灰 #202020、像素黄 #ffcc00、像素红 #ff5555", effects: "像素化边缘、无抗锯齿、8-bit动画", bestFor: "复古游戏、像素艺术、怀旧应用", aiPromptKeywords: "设计8-bit像素风格界面。使用：像素字体、复古游戏色彩、块状元素、无抗锯齿、经典8-bit美学", cssKeywords: "image-rendering: pixelated, font-family: monospace, sharp edges, 8-bit colors", previewBg: "#202020", previewText: "#ffcc00", previewRadius: "0px", previewBorder: "2px solid #ff5555", previewShadow: "none" },
  { id: "swiss", name: "瑞士风格", category: "极简现代", keywords: "网格系统、无衬线字体、客观理性、功能主义", primaryColors: "白 #ffffff、红 #dc2626、黑 #000000", effects: "精确对齐、无装饰、清晰层级", bestFor: "设计作品集、建筑品牌、信息设计", aiPromptKeywords: "设计瑞士风格界面。使用：严格网格系统、无衬线字体（Helvetica/Arial）、黑白主色配红色强调、客观理性排版", cssKeywords: "grid system, sans-serif, high contrast, asymmetric layouts, precise alignment", previewBg: "#ffffff", previewText: "#000000", previewRadius: "0px", previewBorder: "2px solid #dc2626", previewShadow: "none", previewAccent: "#dc2626" },
  { id: "bauhaus", name: "建筑网格", category: "创意艺术", keywords: "几何图形、原色、功能主义、红黄蓝", primaryColors: "白 #f5f5f5、红 #e63946、蓝 #457b9d", effects: "几何形状、原色块、功能优先", bestFor: "艺术网站、设计作品集、教育平台", aiPromptKeywords: "设计包豪斯风格界面。使用：几何图形（圆、三角、矩形）、原色（红、黄、蓝）、功能主义布局、无装饰", cssKeywords: "geometric shapes, primary colors, grid-based, functional layout", previewBg: "#f5f5f5", previewText: "#1a1a1a", previewRadius: "0px", previewBorder: "none", previewShadow: "none", previewAccent: "#e63946" },
  { id: "wabi-sabi", name: "日式极简", category: "极简现代", keywords: "侘寂美学、朴素自然、不完美之美、低饱和", primaryColors: "暖白 #f7f3ee、灰褐 #c4b7a6、深褐 #8c7b6c", effects: "自然纹理、不规则边缘、柔和过渡", bestFor: "茶室、生活方式、 wellness 应用", aiPromptKeywords: "设计侘寂日式极简界面。使用：暖白和大地色调、自然纹理、不规则边缘、大量留白、朴素之美", cssKeywords: "earthy tones, natural textures, irregular shapes, generous whitespace", previewBg: "#f7f3ee", previewText: "#8c7b6c", previewRadius: "4px", previewBorder: "1px solid #d4cfc7", previewShadow: "none" },
  { id: "liquid-metal", name: "液态金属", category: "创意艺术", keywords: "铬色反光、流动感、未来科技、金属光泽", primaryColors: "深蓝 #1a1a2e、铬银 #c0c0c0、霓虹红 #e94560", effects: "金属反光、流动变形、高光反射", bestFor: "科技产品、高端品牌、概念设计", aiPromptKeywords: "设计液态金属界面。使用：铬色反光表面、流动变形效果、金属光泽、高光反射、深蓝背景", cssKeywords: "metallic gradients, chrome effect, flowing shapes, reflective surfaces", previewBg: "#1a1a2e", previewText: "#c0c0c0", previewRadius: "12px", previewBorder: "1px solid rgba(192,192,192,0.3)", previewShadow: "0 0 20px rgba(192,192,192,0.2)" },
  { id: "paper", name: "纸质拟态", category: "创意艺术", keywords: "纸张堆叠、阴影层次、手工艺感、温暖", primaryColors: "暖白 #faf8f5、浅灰 #e8e4df、中灰 #d4cfc7", effects: "多层阴影模拟纸张堆叠、轻微纹理", bestFor: "笔记应用、手账、创意工具", aiPromptKeywords: "设计纸质拟态界面。使用：暖白色调、多层阴影模拟纸张堆叠、轻微纸张纹理、手工艺感", cssKeywords: "paper texture, layered shadows, warm whites, craft aesthetic", previewBg: "#faf8f5", previewText: "#5a5650", previewRadius: "2px", previewBorder: "1px solid #e8e4df", previewShadow: "0 1px 3px rgba(0,0,0,0.08), 0 4px 8px rgba(0,0,0,0.05)" },
  { id: "terminal", name: "终端代码", category: "创意艺术", keywords: "命令行界面、等宽字体、黑客风格、绿色文字", primaryColors: "深黑 #0c0c0c、荧光绿 #00ff00、暗绿 #003300", effects: "闪烁光标、扫描线、打字效果", bestFor: "开发者工具、技术文档、极客应用", aiPromptKeywords: "设计终端命令行界面。使用：#0c0c0c深黑背景、#00ff00荧光绿文字、等宽字体（Monaco/Consolas）、命令行提示符", cssKeywords: "background: #0c0c0c, color: #00ff00, font-family: monospace, terminal aesthetics", previewBg: "#0c0c0c", previewText: "#00ff00", previewRadius: "4px", previewBorder: "1px solid #1a1a1a", previewShadow: "inset 0 0 20px rgba(0,255,0,0.05)" },
  { id: "isometric", name: "3D等距", category: "创意艺术", keywords: "等距视角3D、立体感、几何块、透视", primaryColors: "浅蓝灰 #f0f4f8、紫 #6366f1、浅紫 #8b5cf6", effects: "等距投影、3D变换、几何块", bestFor: "产品展示、数据可视化、创意网站", aiPromptKeywords: "设计3D等距视角界面。使用：等距投影几何块、浅蓝灰背景、紫色强调、立体感强", cssKeywords: "transform: rotateX(60deg) rotateZ(-45deg), isometric projection, 3D blocks", previewBg: "#f0f4f8", previewText: "#6366f1", previewRadius: "8px", previewBorder: "none", previewShadow: "4px 4px 0px rgba(99,102,241,0.3)" },
  { id: "micro-3d", name: "微立体", category: "创意艺术", keywords: "微3D效果、柔和阴影、可爱亲和、圆润", primaryColors: "淡粉 #fff5f5、浅粉 #ffb6b6、珊瑚 #ff6b6b", effects: "微3D按压效果、柔和阴影、圆润形状", bestFor: "社交应用、可爱产品、轻量工具", aiPromptKeywords: "设计微立体可爱界面。使用：柔和粉色调、微3D按压效果、圆润形状、可爱亲和", cssKeywords: "soft shadows, rounded shapes, pastel colors, micro-3d press effect", previewBg: "#fff5f5", previewText: "#ff6b6b", previewRadius: "16px", previewBorder: "none", previewShadow: "0 4px 12px rgba(255,107,107,0.2)" },
];

export const COLOR_PALETTES: ColorPalette[] = [
  // ========== SemVis 应用主题配色 ==========
  {
    id: "app-minimalism", name: "素白",
    primary: "#475569", onPrimary: "#FFFFFF", secondary: "#64748B", onSecondary: "#FFFFFF",
    accent: "#475569", onAccent: "#FFFFFF", background: "#FAFAFA", foreground: "#1F2937",
    card: "#FFFFFF", cardForeground: "#1F2937", muted: "#F5F6F8", mutedForeground: "#6B7280",
    border: "#E8EAED", destructive: "#DC2626", onDestructive: "#FFFFFF", ring: "#475569",
    notes: "中性灰蓝主色、纯白卡片、极简层级、Inter字体"
  },
  {
    id: "app-mint-green", name: "薄荷",
    primary: "#38A89D", onPrimary: "#FFFFFF", secondary: "#4DB6AC", onSecondary: "#FFFFFF",
    accent: "#38A89D", onAccent: "#FFFFFF", background: "#F4FAF8", foreground: "#1F3A37",
    card: "#FFFFFF", cardForeground: "#1F3A37", muted: "#EDF6F3", mutedForeground: "#4A6B66",
    border: "#E2F0EC", destructive: "#DC2626", onDestructive: "#FFFFFF", ring: "#38A89D",
    notes: "薄荷青主色、极低饱和、清新自然、系统字体"
  },
  {
    id: "app-warm-paper", name: "天青",
    primary: "#2788D9", onPrimary: "#FFFFFF", secondary: "#4A9DE0", onSecondary: "#FFFFFF",
    accent: "#2788D9", onAccent: "#FFFFFF", background: "#F7FAFD", foreground: "#1A2938",
    card: "#FFFFFF", cardForeground: "#1A2938", muted: "#EEF4FA", mutedForeground: "#475A6E",
    border: "#E4EDF5", destructive: "#DC2626", onDestructive: "#FFFFFF", ring: "#2788D9",
    notes: "天青主色、衬线字体、淡蓝灰基底、清雅通透"
  },
  {
    id: "app-parallax-narrative", name: "纸墨",
    primary: "#B87A5C", onPrimary: "#FFFFFF", secondary: "#C99170", onSecondary: "#FFFFFF",
    accent: "#B87A5C", onAccent: "#FFFFFF", background: "#FAFAF9", foreground: "#292524",
    card: "#FFFFFF", cardForeground: "#292524", muted: "#F5F5F4", mutedForeground: "#44403C",
    border: "#E7E5E4", destructive: "#DC2626", onDestructive: "#FFFFFF", ring: "#B87A5C",
    notes: "砖红主色、衬线字体、暖石白基底、叙事感"
  },
  {
    id: "app-memphis", name: "孟菲斯",
    primary: "#F472A8", onPrimary: "#FFFFFF", secondary: "#F78FB8", onSecondary: "#1A1A1A",
    accent: "#F472A8", onAccent: "#FFFFFF", background: "#FDFCFA", foreground: "#1A1A1A",
    card: "#FFFFFF", cardForeground: "#1A1A1A", muted: "#F7F5F0", mutedForeground: "#4A4A4A",
    border: "#EDEAE4", destructive: "#DC2626", onDestructive: "#FFFFFF", ring: "#F472A8",
    notes: "柔粉主色、DM Sans字体、暖白基底、年轻化创意"
  },
  {
    id: "app-millennial", name: "千禧",
    primary: "#A855F7", onPrimary: "#FFFFFF", secondary: "#B878F9", onSecondary: "#FFFFFF",
    accent: "#A855F7", onAccent: "#FFFFFF", background: "#FBF8FF", foreground: "#1E1B2E",
    card: "#FFFFFF", cardForeground: "#1E1B2E", muted: "#F5F3FA", mutedForeground: "#4A4458",
    border: "#E4E0EE", destructive: "#DC2626", onDestructive: "#FFFFFF", ring: "#A855F7",
    notes: "紫罗兰主色、Nunito字体、淡紫白基底、柔和梦幻"
  },
  {
    id: "app-deep-space-blue", name: "星夜",
    primary: "#43A0F5", onPrimary: "#FFFFFF", secondary: "#5BB0F7", onSecondary: "#0B1428",
    accent: "#43A0F5", onAccent: "#FFFFFF", background: "#0B1428", foreground: "#EDF4FF",
    card: "#1A2D4D", cardForeground: "#EDF4FF", muted: "#233A60", mutedForeground: "#B0C8E8",
    border: "rgba(100, 150, 220, 0.18)", destructive: "#EF4444", onDestructive: "#FFFFFF", ring: "#43A0F5",
    notes: "星空蓝主色、深色主题、磨砂玻璃、科技感"
  },
  {
    id: "app-twilight-purple", name: "暮紫",
    primary: "#B278E0", onPrimary: "#FFFFFF", secondary: "#C090E8", onSecondary: "#FFFFFF",
    accent: "#B278E0", onAccent: "#FFFFFF", background: "#18142E", foreground: "#F0EBFA",
    card: "#3D3660", cardForeground: "#F0EBFA", muted: "#4A4270", mutedForeground: "#C8BEE0",
    border: "#4A4270", destructive: "#EF4444", onDestructive: "#FFFFFF", ring: "#B278E0",
    notes: "紫罗兰主色、深色主题、哑光磨砂、神秘优雅"
  },
  {
    id: "app-gov-blue", name: "沉稳深蓝",
    primary: "#0052CC", onPrimary: "#FFFFFF", secondary: "#6B778C", onSecondary: "#FFFFFF",
    accent: "#177DDC", onAccent: "#FFFFFF", background: "#F5F7FA", foreground: "#1D2129",
    card: "#FFFFFF", cardForeground: "#1D2129", muted: "#F0F2F5", mutedForeground: "#6B778C",
    border: "#DCDFE6", destructive: "#D93737", onDestructive: "#FFFFFF", ring: "#0052CC",
    notes: "深蓝主色、政务系统、稳重正式"
  },
  {
    id: "app-enterprise-navy", name: "商务藏青",
    primary: "#1A365D", onPrimary: "#FFFFFF", secondary: "#718096", onSecondary: "#FFFFFF",
    accent: "#2C5282", onAccent: "#FFFFFF", background: "#F8FAFC", foreground: "#1A202C",
    card: "#FFFFFF", cardForeground: "#1A202C", muted: "#EDF2F7", mutedForeground: "#718096",
    border: "#E2E8F0", destructive: "#C53030", onDestructive: "#FFFFFF", ring: "#1A365D",
    notes: "藏青主色、企业运维、沉稳内敛"
  },
  {
    id: "app-official-gray", name: "中性雅灰",
    primary: "#4A5568", onPrimary: "#FFFFFF", secondary: "#A0AEC0", onSecondary: "#FFFFFF",
    accent: "#718096", onAccent: "#FFFFFF", background: "#F7FAFC", foreground: "#171923",
    card: "#FFFFFF", cardForeground: "#171923", muted: "#EDF2F7", mutedForeground: "#A0AEC0",
    border: "#E2E8F0", destructive: "#C53030", onDestructive: "#FFFFFF", ring: "#4A5568",
    notes: "深灰主色、极简中性、低视觉冲击"
  },
  {
    id: "app-mountain-cyan", name: "山河青蓝",
    primary: "#007C85", onPrimary: "#FFFFFF", secondary: "#546E72", onSecondary: "#FFFFFF",
    accent: "#00949E", onAccent: "#FFFFFF", background: "#F6FAFB", foreground: "#1A292B",
    card: "#FFFFFF", cardForeground: "#1A292B", muted: "#E8F2F3", mutedForeground: "#546E72",
    border: "#D0E4E6", destructive: "#C83232", onDestructive: "#FFFFFF", ring: "#007C85",
    notes: "青蓝主色、自然资源、工程国企"
  },
  {
    id: "app-finance-indigo", name: "金融深靛",
    primary: "#2D3E70", onPrimary: "#FFFFFF", secondary: "#606782", onSecondary: "#FFFFFF",
    accent: "#3C5092", onAccent: "#FFFFFF", background: "#F7F8FC", foreground: "#1C202C",
    card: "#FFFFFF", cardForeground: "#1C202C", muted: "#EDEFF7", mutedForeground: "#606782",
    border: "#D9DCEC", destructive: "#B92F2F", onDestructive: "#FFFFFF", ring: "#2D3E70",
    notes: "深靛主色、金融财务、专业冷静"
  },
  {
    id: "app-official-green", name: "稳重墨绿",
    primary: "#2C5C48", onPrimary: "#FFFFFF", secondary: "#567064", onSecondary: "#FFFFFF",
    accent: "#397A5F", onAccent: "#FFFFFF", background: "#F7FAF8", foreground: "#1A2420",
    card: "#FFFFFF", cardForeground: "#1A2420", muted: "#EBF2EE", mutedForeground: "#567064",
    border: "#D2E0D9", destructive: "#C13434", onDestructive: "#FFFFFF", ring: "#2C5C48",
    notes: "墨绿主色、生态安监、政务监管"
  },
  {
    id: "app-standard-red", name: "规范砖红",
    primary: "#9E2B2B", onPrimary: "#FFFFFF", secondary: "#785858", onSecondary: "#FFFFFF",
    accent: "#B83737", onAccent: "#FFFFFF", background: "#FCF7F7", foreground: "#291C1C",
    card: "#FFFFFF", cardForeground: "#291C1C", muted: "#F6E9E9", mutedForeground: "#785858",
    border: "#E9D3D3", destructive: "#A62C2C", onDestructive: "#FFFFFF", ring: "#9E2B2B",
    notes: "砖红主色、党建国资、庄重正统"
  },
  {
    id: "app-steel-blue", name: "冷调钢蓝",
    primary: "#335577", onPrimary: "#FFFFFF", secondary: "#5F7488", onSecondary: "#FFFFFF",
    accent: "#426B91", onAccent: "#FFFFFF", background: "#F5F8FB", foreground: "#1E2933",
    card: "#FFFFFF", cardForeground: "#1E2933", muted: "#E7EEF5", mutedForeground: "#5F7488",
    border: "#D0DCE8", destructive: "#BB3030", onDestructive: "#FFFFFF", ring: "#335577",
    notes: "钢蓝主色、工业制造、物联网运维"
  },
  // ========== 通用配色方案 ==========
  { id: "saas", name: "通用SaaS", primary: "#2563EB", onPrimary: "#FFFFFF", secondary: "#3B82F6", onSecondary: "#FFFFFF", accent: "#EA580C", onAccent: "#FFFFFF", background: "#F8FAFC", foreground: "#1E293B", card: "#FFFFFF", cardForeground: "#1E293B", muted: "#E9EFF8", mutedForeground: "#64748B", border: "#E2E8F0", destructive: "#DC2626", onDestructive: "#FFFFFF", ring: "#2563EB", notes: "信任蓝 + 橙色CTA对比" },
  { id: "micro-saas", name: "轻量SaaS", primary: "#6366F1", onPrimary: "#FFFFFF", secondary: "#818CF8", onSecondary: "#0F172A", accent: "#059669", onAccent: "#FFFFFF", background: "#F5F3FF", foreground: "#1E1B4B", card: "#FFFFFF", cardForeground: "#1E1B4B", muted: "#EBEFF9", mutedForeground: "#64748B", border: "#E0E7FF", destructive: "#DC2626", onDestructive: "#FFFFFF", ring: "#6366F1", notes: "靛蓝主色 + 翠绿CTA" },
  { id: "ecommerce", name: "电商购物", primary: "#059669", onPrimary: "#FFFFFF", secondary: "#10B981", onSecondary: "#0F172A", accent: "#EA580C", onAccent: "#FFFFFF", background: "#ECFDF5", foreground: "#064E3B", card: "#FFFFFF", cardForeground: "#064E3B", muted: "#E8F1F3", mutedForeground: "#64748B", border: "#A7F3D0", destructive: "#DC2626", onDestructive: "#FFFFFF", ring: "#059669", notes: "成功绿 + 紧迫橙" },
  { id: "luxury", name: "奢品电商", primary: "#1C1917", onPrimary: "#FFFFFF", secondary: "#44403C", onSecondary: "#FFFFFF", accent: "#A16207", onAccent: "#FFFFFF", background: "#FAFAF9", foreground: "#0C0A09", card: "#FFFFFF", cardForeground: "#0C0A09", muted: "#E8ECF0", mutedForeground: "#64748B", border: "#D6D3D1", destructive: "#DC2626", onDestructive: "#FFFFFF", ring: "#1C1917", notes: "高端暗色 + 金色点缀" },
  { id: "b2b", name: "企业服务", primary: "#0F172A", onPrimary: "#FFFFFF", secondary: "#3B82F6", onSecondary: "#FFFFFF", accent: "#F59E0B", onAccent: "#0F172A", background: "#F8FAFC", foreground: "#1E293B", card: "#FFFFFF", cardForeground: "#1E293B", muted: "#E2E8F0", mutedForeground: "#64748B", border: "#CBD5E1", destructive: "#DC2626", onDestructive: "#FFFFFF", ring: "#0F172A", notes: "深海军蓝 + 琥珀强调" },
  { id: "finance", name: "金融数据", primary: "#0F766E", onPrimary: "#FFFFFF", secondary: "#14B8A6", onSecondary: "#0F172A", accent: "#D97706", onAccent: "#FFFFFF", background: "#F0FDFA", foreground: "#134E4A", card: "#FFFFFF", cardForeground: "#134E4A", muted: "#E0F2F1", mutedForeground: "#64748B", border: "#99F6E4", destructive: "#DC2626", onDestructive: "#FFFFFF", ring: "#0F766E", notes: "沉稳青绿 + 琥珀警示" },
  { id: "analytics", name: "数据分析", primary: "#7C3AED", onPrimary: "#FFFFFF", secondary: "#8B5CF6", onSecondary: "#FFFFFF", accent: "#06B6D4", onAccent: "#0F172A", background: "#FAF5FF", foreground: "#3B0764", card: "#FFFFFF", cardForeground: "#3B0764", muted: "#EDE9FE", mutedForeground: "#64748B", border: "#DDD6FE", destructive: "#DC2626", onDestructive: "#FFFFFF", ring: "#7C3AED", notes: "紫罗兰主色 + 青色数据点" },
  { id: "healthcare", name: "医疗健康", primary: "#0D9488", onPrimary: "#FFFFFF", secondary: "#14B8A6", onSecondary: "#0F172A", accent: "#F43F5E", onAccent: "#FFFFFF", background: "#F0FDFA", foreground: "#134E4A", card: "#FFFFFF", cardForeground: "#134E4A", muted: "#E0F2F1", mutedForeground: "#64748B", border: "#99F6E4", destructive: "#DC2626", onDestructive: "#FFFFFF", ring: "#0D9488", notes: "信任青 + 玫瑰警示" },
  { id: "education", name: "教育培训", primary: "#4F46E5", onPrimary: "#FFFFFF", secondary: "#6366F1", onSecondary: "#FFFFFF", accent: "#F59E0B", onAccent: "#0F172A", background: "#EEF2FF", foreground: "#1E1B4B", card: "#FFFFFF", cardForeground: "#1E1B4B", muted: "#E0E7FF", mutedForeground: "#64748B", border: "#C7D2FE", destructive: "#DC2626", onDestructive: "#FFFFFF", ring: "#4F46E5", notes: "智慧靛蓝 + 活力琥珀" },
  { id: "creative", name: "创意 agency", primary: "#EC4899", onPrimary: "#FFFFFF", secondary: "#F472B6", onSecondary: "#0F172A", accent: "#8B5CF6", onAccent: "#FFFFFF", background: "#FDF2F8", foreground: "#831843", card: "#FFFFFF", cardForeground: "#831843", muted: "#FCE7F3", mutedForeground: "#64748B", border: "#FBCFE8", destructive: "#DC2626", onDestructive: "#FFFFFF", ring: "#EC4899", notes: "大胆粉 + 紫创意" },
  { id: "portfolio", name: "个人作品集", primary: "#18181B", onPrimary: "#FFFFFF", secondary: "#52525B", onSecondary: "#FFFFFF", accent: "#F43F5E", onAccent: "#FFFFFF", background: "#FAFAFA", foreground: "#18181B", card: "#FFFFFF", cardForeground: "#18181B", muted: "#F4F4F5", mutedForeground: "#64748B", border: "#E4E4E7", destructive: "#DC2626", onDestructive: "#FFFFFF", ring: "#18181B", notes: "极简锌黑 + 玫瑰点缀" },
  { id: "gaming", name: "游戏电竞", primary: "#7C3AED", onPrimary: "#FFFFFF", secondary: "#8B5CF6", onSecondary: "#FFFFFF", accent: "#22C55E", onAccent: "#0F172A", background: "#1E1B4B", foreground: "#E0E7FF", card: "#2E2A5B", cardForeground: "#E0E7FF", muted: "#312E81", mutedForeground: "#94A3B8", border: "#4338CA", destructive: "#EF4444", onDestructive: "#FFFFFF", ring: "#7C3AED", notes: "暗紫电竞 + 霓虹绿" },
  { id: "ai-platform", name: "AI平台", primary: "#6366F1", onPrimary: "#FFFFFF", secondary: "#818CF8", onSecondary: "#0F172A", accent: "#A855F7", onAccent: "#FFFFFF", background: "#F5F3FF", foreground: "#1E1B4B", card: "#FFFFFF", cardForeground: "#1E1B4B", muted: "#EDE9FE", mutedForeground: "#64748B", border: "#DDD6FE", destructive: "#DC2626", onDestructive: "#FFFFFF", ring: "#6366F1", notes: "未来靛蓝 + 紫智能感" },
  { id: "fintech", name: "金融科技", primary: "#0369A1", onPrimary: "#FFFFFF", secondary: "#0EA5E9", onSecondary: "#0F172A", accent: "#0F766E", onAccent: "#FFFFFF", background: "#F0F9FF", foreground: "#0C4A6E", card: "#FFFFFF", cardForeground: "#0C4A6E", muted: "#E0F2FE", mutedForeground: "#64748B", border: "#BAE6FD", destructive: "#DC2626", onDestructive: "#FFFFFF", ring: "#0369A1", notes: "信任天蓝 + 稳重青绿" },
  { id: "productivity", name: "效率工具", primary: "#E11D48", onPrimary: "#FFFFFF", secondary: "#FB7185", onSecondary: "#0F172A", accent: "#F59E0B", onAccent: "#0F172A", background: "#FFF1F2", foreground: "#881337", card: "#FFFFFF", cardForeground: "#881337", muted: "#FFE4E6", mutedForeground: "#64748B", border: "#FECDD3", destructive: "#DC2626", onDestructive: "#FFFFFF", ring: "#E11D48", notes: "行动玫瑰 + 聚焦琥珀" },
  { id: "design-system", name: "设计系统", primary: "#171717", onPrimary: "#FFFFFF", secondary: "#525252", onSecondary: "#FFFFFF", accent: "#737373", onAccent: "#FFFFFF", background: "#FAFAFA", foreground: "#171717", card: "#FFFFFF", cardForeground: "#171717", muted: "#F5F5F5", mutedForeground: "#737373", border: "#E5E5E5", destructive: "#DC2626", onDestructive: "#FFFFFF", ring: "#171717", notes: "中性灰阶、高通用性" },
  { id: "smart-home", name: "智能家居", primary: "#0891B2", onPrimary: "#FFFFFF", secondary: "#22D3EE", onSecondary: "#0F172A", accent: "#84CC16", onAccent: "#0F172A", background: "#ECFEFF", foreground: "#164E63", card: "#FFFFFF", cardForeground: "#164E63", muted: "#CFFAFE", mutedForeground: "#64748B", border: "#A5F3FC", destructive: "#DC2626", onDestructive: "#FFFFFF", ring: "#0891B2", notes: "科技青 + 生态绿" },
  { id: "wellness", name: "心理健康", primary: "#8B5CF6", onPrimary: "#FFFFFF", secondary: "#A78BFA", onSecondary: "#FFFFFF", accent: "#06B6D4", onAccent: "#0F172A", background: "#F5F3FF", foreground: "#2E1065", card: "#FFFFFF", cardForeground: "#2E1065", muted: "#EDE9FE", mutedForeground: "#64748B", border: "#DDD6FE", destructive: "#DC2626", onDestructive: "#FFFFFF", ring: "#8B5CF6", notes: "宁静紫 + 疗愈青" },
  { id: "social", name: "社交媒体", primary: "#1877F2", onPrimary: "#FFFFFF", secondary: "#3B82F6", onSecondary: "#FFFFFF", accent: "#FF4500", onAccent: "#FFFFFF", background: "#EFF6FF", foreground: "#1E3A8A", card: "#FFFFFF", cardForeground: "#1E3A8A", muted: "#DBEAFE", mutedForeground: "#64748B", border: "#BFDBFE", destructive: "#DC2626", onDestructive: "#FFFFFF", ring: "#1877F2", notes: "社交蓝 + 热橙色" },
];

export const FONT_PAIRINGS: FontPairing[] = [
  { id: "classic-elegant", name: "经典优雅", category: "衬线+衬线", headingFont: "Playfair Display", bodyFont: "Lora", mood: "精致、文学感、高端", bestFor: "时尚杂志、奢侈品牌、文学博客", googleFontsUrl: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Lora:wght@400;600&display=swap" },
  { id: "modern-professional", name: "现代专业", category: "无衬线+无衬线", headingFont: "Inter", bodyFont: "Open Sans", mood: "干净、高效、通用", bestFor: "企业SaaS、后台面板、文档站点", googleFontsUrl: "https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Open+Sans:wght@400;600&display=swap" },
  { id: "tech-startup", name: "科技创业", category: "几何+无衬线", headingFont: "Space Grotesk", bodyFont: "Roboto", mood: "前卫、数字化、自信", bestFor: "科技产品、初创公司、AI平台", googleFontsUrl: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;700&family=Roboto:wght@400;500&display=swap" },
  { id: "minimal-swiss", name: "极简瑞士", category: "无衬线+无衬线", headingFont: "DM Sans", bodyFont: "Work Sans", mood: "理性、克制、精确", bestFor: "设计作品集、建筑品牌、瑞士风网站", googleFontsUrl: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;700&family=Work+Sans:wght@400;600&display=swap" },
  { id: "playful-creative", name: "活泼创意", category: "圆体+圆体", headingFont: "Poppins", bodyFont: "Nunito", mood: "友好、活力、年轻", bestFor: "儿童产品、教育应用、生活方式品牌", googleFontsUrl: "https://fonts.googleapis.com/css2?family=Poppins:wght@400;700&family=Nunito:wght@400;600&display=swap" },
  { id: "bold-manifesto", name: "大胆宣言", category: "窄体+无衬线", headingFont: "Oswald", bodyFont: "PT Sans", mood: "强势、直接、冲击", bestFor: "运动品牌、政治活动、促销页面", googleFontsUrl: "https://fonts.googleapis.com/css2?family=Oswald:wght@400;700&family=PT+Sans:wght@400;700&display=swap" },
  { id: "serene-wellness", name: "宁静 wellness", category: "衬线+无衬线", headingFont: "Cormorant Garamond", bodyFont: "Proza Libre", mood: "宁静、优雅、自然", bestFor: "健康应用、瑜伽品牌、水疗网站", googleFontsUrl: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;700&family=Proza+Libre:wght@400;600&display=swap" },
  { id: "dev-monospace", name: "开发者等宽", category: "等宽+无衬线", headingFont: "JetBrains Mono", bodyFont: "Source Code Pro", mood: "技术、精确、极客", bestFor: "开发者工具、代码平台、技术文档", googleFontsUrl: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&family=Source+Code+Pro:wght@400;600&display=swap" },
  { id: "vintage-nostalgia", name: "复古怀旧", category: "衬线+衬线", headingFont: "Libre Baskerville", bodyFont: "Lora", mood: "温暖、怀旧、经典", bestFor: "咖啡馆、手作品牌、复古电商", googleFontsUrl: "https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&family=Lora:wght@400;600&display=swap" },
  { id: "geometric-modern", name: "几何现代", category: "几何+无衬线", headingFont: "Montserrat", bodyFont: "Work Sans", mood: "当代、几何、清晰", bestFor: "建筑品牌、设计 agency、现代电商", googleFontsUrl: "https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700&family=Work+Sans:wght@400;600&display=swap" },
  { id: "luxury-serif", name: "奢华衬线", category: "衬线+无衬线", headingFont: "Cormorant", bodyFont: "Quattrocento Sans", mood: "奢华、精致、艺术", bestFor: "奢侈品牌、高端酒店、艺术画廊", googleFontsUrl: "https://fonts.googleapis.com/css2?family=Cormorant:wght@400;700&family=Quattrocento+Sans:wght@400;700&display=swap" },
  { id: "friendly-saas", name: "亲和SaaS", category: "圆体+无衬线", headingFont: "Nunito", bodyFont: "Open Sans", mood: "亲和、温暖、可信", bestFor: "SaaS产品、服务网站、社区平台", googleFontsUrl: "https://fonts.googleapis.com/css2?family=Nunito:wght@400;700&family=Open+Sans:wght@400;600&display=swap" },
  { id: "editorial-news", name: "新闻编辑", category: "衬线+无衬线", headingFont: "Merriweather", bodyFont: "Source Sans Pro", mood: "权威、可读、严肃", bestFor: "新闻网站、博客平台、出版机构", googleFontsUrl: "https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700&family=Source+Sans+3:wght@400;600&display=swap" },
  { id: "handwritten-charm", name: "手写魅力", category: "手写+圆体", headingFont: "Pacifico", bodyFont: "Quicksand", mood: "个性、趣味、手工感", bestFor: "烘焙品牌、手作电商、个人博客", googleFontsUrl: "https://fonts.googleapis.com/css2?family=Pacifico&family=Quicksand:wght@400;600&display=swap" },
];

export function buildDesignPrompt(
  styleId?: string,
  paletteId?: string,
  fontId?: string,
  generationMode: GenerationMode = "complete-html"
): string {
  const style = UI_STYLES.find((s) => s.id === styleId);
  const palette = COLOR_PALETTES.find((p) => p.id === paletteId);
  const font = FONT_PAIRINGS.find((f) => f.id === fontId);

  let prompt = "你是一位资深UI/UX设计师和前端开发专家。请根据以下设计规范生成高质量的代码：\n\n";

  if (style) {
    prompt += `【风格】${style.name}\n`;
    prompt += `- 关键词：${style.keywords}\n`;
    prompt += `- 主色调：${style.primaryColors}\n`;
    prompt += `- 特效：${style.effects}\n`;
    prompt += `- 适用场景：${style.bestFor}\n\n`;
  }

  if (palette) {
    prompt += `【配色方案】${palette.name}\n`;
    prompt += `- 主色：${palette.primary}，次要色：${palette.secondary}，强调色：${palette.accent}\n`;
    prompt += `- 背景：${palette.background}，文字：${palette.foreground}\n`;
    prompt += `- 卡片：${palette.card}，边框：${palette.border}\n`;
    prompt += `- 危险/错误：${palette.destructive}\n\n`;
  }

  if (font) {
    prompt += `【字体组合】${font.name}\n`;
    prompt += `- 标题字体：${font.headingFont}\n`;
    prompt += `- 正文字体：${font.bodyFont}\n`;
    prompt += `- 氛围：${font.mood}\n`;
    prompt += `- 适用：${font.bestFor}\n\n`;
  }

  // 根据生成模式输出不同的要求
  switch (generationMode) {
    case "design-system":
      prompt += `【生成模式：设计系统资产】\n`;
      prompt += `请按以下四个独立区块输出，每个区块用 ===BLOCK_NAME=== 标记开始：\n\n`;
      prompt += `===STRUCTURE===\n`;
      prompt += `- 输出语义化 HTML 结构，class 使用有意义的命名（如 btn-primary、card-header）\n`;
      prompt += `- 禁止在 HTML 中写死任何样式值，所有样式必须通过 CSS Variables 引用\n`;
      prompt += `- 确保结构完整、标签闭合、语义正确\n\n`;
      prompt += `===TOKENS===\n`;
      prompt += `- 定义完整的 CSS Variables（Design Token），至少包含：\n`;
      prompt += `  --color-primary, --color-secondary, --color-accent, --color-background, --color-foreground\n`;
      prompt += `  --color-card, --color-border, --color-muted, --color-destructive\n`;
      prompt += `  --font-heading, --font-body, --radius-base, --radius-lg, --shadow-sm, --shadow-md\n`;
      prompt += `  --spacing-unit, --spacing-xs, --spacing-sm, --spacing-md, --spacing-lg, --spacing-xl\n`;
      prompt += `- Token 值必须与上方【配色方案】和【字体组合】一致\n\n`;
      prompt += `===INTERACTION===\n`;
      prompt += `- 使用原生 JavaScript 实现交互逻辑（悬停、点击、表单验证、切换等）\n`;
      prompt += `- 代码简洁，使用事件委托和 CSS transition 优先\n\n`;
      prompt += `===USAGE===\n`;
      prompt += `- 给出该设计系统的使用说明：如何引入 Token、如何扩展新组件、兼容性说明\n\n`;
      prompt += `要求：\n`;
      prompt += `- 确保响应式设计，适配移动端和桌面端\n`;
      prompt += `- 代码必须精简紧凑，避免冗余注释和重复样式\n\n`;
      break;

    case "react-component":
      prompt += `【生成模式：React JSX 组件】\n`;
      prompt += `请按以下结构输出 React 函数组件代码：\n\n`;
      prompt += `1. 组件使用 TypeScript + React 18 函数组件写法\n`;
      prompt += `2. 样式使用 Tailwind CSS 工具类（如果颜色不在标准 palette 中，使用 arbitrary value 如 bg-[#6366F1]）\n`;
      prompt += `3. 定义完整的 Props 接口，所有可配置项（标题、内容、按钮文案等）都通过 Props 传入\n`;
      prompt += `4. 交互使用 React Hooks（useState、useEffect、useCallback）实现\n`;
      prompt += `5. 组件必须支持 className 透传，方便外部覆盖样式\n`;
      prompt += `6. 确保响应式设计，适配移动端和桌面端\n`;
      prompt += `7. 代码必须精简紧凑，避免冗余注释\n\n`;
      prompt += `输出格式：\n`;
      prompt += `\`\`\`tsx
import React from "react";
// ... 组件代码
\`\`\`

`;
      break;

    case "vue-component":
      prompt += `【生成模式：Vue SFC 组件】\n`;
      prompt += `请按以下结构输出 Vue 3 单文件组件代码：\n\n`;
      prompt += `1. 使用 <script setup lang="ts"> 语法\n`;
      prompt += `2. 样式使用 Tailwind CSS 工具类或 <style scoped>\n`;
      prompt += `3. 定义完整的 Props 接口，使用 withDefaults 或 defineProps\n`;
      prompt += `4. 交互使用 Vue 3 Composition API 实现\n`;
      prompt += `5. 组件必须支持 class 透传，方便外部覆盖样式\n`;
      prompt += `6. 确保响应式设计，适配移动端和桌面端\n`;
      prompt += `7. 代码必须精简紧凑，避免冗余注释\n\n`;
      prompt += `输出格式：\n`;
      prompt += `\`\`\`vue
<template>...</template>
<script setup lang="ts">...</script>
<style scoped>...</style>
\`\`\`

`;
      break;

    case "complete-html":
    default:
      prompt += `【生成模式：完整 HTML 单文件】\n`;
      prompt += `要求：\n`;
      prompt += `- 输出完整的、可直接运行的单文件 HTML（包含内联 CSS 和 JS）\n`;
      prompt += `- 使用现代 CSS（Flexbox/Grid、CSS Variables、渐变、动画）\n`;
      prompt += `- 确保响应式设计，适配移动端和桌面端\n`;
      prompt += `- 如果涉及交互，使用原生 JavaScript 实现\n`;
      prompt += `- 代码必须精简紧凑，避免冗余注释和重复样式，确保在有限 token 内输出完整可关闭的 HTML 结构\n\n`;
      break;
  }

  prompt += `请开始生成代码。`;

  return prompt;
}

export function buildIterationPrompt(
  previousHtml: string,
  iterationRequest: string,
  generationMode: GenerationMode = "complete-html"
): { role: string; content: string }[] {
  const modeLabel: Record<GenerationMode, string> = {
    "complete-html": "完整 HTML 单文件",
    "design-system": "设计系统资产（STRUCTURE + TOKENS + INTERACTION + USAGE）",
    "react-component": "React JSX 组件",
    "vue-component": "Vue SFC 组件",
  };

  const userContent = `这是上一版生成的代码（${modeLabel[generationMode]}）：\n\n\`\`\`\n${previousHtml.slice(0, 8000)}\n\`\`\`\n\n请基于上一版进行以下修改，保持整体结构和风格一致，仅调整指定部分：\n${iterationRequest}\n\n要求：\n- 直接输出修改后的完整代码，不要只输出修改的部分\n- 保持与上一版相同的输出格式和结构约定\n- 如果上一版有缺陷（标签未闭合、样式冲突等），请一并修复`;

  return [
    { role: "user", content: userContent },
  ];
}

export function buildPromptSnapshot(task: DesignTask, systemPrompt: string, htmlCode?: string): string {
  const parts: string[] = [];

  parts.push(`# 设计需求`);
  parts.push(`**标题**：${task.title || "未命名"}`);
  parts.push(`**描述**：${task.description || "无详细描述"}`);
  parts.push(`**创建时间**：${new Date(task.createdAt).toLocaleString("zh-CN")}`);
  parts.push("");

  parts.push(`# 设计规范选择`);
  if (task.styleId) {
    const style = UI_STYLES.find((s) => s.id === task.styleId);
    parts.push(`- **风格**：${style?.name || task.styleId}`);
    if (style) {
      parts.push(`  - 关键词：${style.keywords}`);
      parts.push(`  - 特效：${style.effects}`);
      parts.push(`  - 适用场景：${style.bestFor}`);
    }
  }
  if (task.paletteId) {
    const palette = COLOR_PALETTES.find((p) => p.id === task.paletteId);
    parts.push(`- **配色方案**：${palette?.name || task.paletteId}`);
    if (palette) {
      parts.push(`  - 主色 ${palette.primary} / 次要色 ${palette.secondary} / 强调色 ${palette.accent}`);
      parts.push(`  - 背景 ${palette.background} / 文字 ${palette.foreground}`);
    }
  }
  if (task.fontId) {
    const font = FONT_PAIRINGS.find((f) => f.id === task.fontId);
    parts.push(`- **字体组合**：${font?.name || task.fontId}`);
    if (font) {
      parts.push(`  - 标题字体：${font.headingFont} / 正文字体：${font.bodyFont}`);
    }
  }
  parts.push(`- **生成模式**：${task.generationMode}`);
  parts.push("");

  if (htmlCode) {
    parts.push(`# 生成结果结构分析`);
    parts.push(analyzeHtmlDesign(htmlCode));
    parts.push("");
  }

  parts.push(`# 系统提示词`);
  parts.push("```");
  parts.push(systemPrompt);
  parts.push("```");
  parts.push("");

  if (task.iterationMessages && task.iterationMessages.length > 0) {
    parts.push(`# 迭代历史`);
    for (const msg of task.iterationMessages) {
      const roleLabel = msg.role === "user" ? "用户反馈" : "AI 生成结果";
      const time = new Date(msg.timestamp).toLocaleString("zh-CN");
      parts.push(`## ${roleLabel}（${time}）`);
      const content = msg.content.length > 800 ? msg.content.slice(0, 800) + "\n...（内容已截断）" : msg.content;
      parts.push(content);
      parts.push("");
    }
    parts.push("");
  }

  parts.push(`# 提示词工程使用说明`);
  parts.push(`- 本提示词工程记录了从需求到设计的完整上下文，可用于复现或迁移该设计`);
  parts.push(`- 将「设计需求」+「设计规范选择」+「系统提示词」组合后发送给 AI，即可生成相近风格的结果`);
  parts.push(`- 如需基于当前设计迭代，请提供「迭代历史」作为参考`);
  parts.push(`- 生成的 HTML 代码已单独保存，可与本提示词配套使用`);

  return parts.join("\n");
}

function analyzeHtmlDesign(html: string): string {
  const lines: string[] = [];
  const lower = html.toLowerCase();

  // 布局检测
  const hasFlex = lower.includes("display:flex") || lower.includes("display: flex") || /class="[^"]*flex[\s"]/i.test(html);
  const hasGrid = lower.includes("display:grid") || lower.includes("display: grid") || /class="[^"]*grid[\s"]/i.test(html);
  const hasAbsolute = lower.includes("position:absolute") || lower.includes("position: absolute");
  if (hasGrid) lines.push("- **布局方式**：CSS Grid 网格布局");
  else if (hasFlex) lines.push("- **布局方式**：Flexbox 弹性布局");
  else if (hasAbsolute) lines.push("- **布局方式**：包含绝对定位元素");

  // 区域结构
  const sections: string[] = [];
  if (lower.includes("<header")) sections.push("页头");
  if (lower.includes("<footer")) sections.push("页脚");
  if (lower.includes("<nav")) sections.push("导航");
  if (lower.includes("<aside")) sections.push("侧边栏");
  if (lower.includes("<section")) sections.push("内容区块");
  if (lower.includes("<main")) sections.push("主内容区");
  if (lower.includes("<article")) sections.push("文章区");
  if (sections.length > 0) lines.push(`- **页面结构**：${sections.join("、")}`);

  // 组件检测
  const components: string[] = [];
  if (lower.includes("<button")) components.push("按钮");
  if (lower.includes("<input") || lower.includes("<textarea") || lower.includes("<select")) components.push("表单输入");
  if (lower.includes("<form")) components.push("表单");
  if (lower.includes("<table")) components.push("表格");
  if (lower.includes("<card") || lower.includes("card")) components.push("卡片");
  if (lower.includes("modal") || lower.includes("dialog")) components.push("弹窗/对话框");
  if (lower.includes("tab")) components.push("标签页");
  if (lower.includes("dropdown") || lower.includes("select")) components.push("下拉选择");
  if (lower.includes("slider") || lower.includes("carousel") || lower.includes("swiper")) components.push("轮播/滑块");
  if (lower.includes("accordion") || lower.includes("collapse")) components.push("折叠面板");
  if (lower.includes("tooltip") || lower.includes("popover")) components.push("提示浮层");
  if (lower.includes("breadcrumb")) components.push("面包屑");
  if (lower.includes("pagination")) components.push("分页");
  if (lower.includes("badge") || lower.includes("tag")) components.push("标签/徽标");
  if (lower.includes("avatar")) components.push("头像");
  if (lower.includes("progress") || lower.includes("bar")) components.push("进度条");
  if (components.length > 0) lines.push(`- **包含组件**：${components.join("、")}`);

  // 动效检测
  const effects: string[] = [];
  if (lower.includes("animation") || lower.includes("@keyframes")) effects.push("CSS 动画");
  if (lower.includes("transition")) effects.push("过渡效果");
  if (lower.includes("transform")) effects.push("变形效果");
  if (lower.includes("hover")) effects.push("悬停交互");
  if (lower.includes("scroll")) effects.push("滚动效果");
  if (effects.length > 0) lines.push(`- **动效特征**：${effects.join("、")}`);

  // 视觉特征
  const visuals: string[] = [];
  if (lower.includes("gradient") || lower.includes("linear-gradient")) visuals.push("渐变背景");
  if (lower.includes("shadow") || lower.includes("box-shadow")) visuals.push("阴影效果");
  if (lower.includes("blur") || lower.includes("backdrop-filter")) visuals.push("毛玻璃/模糊效果");
  if (lower.includes("border-radius") || lower.includes("rounded")) visuals.push("圆角设计");
  if (lower.includes("glass") || lower.includes("glassmorphism")) visuals.push("玻璃拟态");
  if (lower.includes("neumorphism") || lower.includes("neu-")) visuals.push("新拟态");
  if (lower.includes("clay") || lower.includes("claymorphism")) visuals.push("粘土拟态");
  if (visuals.length > 0) lines.push(`- **视觉特征**：${visuals.join("、")}`);

  // 响应式
  if (lower.includes("@media") || lower.includes("media query")) lines.push("- **响应式**：包含媒体查询适配不同屏幕");

  // CSS 技术
  const cssTech: string[] = [];
  if (html.includes("--") || html.includes("var(")) cssTech.push("CSS Variables");
  if (lower.includes("tailwind")) cssTech.push("Tailwind CSS");
  if (cssTech.length > 0) lines.push(`- **CSS 技术**：${cssTech.join("、")}`);

  if (lines.length === 0) return "- 未检测到明显的结构特征，请直接参考 HTML 代码了解详情";
  return lines.join("\n");
}

/** 风格 → 默认配色 + 默认字体 的匹配映射 */
export const DEFAULT_SPEC_MATCHING: Record<string, { paletteId: string; fontId: string }> = {
  // ========== SemVis 应用主题（一一对应）==========
  "app-minimalism": { paletteId: "app-minimalism", fontId: "modern-professional" },
  "app-mint-green": { paletteId: "app-mint-green", fontId: "serene-wellness" },
  "app-warm-paper": { paletteId: "app-warm-paper", fontId: "classic-elegant" },
  "app-parallax-narrative": { paletteId: "app-parallax-narrative", fontId: "vintage-nostalgia" },
  "app-memphis": { paletteId: "app-memphis", fontId: "playful-creative" },
  "app-millennial": { paletteId: "app-millennial", fontId: "friendly-saas" },
  "app-deep-space-blue": { paletteId: "app-deep-space-blue", fontId: "tech-startup" },
  "app-twilight-purple": { paletteId: "app-twilight-purple", fontId: "tech-startup" },
  "app-gov-blue": { paletteId: "app-gov-blue", fontId: "modern-professional" },
  "app-enterprise-navy": { paletteId: "app-enterprise-navy", fontId: "modern-professional" },
  "app-official-gray": { paletteId: "app-official-gray", fontId: "modern-professional" },
  "app-mountain-cyan": { paletteId: "app-mountain-cyan", fontId: "modern-professional" },
  "app-finance-indigo": { paletteId: "app-finance-indigo", fontId: "modern-professional" },
  "app-official-green": { paletteId: "app-official-green", fontId: "modern-professional" },
  "app-standard-red": { paletteId: "app-standard-red", fontId: "modern-professional" },
  "app-steel-blue": { paletteId: "app-steel-blue", fontId: "modern-professional" },
  // ========== 通用设计风格 ==========
  minimalism: { paletteId: "design-system", fontId: "modern-professional" },
  neumorphism: { paletteId: "wellness", fontId: "serene-wellness" },
  glassmorphism: { paletteId: "ai-platform", fontId: "modern-professional" },
  brutalism: { paletteId: "gaming", fontId: "bold-manifesto" },
  hyperrealism: { paletteId: "gaming", fontId: "tech-startup" },
  vibrant: { paletteId: "creative", fontId: "playful-creative" },
  "dark-oled": { paletteId: "gaming", fontId: "dev-monospace" },
  claymorphism: { paletteId: "wellness", fontId: "playful-creative" },
  aurora: { paletteId: "creative", fontId: "modern-professional" },
  "retro-futurism": { paletteId: "gaming", fontId: "tech-startup" },
  flat: { paletteId: "saas", fontId: "modern-professional" },
  "liquid-glass": { paletteId: "luxury", fontId: "luxury-serif" },
  "motion-driven": { paletteId: "creative", fontId: "geometric-modern" },
  "micro-interactions": { paletteId: "saas", fontId: "modern-professional" },
  "hero-centric": { paletteId: "saas", fontId: "modern-professional" },
  conversion: { paletteId: "ecommerce", fontId: "friendly-saas" },
  "feature-rich": { paletteId: "saas", fontId: "modern-professional" },
  "data-dense": { paletteId: "analytics", fontId: "modern-professional" },
  heatmap: { paletteId: "analytics", fontId: "modern-professional" },
  executive: { paletteId: "b2b", fontId: "classic-elegant" },
  realtime: { paletteId: "fintech", fontId: "dev-monospace" },
  bento: { paletteId: "saas", fontId: "modern-professional" },
  cyberpunk: { paletteId: "gaming", fontId: "tech-startup" },
  organic: { paletteId: "wellness", fontId: "serene-wellness" },
  "ai-native": { paletteId: "ai-platform", fontId: "tech-startup" },
  memphis: { paletteId: "creative", fontId: "playful-creative" },
  vaporwave: { paletteId: "creative", fontId: "tech-startup" },
  "kinetic-typo": { paletteId: "creative", fontId: "bold-manifesto" },
  swiss2: { paletteId: "design-system", fontId: "minimal-swiss" },
  // ========== 向导补充风格 ==========
  default: { paletteId: "saas", fontId: "modern-professional" },
  "pure-white": { paletteId: "design-system", fontId: "modern-professional" },
  "pure-black": { paletteId: "gaming", fontId: "dev-monospace" },
  gradient: { paletteId: "creative", fontId: "modern-professional" },
  skeuomorphism: { paletteId: "luxury", fontId: "classic-elegant" },
  editorial: { paletteId: "luxury", fontId: "classic-elegant" },
  "dark-neon": { paletteId: "gaming", fontId: "tech-startup" },
  "retro-pixel": { paletteId: "gaming", fontId: "dev-monospace" },
  swiss: { paletteId: "design-system", fontId: "minimal-swiss" },
  bauhaus: { paletteId: "creative", fontId: "geometric-modern" },
  "wabi-sabi": { paletteId: "wellness", fontId: "serene-wellness" },
  "liquid-metal": { paletteId: "luxury", fontId: "tech-startup" },
  paper: { paletteId: "portfolio", fontId: "vintage-nostalgia" },
  terminal: { paletteId: "gaming", fontId: "dev-monospace" },
  isometric: { paletteId: "saas", fontId: "geometric-modern" },
  "micro-3d": { paletteId: "wellness", fontId: "playful-creative" },
};
