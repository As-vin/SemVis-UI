import { useState } from "react";
import { registerTermComponent } from "../../registry-core";

const OPTIONS = ["选项一", "选项二", "选项三", "选项四", "选项五"];

function SelectPreview({ interactive = false }: { interactive?: boolean }) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("选项一");
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="relative w-full max-w-[180px]">
      <button
        onClick={() => interactive && setOpen(!open)}
        className={`flex w-full items-center justify-between rounded-lg bg-bg-card px-3 py-1.5 text-xs text-text-primary ring-1 transition-all ${
          open ? "ring-brand-500/50" : "ring-bg-overlay"
        } ${interactive ? "cursor-pointer hover:ring-bg-hover" : "cursor-default"}`}
      >
        <span>{selected}</span>
        <svg className={`h-3 w-3 text-text-tertiary transition-transform ${open ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open && interactive && (
        <div className="absolute z-10 mt-1 w-full overflow-hidden rounded-lg bg-bg-card shadow-lg ring-1 ring-bg-overlay">
          {OPTIONS.map((opt) => (
            <div
              key={opt}
              onClick={() => { setSelected(opt); setOpen(false); }}
              onMouseEnter={() => setHovered(opt)}
              onMouseLeave={() => setHovered(null)}
              className={`flex cursor-pointer items-center justify-between px-3 py-1.5 text-xs transition-colors ${
                opt === selected ? "bg-brand-500/10 text-brand-400" : hovered === opt ? "bg-bg-hover text-text-primary" : "text-text-secondary"
              }`}
            >
              {opt}
              {opt === selected && (
                <svg className="h-3 w-3 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path d="M5 13l4 4L19 7" /></svg>
              )}
            </div>
          ))}
        </div>
      )}

      {!open && (
        <div className="mt-2 flex flex-wrap gap-1">
          {OPTIONS.slice(0, 3).map((opt) => (
            <span key={opt} className={`rounded px-1.5 py-0.5 text-[10px] ${opt === selected ? "bg-brand-500/20 text-brand-400" : "bg-bg-overlay text-text-tertiary"}`}>
              {opt}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

const html = `<!-- 下拉选择器 -->
<div class="select-wrapper">
  <button class="select-trigger">
    <span class="select-value">选项一</span>
    <svg class="select-arrow" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>
  </button>
  <div class="select-dropdown">
    <div class="select-option selected">选项一</div>
    <div class="select-option">选项二</div>
    <div class="select-option">选项三</div>
    <div class="select-option">选项四</div>
    <div class="select-option">选项五</div>
  </div>
</div>`;

const css = `.select-wrapper { position: relative; width: 180px; }

.select-trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 0.375rem 0.75rem;
  background: #1f2937;
  border: 1px solid #374151;
  border-radius: 0.5rem;
  color: #e5e7eb;
  font-size: 0.75rem;
  cursor: pointer;
  transition: border-color 0.2s;
}
.select-trigger:hover { border-color: #4b5563; }
.select-trigger.active { border-color: rgba(59, 130, 246, 0.5); }

.select-arrow {
  width: 0.75rem;
  height: 0.75rem;
  color: #6b7280;
  transition: transform 0.2s;
}
.select-trigger.active .select-arrow { transform: rotate(180deg); }

.select-dropdown {
  position: absolute;
  top: calc(100% + 0.25rem);
  left: 0;
  right: 0;
  background: #1f2937;
  border: 1px solid #374151;
  border-radius: 0.5rem;
  box-shadow: 0 10px 25px rgba(0,0,0,0.3);
  z-index: 10;
  overflow: hidden;
}

.select-option {
  padding: 0.375rem 0.75rem;
  font-size: 0.75rem;
  color: #9ca3af;
  cursor: pointer;
  transition: all 0.15s;
}
.select-option:hover { background: rgba(255,255,255,0.05); color: #e5e7eb; }
.select-option.selected { background: rgba(59, 130, 246, 0.1); color: #60a5fa; }`;

const js = `const trigger = document.querySelector('.select-trigger');
const dropdown = document.querySelector('.select-dropdown');
const options = document.querySelectorAll('.select-option');

dropdown.style.display = 'none';

trigger.addEventListener('click', () => {
  const isOpen = dropdown.style.display === 'block';
  dropdown.style.display = isOpen ? 'none' : 'block';
  trigger.classList.toggle('active', !isOpen);
});

options.forEach(opt => {
  opt.addEventListener('click', () => {
    options.forEach(o => o.classList.remove('selected'));
    opt.classList.add('selected');
    trigger.querySelector('.select-value').textContent = opt.textContent;
    dropdown.style.display = 'none';
    trigger.classList.remove('active');
  });
});

// 点击外部关闭
document.addEventListener('click', (e) => {
  if (!trigger.contains(e.target)) {
    dropdown.style.display = 'none';
    trigger.classList.remove('active');
  }
});`;

registerTermComponent({
  id: "select",
  component: SelectPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
