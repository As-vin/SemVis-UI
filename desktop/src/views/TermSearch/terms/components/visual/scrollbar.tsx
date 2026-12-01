import { registerTermComponent } from "../../registry-core";

function ScrollbarPreview(_props: { interactive?: boolean }) {
  return (
    <div className="w-full space-y-2 py-1">
      <div>
        <div className="mb-0.5 text-[8px] text-text-tertiary">自定义滚动条</div>
        <div className="h-16 overflow-y-auto rounded bg-bg-card p-2 ring-1 ring-bg-overlay scrollbar-thin">
          {Array.from({ length: 10 }, (_, i) => (
            <div key={i} className="py-0.5 text-[9px] text-text-secondary">列表项 {i + 1}</div>
          ))}
        </div>
      </div>
      <div>
        <div className="mb-0.5 text-[8px] text-text-tertiary">隐藏滚动条</div>
        <div className="h-12 overflow-y-auto rounded bg-bg-card p-2 ring-1 ring-bg-overlay scrollbar-none">
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className="py-0.5 text-[9px] text-text-secondary">列表项 {i + 1}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

const html = `<div class="scrollbar-demo">
  <div class="scrollbar-label">自定义滚动条</div>
  <div class="scroll-box custom">
    <div class="scroll-item">列表项 1</div>
    <div class="scroll-item">列表项 2</div>
    ...
  </div>
  <div class="scrollbar-label">隐藏滚动条</div>
  <div class="scroll-box hidden">
    <div class="scroll-item">列表项 1</div>
    ...
  </div>
</div>`;

const css = `.scrollbar-demo { padding: 0.25rem 0; }
.scrollbar-label { font-size: 0.5rem; color: #6b7280; margin-bottom: 0.125rem; }
.scroll-box {
  height: 4rem;
  overflow-y: auto;
  padding: 0.5rem;
  background: #1f2937;
  border-radius: 0.25rem;
  border: 1px solid #374151;
}
.scroll-box.custom::-webkit-scrollbar { width: 4px; }
.scroll-box.custom::-webkit-scrollbar-track { background: transparent; }
.scroll-box.custom::-webkit-scrollbar-thumb { background: #4b5563; border-radius: 2px; }
.scroll-box.hidden::-webkit-scrollbar { display: none; }
.scroll-item { font-size: 0.5625rem; color: #9ca3af; padding: 0.125rem 0; }`;

const js = `// Dynamic scrollbar color
document.querySelectorAll('.scroll-box').forEach(box => {
  box.addEventListener('scroll', () => {
    box.style.borderColor = box.scrollTop > 10 ? '#3b82f6' : '#374151';
  });
});`;

registerTermComponent({
  id: "scrollbar",
  component: ScrollbarPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});