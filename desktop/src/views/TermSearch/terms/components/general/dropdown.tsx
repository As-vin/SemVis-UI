import { useState } from "react";
import { registerTermComponent } from "../../registry-core";

function DropdownPreview({ interactive = false }: { interactive?: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => interactive && setOpen(!open)}
        className={`flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-1.5 text-xs font-medium text-white transition-all ${
          interactive ? "cursor-pointer hover:bg-brand-400 active:scale-95" : "cursor-default opacity-90"
        }`}
      >
        更多操作
        <svg className={`h-3 w-3 transition-transform ${open ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {(open || !interactive) && (
        <div className={`mt-1 w-40 overflow-hidden rounded-lg bg-bg-card shadow-lg ring-1 ring-bg-overlay ${open ? "absolute z-10" : ""}`}>
          <div className="flex items-center gap-2 px-3 py-2 text-xs text-text-secondary hover:bg-bg-hover cursor-default">
            <svg className="h-3 w-3 text-text-tertiary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
            编辑
          </div>
          <div className="flex items-center gap-2 px-3 py-2 text-xs text-text-secondary hover:bg-bg-hover cursor-default">
            <svg className="h-3 w-3 text-text-tertiary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
            复制
          </div>
          <div className="mx-2 h-px bg-bg-overlay" />
          <div className="flex items-center gap-2 px-3 py-2 text-xs text-danger-400 hover:bg-danger-500/10 cursor-default">
            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
            删除
          </div>
        </div>
      )}
    </div>
  );
}

const html = `<!-- 下拉菜单按钮 -->
<button class="dropdown-trigger">
  更多操作
  <svg class="dropdown-arrow"><path d="M6 9l6 6 6-6"/></svg>
</button>

<!-- 下拉面板 -->
<div class="dropdown-menu">
  <div class="dropdown-item">
    <svg><path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
    编辑
  </div>
  <div class="dropdown-item">
    <svg><path d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
    复制
  </div>
  <div class="dropdown-divider"></div>
  <div class="dropdown-item danger">
    <svg><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
    删除
  </div>
</div>`;

const css = `.dropdown-trigger {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.375rem 1rem;
  background: #3b82f6;
  color: white;
  font-size: 0.75rem;
  font-weight: 500;
  border-radius: 0.5rem;
  border: none;
  cursor: pointer;
  transition: all 0.2s;
}
.dropdown-trigger:hover { background: #60a5fa; }
.dropdown-trigger:active { transform: scale(0.95); }

.dropdown-arrow {
  width: 0.75rem;
  height: 0.75rem;
  transition: transform 0.2s;
}
.dropdown-trigger.active .dropdown-arrow { transform: rotate(180deg); }

.dropdown-menu {
  margin-top: 0.25rem;
  width: 10rem;
  background: #1f2937;
  border: 1px solid #374151;
  border-radius: 0.5rem;
  box-shadow: 0 10px 25px rgba(0,0,0,0.3);
  overflow: hidden;
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.75rem;
  font-size: 0.75rem;
  color: #9ca3af;
  cursor: pointer;
  transition: background 0.15s;
}
.dropdown-item:hover { background: rgba(255,255,255,0.05); color: #e5e7eb; }
.dropdown-item.danger { color: #f87171; }
.dropdown-item.danger:hover { background: rgba(239, 68, 68, 0.1); }

.dropdown-item svg {
  width: 0.75rem;
  height: 0.75rem;
  flex-shrink: 0;
}

.dropdown-divider {
  height: 1px;
  background: #374151;
  margin: 0.25rem 0.5rem;
}`;

const js = `const trigger = document.querySelector('.dropdown-trigger');
const menu = document.querySelector('.dropdown-menu');

menu.style.display = 'none';

trigger.addEventListener('click', () => {
  const isOpen = menu.style.display === 'block';
  menu.style.display = isOpen ? 'none' : 'block';
  trigger.classList.toggle('active', !isOpen);
});

document.addEventListener('click', (e) => {
  if (!trigger.contains(e.target)) {
    menu.style.display = 'none';
    trigger.classList.remove('active');
  }
});`;

registerTermComponent({
  id: "dropdown",
  component: DropdownPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
