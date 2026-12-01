import { registerTermComponent } from "../../registry-core";

function SpacingPreview(_props: { interactive?: boolean }) {
  const spacings = [
    { label: "xs 4px", cls: "gap-1" },
    { label: "sm 8px", cls: "gap-2" },
    { label: "md 12px", cls: "gap-3" },
    { label: "lg 16px", cls: "gap-4" },
  ];

  return (
    <div className="w-full space-y-2 py-1">
      {spacings.map((s, i) => (
        <div key={i}>
          <div className="mb-0.5 text-[8px] text-text-tertiary">{s.label}</div>
          <div className={`flex ${s.cls}`}>
            {[1, 2, 3].map((j) => (
              <div key={j} className="h-4 flex-1 rounded-sm bg-brand-500/30" />
            ))}
          </div>
        </div>
      ))}
      <div>
        <div className="mb-0.5 text-[8px] text-text-tertiary">内边距 padding</div>
        <div className="flex gap-1">
          {["p-1", "p-2", "p-3", "p-4"].map((p, i) => (
            <div key={i} className={`rounded bg-bg-overlay text-[7px] text-text-tertiary ${p}`}>
              <div className="h-3 w-3 rounded-sm bg-brand-500/30" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const html = `<div class="spacing-demo">
  <div class="spacing-row">
    <span class="spacing-label">xs 4px</span>
    <div class="flex gap-xs">
      <div class="box"></div><div class="box"></div><div class="box"></div>
    </div>
  </div>
  <div class="spacing-row">
    <span class="spacing-label">sm 8px</span>
    <div class="flex gap-sm">
      <div class="box"></div><div class="box"></div><div class="box"></div>
    </div>
  </div>
  <div class="spacing-row">
    <span class="spacing-label">padding</span>
    <div class="flex gap-sm">
      <div class="pad-box p-1"><div class="inner"></div></div>
      <div class="pad-box p-2"><div class="inner"></div></div>
      <div class="pad-box p-3"><div class="inner"></div></div>
    </div>
  </div>
</div>`;

const css = `.spacing-demo { padding: 0.25rem 0; }
.spacing-row { margin-bottom: 0.5rem; }
.spacing-label { font-size: 0.5rem; color: #6b7280; display: block; margin-bottom: 0.125rem; }
.flex { display: flex; }
.gap-xs { gap: 0.25rem; }
.gap-sm { gap: 0.5rem; }
.box {
  flex: 1;
  height: 1rem;
  background: rgba(59, 130, 246, 0.3);
  border-radius: 0.125rem;
}
.pad-box {
  background: #374151;
  border-radius: 0.25rem;
}
.p-1 { padding: 0.25rem; }
.p-2 { padding: 0.5rem; }
.p-3 { padding: 0.75rem; }
.inner {
  width: 0.75rem;
  height: 0.75rem;
  background: rgba(59, 130, 246, 0.3);
  border-radius: 0.125rem;
}`;

const js = `// Interactive spacing adjustment
document.querySelectorAll('.spacing-row').forEach(row => {
  row.addEventListener('click', () => {
    const flex = row.querySelector('.flex');
    const current = parseInt(getComputedStyle(flex).gap) || 4;
    flex.style.gap = (current === 16 ? 4 : current + 4) + 'px';
  });
});`;

registerTermComponent({
  id: "spacing",
  component: SpacingPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
