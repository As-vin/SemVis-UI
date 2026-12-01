import { useState } from "react";
import { registerTermComponent } from "../../registry-core";

function DrawerPreview({ interactive = false }: { interactive?: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative w-full max-w-[200px]">
      <button
        onClick={() => interactive && setOpen(!open)}
        className={`rounded-lg bg-brand-500 px-3 py-1 text-xs font-medium text-white ${interactive ? "cursor-pointer" : "cursor-default"}`}
      >
        打开抽屉
      </button>

      <div className={`relative mt-2 overflow-hidden rounded-lg bg-bg-card ring-1 ring-bg-overlay transition-all ${open ? "max-h-32 opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="p-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-text-primary">筛选条件</span>
            {interactive && (
              <button onClick={() => setOpen(false)} className="text-text-tertiary hover:text-text-primary">
                <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            )}
          </div>
          <div className="mt-2 space-y-1.5">
            <div className="h-2 w-full rounded bg-bg-overlay" />
            <div className="h-2 w-2/3 rounded bg-bg-overlay" />
            <div className="h-2 w-3/4 rounded bg-bg-overlay" />
          </div>
          <div className="mt-2 flex gap-2">
            <div className="h-5 flex-1 rounded bg-brand-500/10" />
            <div className="h-5 flex-1 rounded bg-bg-overlay" />
          </div>
        </div>
      </div>

      {!open && (
        <div className="mt-2 rounded-lg bg-bg-card p-2 ring-1 ring-bg-overlay">
          <div className="h-1.5 w-full rounded bg-bg-overlay" />
          <div className="mt-1 h-1.5 w-3/4 rounded bg-bg-overlay" />
        </div>
      )}
    </div>
  );
}

const html = `<button class="drawer-trigger">打开抽屉</button>

<div class="drawer-panel">
  <div class="drawer-header">
    <span>筛选条件</span>
    <button class="drawer-close">×</button>
  </div>
  <div class="drawer-body">
    <div class="skeleton-line"></div>
    <div class="skeleton-line" style="width:66%"></div>
    <div class="skeleton-line" style="width:75%"></div>
  </div>
  <div class="drawer-footer">
    <button class="btn-primary">确认</button>
    <button class="btn-default">重置</button>
  </div>
</div>`;

const css = `.drawer-trigger {
  padding: 0.25rem 0.75rem;
  background: #3b82f6;
  color: white;
  font-size: 0.75rem;
  font-weight: 500;
  border-radius: 0.5rem;
  border: none;
  cursor: pointer;
}

.drawer-panel {
  width: 280px;
  background: #1f2937;
  border: 1px solid #374151;
  border-radius: 0.5rem;
  overflow: hidden;
}

.drawer-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem;
  font-size: 0.75rem;
  font-weight: 500;
  color: #e5e7eb;
}
.drawer-close {
  background: none;
  border: none;
  color: #6b7280;
  cursor: pointer;
  font-size: 1rem;
}

.drawer-body {
  padding: 0 0.75rem 0.75rem;
}

.skeleton-line {
  height: 0.5rem;
  background: #374151;
  border-radius: 0.125rem;
  margin-bottom: 0.375rem;
}

.drawer-footer {
  display: flex;
  gap: 0.5rem;
  padding: 0.75rem;
  border-top: 1px solid #374151;
}
.btn-primary, .btn-default {
  flex: 1;
  padding: 0.375rem;
  border-radius: 0.375rem;
  font-size: 0.625rem;
  border: none;
  cursor: pointer;
}
.btn-primary { background: #3b82f6; color: white; }
.btn-default { background: #374151; color: #9ca3af; }`;

const js = `const trigger = document.querySelector('.drawer-trigger');
const panel = document.querySelector('.drawer-panel');
const close = document.querySelector('.drawer-close');

panel.style.display = 'none';

trigger.addEventListener('click', () => {
  panel.style.display = 'block';
});
close.addEventListener('click', () => {
  panel.style.display = 'none';
});`;

registerTermComponent({
  id: "drawer",
  component: DrawerPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
