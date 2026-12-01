export interface Term {
  id: string;
  nameCn: string;
  nameEn: string;
  category: string;
  domain: string;
  definition: string;
  usage: string;
  applicable: string[];
  inapplicable: string[];
  hints: string[];
  aliases: string[];
  tags: string[];
  promptTemplates: { name: string; template: string }[];
  componentId: string;
  level?: "基础" | "进阶" | "高级";
  relations?: string[];
  links?: Array<{ termId: string; displayText: string }>;
  searchKeywords?: string[];
}

export interface TermCode {
  full: string;
  html: string;
  css: string;
  js: string;
}

export interface TermComponentDef {
  id: string;
  component: React.ComponentType<{ interactive?: boolean }>;
  code: TermCode;
}

export const CATEGORIES = [
  "全部",
  "按钮",
  "输入框",
  "选择控件",
  "弹窗",
  "加载",
  "滑块",
  "导航",
  "数据展示",
  "反馈状态",
  "图表",
  "视觉样式",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const PAGE_SIZE = 16;
