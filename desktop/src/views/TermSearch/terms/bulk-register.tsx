import { getTermComponent, registerTermComponent } from "./registry-core";

// Map fine-grained term componentIds to existing generic component registrations
const VARIANT_MAP: Record<string, string> = {
  // 按钮 (16)
  "btn-primary": "button",
  "btn-secondary": "button",
  "btn-danger": "button",
  "btn-ghost": "button",
  "btn-icon": "button",
  "btn-add": "button",
  "btn-edit": "button",
  "btn-delete": "button",
  "btn-preview": "button",
  "btn-download": "button",
  "btn-import": "button",
  "btn-export": "button",
  "btn-submit": "button",
  "btn-cancel": "button",
  "btn-loading": "button",
  "btn-group": "button",

  // 输入框 (7)
  "input-text": "input",
  "input-required": "input",
  "input-search": "input",
  "input-password": "input",
  "input-number": "input",
  "input-textarea": "input",
  "input-rich": "input",

  // 选择控件 (6)
  "select-single": "select",
  "select-multi": "select",
  "radio-group": "radio",
  "checkbox-group": "checkbox",
  "switch-toggle": "switch",
  "datepicker": "select",

  // 弹窗 (5)
  "modal-center": "modal",
  "modal-alert": "modal",
  "drawer-side": "drawer",
  "bottom-sheet": "drawer",
  "toast": "toast",

  // 加载 (5)
  "loading-spinner": "loading",
  "loading-skeleton": "skeleton",
  "loading-dots": "loading",
  "loading-progress": "loading",
  "loading-number": "statistic",

  // 滑块 (2)
  "slider-single": "slider",
  "slider-range": "slider",

  // 导航 (6)
  "nav-breadcrumb": "breadcrumb",
  "nav-tabs": "tabs",
  "nav-steps": "steps",
  "nav-pagination": "pagination",
  "nav-navbar": "navbar",
  "nav-sidebar": "sidebar",

  // 数据展示 (6)
  "data-table": "table",
  "data-list": "list",
  "data-card": "card",
  "data-timeline": "timeline",
  "data-statistic": "statistic",
  "data-avatar": "avatar",

  // 反馈状态 (5)
  "feedback-alert": "alert",
  "feedback-message": "message",
  "feedback-empty": "empty",
  "feedback-result": "result",
  "feedback-badge": "alert",

  // 图表 (3)
  "chart-line": "linechart",
  "chart-bar": "barchart",
  "chart-pie": "piechart",

  // 视觉样式 (4)
  "visual-shadow": "shadow",
  "visual-gradient": "gradient",
  "visual-glass": "glassmorphism",
  "visual-animation": "animation",
};

Object.entries(VARIANT_MAP).forEach(([variantId, baseId]) => {
  const base = getTermComponent(baseId);
  if (base) {
    registerTermComponent({
      id: variantId,
      component: base.component,
      code: base.code,
    });
  }
});
