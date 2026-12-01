# 风格演示页 · 统一构建规范（子 Agent 必读）

> 所有子 Agent 生成 HTML 页面时**必须**严格遵循本规范，确保 84 个页面结构一致、可拼成同一画廊。
> 数据源：`D:\Desktop\temp\style-templates\_styles.csv`（同目录）。每行一个风格，列含义见下方「数据列」。

---

## 0. 交付物

- 每个风格 → **一个自包含的 `.html` 文件**，写到 `D:\Desktop\temp\style-templates\pages\` 下，文件名由分配任务时给定（形如 `03-glassmorphism.html`）。
- **纯 HTML + CSS**，不使用构建工具、不引用本地图片。允许通过 `<link>` 引 Google Fonts。允许少量 `<script>` 仅用于必要的微交互（如主题/滚动动画），但页面在禁用 JS 时仍完整可读。
- 单文件目标 **220–420 行**，CSS 内联在 `<head><style>` 内。

## 1. 数据列（CSV 表头顺序）

`No, Style Category(名称), Type(类别: General/Landing Page/BI/Analytics/Mobile), Keywords, Primary Colors, Secondary Colors, Effects & Animation, Best For, Do Not Use For, Light Mode, Dark Mode, Performance, Accessibility, Mobile-Friendly, Conversion-Focused, Framework Compatibility, Era/Origin, Complexity, AI Prompt Keywords, CSS/Technical Keywords, Implementation Checklist, Design System Variables`

**取数要点**：
- `Primary/Secondary Colors` → 提取其中的 HEX/rgba 作为调色板与 CSS 变量。
- `Effects & Animation` + `CSS/Technical Keywords` + `Implementation Checklist` → 该风格的**视觉指纹**，必须落到 CSS（圆角/阴影/模糊/边框/渐变/动画时长与缓动）。
- `Design System Variables` → 直接映射成 `:root` 里的 CSS 变量（如 `--radius`, `--shadow`, `--accent`, `--font-*`）。
- `Design System Variables` 中若出现 `--font-*`（如 Outfit / Space Grotesk / Playfair Display / JetBrains Mono / Inter / Nunito / Cinzel 等）→ 用对应 Google Fonts。若无字体声明，General/Landing/BI 默认 `Inter`（正文）+ 合适的展示字体；按风格气质挑选。
- `AI Prompt Keywords` → 作为「照着做」的说明，尽量还原描述的观感。

## 2. 文档骨架（严格按此结构与顺序）

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1"><!-- 禁止禁用缩放 -->
  <title>NN 风格中文名 · 风格演示</title>
  <meta name="description" content="一句话中文描述该风格">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=...&display=swap" rel="stylesheet">
  <style>/* :root 变量 + 全部样式 */</style>
</head>
<body>
  <header> 顶部导航 </header>
  <main>
    <section 区块1 Hero>
    <section 区块2 风格信息条>
    <section 区块3 特性卡片>
    <section 区块4 按钮与控件>
    <section 区块5 表单示例>
    <section 区块6 配色板>
    <section 区块7 字体级阶>
  </main>
  <footer> 页脚 </footer>
</body>
</html>
```

### 各区块要求（全部用**简体中文**文案）

1. **顶部导航 `<header><nav>`**：左侧品牌（内联 SVG 图标 + 风格中文名），中/右 3–4 个导航链接 + 1 个主 CTA 按钮。
2. **Hero `<section>`**：小标签（eyebrow）+ `<h1>` 大标题 + 一段副标题 + 主按钮 & 次按钮。可用纯 CSS 画一个装饰性视觉（渐变球 / 网格 / 几何块 / 玻璃卡等，契合风格）。
3. **风格信息条**：一排 chip 展示从 CSV 取的「类别 / 年代 Era / 复杂度 Complexity / 最适合 Best For（精简）」。
4. **特性卡片**：`<h2>` 小节标题 + 3 张卡片，每张含内联 SVG 图标 + `<h3>` 标题 + 说明文字。卡片外观必须体现该风格（圆角/阴影/边框/玻璃/黏土等）。
5. **按钮与控件**：主按钮 / 次按钮 / 幽灵按钮 + 一个开关(toggle) + 一个徽标(badge/tag)。展示 hover / :active / :disabled 状态差异。
6. **表单示例 `<form>`**：2–3 个带**可见 `<label for>`** 的输入框 + 1 个 textarea + 提交按钮。输入框有清晰 `:focus-visible` 状态。
7. **配色板**：把 Primary + Secondary 颜色做成色块 swatch，下方标注 HEX。
8. **字体级阶**：展示 显示级 / 标题 / 正文 / 标签 四档文字样本，标注字体名与字号。
9. **页脚 `<footer>`**：品牌、几个次级链接、版权行、一行小字「由 UI/UX Pro Max 风格库 · 编号 NN 生成」。

## 3. 视觉保真（关键）

- **忠实还原风格**，而不是套一个通用模板换颜色。例如：
  - Brutalism/Neubrutalism：`border-radius:0`、粗黑边框、硬偏移阴影 `4px 4px 0 #000`、瞬时(0ms)过渡、超粗大写标题。
  - Glassmorphism/Liquid Glass：鲜艳渐变背景 + `backdrop-filter: blur()` 半透明卡片 + 1px 亮边。
  - Neumorphism/Soft UI：单色底 + 双向柔和阴影（亮/暗各一层），低对比但需保证文字可读。
  - Claymorphism：厚边、内+外双阴影、饱满圆角、果冻色。
  - Cyberpunk/HUD/Terminal：深黑底 + 霓虹色 + 等宽字体 + 扫描线/辉光/故障感。
  - Aurora/Gradient Mesh：流动的多色网格渐变背景 + 8–12s 循环动画。
  - Bento：模块化不等大网格卡片、柔和阴影、`#F5F5F7` 底。
  - Editorial/Magazine：衬线字体、首字下沉、多栏、拉引语。
- **动画**：时长与缓动取自 `Effects & Animation`；用 `transform/opacity`；加 `@media (prefers-reduced-motion: reduce)` 兜底关闭。
- **Mobile 类风格（Type = Mobile）**：把全部区块包在一个**居中手机框**里（`max-width:430px`，圆角机身、状态栏/底部指示条示意），以体现移动语境；其余类别用全宽响应式布局。

## 4. 硬性规范（每页必须满足）

- 语义标签：`header/nav/main/section/footer` + 标题层级 `h1→h2→h3` 不跳级。
- 图标一律**内联 SVG**（描边风格统一），**禁止 emoji 当图标**。图标按钮加 `aria-label`。
- 可访问性：正文对比度 ≥ 4.5:1；`:focus-visible` 有可见焦点环；表单 `<label for>` 关联；装饰性 SVG 加 `aria-hidden="true"`。
- 响应式：移动优先，375px 无横向滚动；桌面用 `max-width` 容器居中。
- 正文字号 ≥ 16px；行高 1.5–1.7。
- 不使用外链图片；视觉一律 CSS/SVG/渐变/占位块实现。
- CSS 变量集中在 `:root`，命名沿用该风格 `Design System Variables` 的语义。

## 5. 输出

- 严格写到指定路径与文件名，**不要**新建其它文件或目录。
- 每写完一个文件，最终**只**返回一行清单：`NN 文件名 ✓ 一句话说明`，汇总即可（你的最终文本会作为工具结果，不面向用户）。
