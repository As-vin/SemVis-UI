import { useState } from "react";
import { registerTermComponent } from "../../registry-core";

function SidebarPreview({ interactive = false }: { interactive?: boolean }) {
  const [collapsed, setCollapsed] = useState(false);
  const [active, setActive] = useState("首页");
  const items = ["首页", "分析", "用户", "设置"];

  return (
    <div className="flex gap-2">
      <div className={`rounded-lg bg-bg-card py-2 ring-1 ring-bg-overlay transition-all ${collapsed ? "w-10" : "w-28"}`}>
        <div className="flex flex-col gap-1 px-1.5">
          {items.map((item) => (
            <button
              key={item}
              onClick={() => interactive && setActive(item)}
              className={`flex items-center gap-2 rounded px-1.5 py-1 text-[10px] transition-colors ${
                active === item ? "bg-brand-500/10 text-brand-400" : "text-text-tertiary hover:bg-bg-hover hover:text-text-secondary"
              } ${interactive ? "cursor-pointer" : "cursor-default"}`}
            >
              <div className="h-3.5 w-3.5 shrink-0 rounded-sm bg-bg-overlay" />
              {!collapsed && <span>{item}</span>}
            </button>
          ))}
        </div>
      </div>
      <button
        onClick={() => interactive && setCollapsed(!collapsed)}
        className={`self-start rounded bg-bg-card p-1 text-text-tertiary ${interactive ? "cursor-pointer hover:text-text-primary" : "cursor-default"}`}
      >
        <svg className={`h-3 w-3 transition-transform ${collapsed ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path d="M11 17l-5-5 5-5M18 17l-5-5 5-5" />
        </svg>
      </button>
    </div>
  );
}

const html = `<div class="sidebar-layout">
  <aside class="sidebar">
    <div class="sidebar-item active">
      <span class="sidebar-icon"></span>
      <span class="sidebar-text">首页</span>
    </div>
    <div class="sidebar-item">
      <span class="sidebar-icon"></span>
      <span class="sidebar-text">分析</span>
    </div>
    <div class="sidebar-item">
      <span class="sidebar-icon"></span>
      <span class="sidebar-text">用户</span>
    </div>
    <div class="sidebar-item">
      <span class="sidebar-icon"></span>
      <span class="sidebar-text">设置</span>
    </div>
  </aside>
  <button class="sidebar-toggle">◀</button>
</div>`;

const css = `.sidebar-layout { display: flex; gap: 0.5rem; }

.sidebar {
  width: 7rem;
  padding: 0.5rem 0.375rem;
  background: #1f2937;
  border-radius: 0.5rem;
  border: 1px solid #374151;
  transition: width 0.3s;
}
.sidebar.collapsed { width: 2.5rem; }

.sidebar-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0.375rem;
  border-radius: 0.25rem;
  font-size: 0.625rem;
  color: #6b7280;
  cursor: pointer;
  transition: all 0.15s;
}
.sidebar-item:hover { background: rgba(255,255,255,0.05); color: #9ca3af; }
.sidebar-item.active { background: rgba(59, 130, 246, 0.1); color: #60a5fa; }

.sidebar-icon {
  width: 0.875rem;
  height: 0.875rem;
  border-radius: 0.125rem;
  background: #374151;
  flex-shrink: 0;
}
.sidebar.collapsed .sidebar-text { display: none; }

.sidebar-toggle {
  align-self: flex-start;
  padding: 0.25rem;
  background: #1f2937;
  border: 1px solid #374151;
  border-radius: 0.25rem;
  color: #6b7280;
  cursor: pointer;
  font-size: 0.625rem;
}`;

const js = `const toggle = document.querySelector('.sidebar-toggle');
const sidebar = document.querySelector('.sidebar');

toggle.addEventListener('click', () => {
  sidebar.classList.toggle('collapsed');
  toggle.textContent = sidebar.classList.contains('collapsed') ? '▶' : '◀';
});`;

registerTermComponent({
  id: "sidebar",
  component: SidebarPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
