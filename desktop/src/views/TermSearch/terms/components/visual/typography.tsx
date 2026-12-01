import { registerTermComponent } from "../../registry-core";

function TypographyPreview(_props: { interactive?: boolean }) {
  return (
    <div className="w-full space-y-1.5 py-1">
      <div className="text-[14px] font-bold text-text-primary">标题 H1</div>
      <div className="text-[12px] font-semibold text-text-primary">标题 H2</div>
      <div className="text-[10px] font-medium text-text-secondary">正文 Medium</div>
      <div className="text-[9px] text-text-secondary">正文 Regular</div>
      <div className="text-[8px] text-text-tertiary">辅助文字 Small</div>
      <div className="text-[9px] text-brand-400">品牌色文字</div>
      <div className="text-[9px] text-green-400">成功色文字</div>
      <div className="text-[9px] text-red-400">错误色文字</div>
      <div className="text-[9px] text-text-secondary line-through">删除线</div>
    </div>
  );
}

const html = `<div class="typography">
  <h1 class="h1">标题 H1</h1>
  <h2 class="h2">标题 H2</h2>
  <p class="body-medium">正文 Medium</p>
  <p class="body">正文 Regular</p>
  <p class="caption">辅助文字 Small</p>
  <p class="text-brand">品牌色文字</p>
  <p class="text-success">成功色文字</p>
  <p class="text-error">错误色文字</p>
  <p class="text-deleted">删除线</p>
</div>`;

const css = `.typography { padding: 0.25rem 0; }
.typography > * { margin: 0.125rem 0; }
.h1 { font-size: 0.875rem; font-weight: 700; color: #e5e7eb; }
.h2 { font-size: 0.75rem; font-weight: 600; color: #e5e7eb; }
.body-medium { font-size: 0.625rem; font-weight: 500; color: #9ca3af; }
.body { font-size: 0.5625rem; color: #9ca3af; }
.caption { font-size: 0.5rem; color: #6b7280; }
.text-brand { color: #60a5fa; font-size: 0.5625rem; }
.text-success { color: #4ade80; font-size: 0.5625rem; }
.text-error { color: #f87171; font-size: 0.5625rem; }
.text-deleted { color: #9ca3af; font-size: 0.5625rem; text-decoration: line-through; }`;

const js = `// Copy text on click
document.querySelectorAll('.typography p, .typography h1, .typography h2').forEach(el => {
  el.addEventListener('click', () => {
    navigator.clipboard.writeText(el.textContent);
    el.style.opacity = '0.5';
    setTimeout(() => el.style.opacity = '1', 200);
  });
});`;

registerTermComponent({
  id: "typography",
  component: TypographyPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
