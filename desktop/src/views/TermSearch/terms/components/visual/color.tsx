import { registerTermComponent } from "../../registry-core";

function ColorPreview(_props: { interactive?: boolean }) {
  const colors = [
    { label: "Brand", bg: "bg-brand-500", hex: "#3b82f6" },
    { label: "Green", bg: "bg-green-500", hex: "#22c55e" },
    { label: "Red", bg: "bg-red-500", hex: "#ef4444" },
    { label: "Yellow", bg: "bg-yellow-500", hex: "#eab308" },
    { label: "Purple", bg: "bg-purple-500", hex: "#a855f7" },
    { label: "Pink", bg: "bg-pink-500", hex: "#ec4899" },
    { label: "Cyan", bg: "bg-cyan-500", hex: "#06b6d4" },
    { label: "Orange", bg: "bg-orange-500", hex: "#f97316" },
  ];

  const grays = [
    { label: "bg-primary", bg: "bg-[#111827]", hex: "#111827" },
    { label: "bg-card", bg: "bg-[#1f2937]", hex: "#1f2937" },
    { label: "bg-overlay", bg: "bg-[#374151]", hex: "#374151" },
    { label: "text-primary", bg: "bg-[#e5e7eb]", hex: "#e5e7eb" },
    { label: "text-secondary", bg: "bg-[#9ca3af]", hex: "#9ca3af" },
    { label: "text-tertiary", bg: "bg-[#6b7280]", hex: "#6b7280" },
  ];

  return (
    <div className="w-full space-y-2 py-1">
      <div className="grid grid-cols-4 gap-1.5">
        {colors.map((c, i) => (
          <div key={i} className="flex flex-col items-center gap-0.5">
            <div className={`h-6 w-full rounded ${c.bg}`} />
            <span className="text-[7px] text-text-tertiary">{c.label}</span>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {grays.map((c, i) => (
          <div key={i} className="flex flex-col items-center gap-0.5">
            <div className={`h-4 w-full rounded ${c.bg}`} />
            <span className="text-[7px] text-text-tertiary">{c.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const html = `<div class="color-demo">
  <div class="color-row">
    <div class="color-swatch" style="background:#3b82f6"><span>Brand</span></div>
    <div class="color-swatch" style="background:#22c55e"><span>Green</span></div>
    <div class="color-swatch" style="background:#ef4444"><span>Red</span></div>
    <div class="color-swatch" style="background:#eab308"><span>Yellow</span></div>
  </div>
  <div class="color-row gray">
    <div class="color-swatch" style="background:#111827"><span>bg-primary</span></div>
    <div class="color-swatch" style="background:#1f2937"><span>bg-card</span></div>
    <div class="color-swatch" style="background:#374151"><span>bg-overlay</span></div>
  </div>
</div>`;

const css = `.color-demo { padding: 0.25rem 0; }
.color-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.375rem;
  margin-bottom: 0.5rem;
}
.color-row.gray { grid-template-columns: repeat(3, 1fr); }
.color-swatch {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.125rem;
}
.color-swatch span { font-size: 0.4375rem; color: #6b7280; }
.color-swatch::before {
  content: '';
  display: block;
  width: 100%;
  height: 1.5rem;
  border-radius: 0.25rem;
}`;

const js = `// Copy hex on click
document.querySelectorAll('.color-swatch').forEach(swatch => {
  swatch.addEventListener('click', () => {
    const hex = swatch.style.background;
    navigator.clipboard.writeText(hex);
    swatch.style.transform = 'scale(0.95)';
    setTimeout(() => swatch.style.transform = 'scale(1)', 150);
  });
});`;

registerTermComponent({
  id: "color",
  component: ColorPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
