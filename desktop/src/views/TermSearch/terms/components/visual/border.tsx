import { registerTermComponent } from "../../registry-core";

function BorderPreview(_props: { interactive?: boolean }) {
  return (
    <div className="grid w-full grid-cols-2 gap-2 py-1">
      {[
        { label: "实线", cls: "border border-bg-overlay" },
        { label: "虚线", cls: "border-2 border-dashed border-bg-overlay" },
        { label: "圆点", cls: "border-2 border-dotted border-bg-overlay" },
        { label: "双边框", cls: "border-4 border-double border-bg-overlay" },
        { label: "圆角", cls: "rounded-lg border border-bg-overlay" },
        { label: "全圆", cls: "rounded-full border border-bg-overlay" },
      ].map((b, i) => (
        <div key={i} className={`flex h-10 items-center justify-center bg-bg-card text-[9px] text-text-secondary ${b.cls}`}>
          {b.label}
        </div>
      ))}
    </div>
  );
}

const html = `<div class="border-grid">
  <div class="border-box solid">实线</div>
  <div class="border-box dashed">虚线</div>
  <div class="border-box dotted">圆点</div>
  <div class="border-box double">双边框</div>
  <div class="border-box rounded">圆角</div>
  <div class="border-box pill">全圆</div>
</div>`;

const css = `.border-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.5rem;
  padding: 0.25rem 0;
}
.border-box {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 2.5rem;
  background: #1f2937;
  font-size: 0.5625rem;
  color: #9ca3af;
}
.solid { border: 1px solid #374151; }
.dashed { border: 2px dashed #374151; }
.dotted { border: 2px dotted #374151; }
.double { border: 4px double #374151; }
.rounded { border: 1px solid #374151; border-radius: 0.5rem; }
.pill { border: 1px solid #374151; border-radius: 9999px; }`;

const js = `// Border color cycle on click
document.querySelectorAll('.border-box').forEach(box => {
  const colors = ['#374151', '#3b82f6', '#22c55e', '#ef4444', '#eab308'];
  let idx = 0;
  box.addEventListener('click', () => {
    idx = (idx + 1) % colors.length;
    box.style.borderColor = colors[idx];
  });
});`;

registerTermComponent({
  id: "border",
  component: BorderPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
