import { DesignConfig } from "./types";
import {
  PLATFORM_OPTIONS,
  CONTENT_TYPE_OPTIONS,
  LAYOUT_OPTIONS,
  COMPONENT_OPTIONS,
  EFFECT_OPTIONS,
  SPACING_OPTIONS,
} from "./config";
import {
  UI_STYLES,
  COLOR_PALETTES,
  FONT_PAIRINGS,
} from "../../services/design-specs";

export function generatePrompt(config: DesignConfig): string {
  const platform = PLATFORM_OPTIONS.find((p) => p.key === config.platform);
  const content = CONTENT_TYPE_OPTIONS.find((c) => c.key === config.contentType);
  const style = UI_STYLES.find((s) => s.id === config.style);
  const layout = LAYOUT_OPTIONS.find((l) => l.key === config.layout);
  const palette = COLOR_PALETTES.find((p) => p.id === config.palette);
  const font = FONT_PAIRINGS.find((f) => f.id === config.font);
  const spacing = SPACING_OPTIONS.find((s) => s.key === config.spacing);

  const components = config.components
    .map((k) => COMPONENT_OPTIONS.find((c) => c.key === k)?.label || k)
    .join("、");

  const effects = config.effects
    .map((k) => EFFECT_OPTIONS.find((e) => e.key === k)?.label || k)
    .join("、");

  const cornerDesc = config.cornerType === "square"
    ? "直角（0px 圆角）"
    : `圆角（${config.cornerRadius}px 圆角半径）`;

  const lines = [
    `【设计任务】创建一个 ${platform?.label || config.platform} 平台的 ${content?.label || config.contentType}`,
    ``,
    `▎视觉风格`,
    `采用「${style?.name || config.style}」设计风格：${style?.keywords || ""}`,
    `核心特征：${style?.effects || ""}`,
    ``,
    `▎布局与结构`,
    `布局方式：${layout?.label || config.layout} — ${layout?.desc || ""}`,
    `圆角处理：${cornerDesc}`,
    `间距风格：${spacing?.label || config.spacing} — ${spacing?.desc || ""}`,
    ``,
    `▎内容组成`,
    `包含以下组件：${components || "无"}`,
    ``,
    `▎色彩与字体`,
    `配色方案：${palette?.name || config.palette} — ${palette?.notes || ""}`,
    `字体组合：${font?.name || config.font} — ${font?.mood || ""}`,
    ``,
    `▎动效与交互`,
    `动效要求：${effects || "无特殊动效"}`,
    ``,
    `▎输出要求`,
    `1. 使用 HTML + Tailwind CSS 实现`,
    `2. 确保响应式适配`,
    `3. 代码结构清晰，注释完整`,
    `4. 组件可独立复用`,
  ];

  return lines.join("\n");
}

export function generateShortPrompt(config: DesignConfig): string {
  const style = UI_STYLES.find((s) => s.id === config.style);
  const content = CONTENT_TYPE_OPTIONS.find((c) => c.key === config.contentType);
  const platform = PLATFORM_OPTIONS.find((p) => p.key === config.platform);

  const components = config.components
    .map((k) => COMPONENT_OPTIONS.find((c) => c.key === k)?.label || k)
    .join("、");

  const effects = config.effects
    .map((k) => EFFECT_OPTIONS.find((e) => e.key === k)?.label || k)
    .join("、");

  return `请设计一个${platform?.label || ""}${content?.label || ""}，采用${style?.name || ""}风格，${config.cornerType === "square" ? "直角" : `圆角${config.cornerRadius}px`}，包含${components}组件，${effects ? `带${effects}动效` : ""}，配色${COLOR_PALETTES.find(p => p.id === config.palette)?.name || ""}，字体${FONT_PAIRINGS.find(f => f.id === config.font)?.name || ""}，间距${SPACING_OPTIONS.find(s => s.key === config.spacing)?.label || ""}。输出 HTML + Tailwind CSS 代码。`;
}
