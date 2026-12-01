import { useState } from "react";
import { registerTermComponent } from "../../registry-core";

function MenuPreview({ interactive = false }: { interactive?: boolean }) {
  const [open, setOpen] = useState<Set<string>>(new Set(["订单管理"]));
  const [active, setActive] = useState("全部订单");

  const toggle = (key: string) => {
    if (!interactive) return;
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  return (
    <div className="w-full max-w-[180px] rounded-lg bg-bg-card p-2 ring-1 ring-bg-overlay">
      {[
        { label: "首页", icon: true },
        { label: "用户管理", icon: true },
        {
          label: "订单管理",
          icon: true,
          children: ["全部订单", "待发货", "已完成"],
        },
        { label: "设置", icon: true },
      ].map((item) => (
        <div key={item.label}>
          <button
            onClick={() => {
              if (item.children) toggle(item.label);
              else if (interactive) setActive(item.label);
            }}
            className={`flex w-full items-center gap-1.5 rounded px-2 py-1 text-[10px] transition-colors ${
              active === item.label && !item.children ? "bg-brand-500/10 text-brand-400" : "text-text-secondary hover:bg-bg-hover"
            } ${interactive ? "cursor-pointer" : "cursor-default"}`}
          >
            <div className="h-3 w-3 rounded-sm bg-bg-overlay" />
            <span className="flex-1 text-left">{item.label}</span>
            {item.children && (
              <svg className={`h-2.5 w-2.5 text-text-tertiary transition-transform ${open.has(item.label) ? "rotate-90" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path d="M9 5l7 7-7 7" />
              </svg>
            )}
          </button>
          {item.children && open.has(item.label) && (
            <div className="ml-4 mt-0.5 space-y-0.5">
              {item.children.map((child) => (
                <button
                  key={child}
                  onClick={() => interactive && setActive(child)}
                  className={`block w-full rounded px-2 py-0.5 text-left text-[9px] transition-colors ${
                    active === child ? "text-brand-400" : "text-text-tertiary hover:text-text-secondary"
                  }`}
                >
                  {child}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

const html = `<nav class="side-menu">
  <div class="menu-item"><span class="menu-icon"></span>首页</div>
  <div class="menu-item"><span class="menu-icon"></span>用户管理</div>
  <div class="menu-item has-children active">
    <span class="menu-icon"></span>订单管理
    <span class="menu-arrow">▶</span>
  </div>
  <div class="menu-sub">
    <div class="sub-item active">全部订单</div>
    <div class="sub-item">待发货</div>
    <div class="sub-item">已完成</div>
  </div>
  <div class="menu-item"><span class="menu-icon"></span>设置</div>
</nav>`;

const css = `.side-menu {
  width: 180px;
  padding: 0.5rem;
  background: #1f2937;
  border-radius: 0.5rem;
  border: 1px solid #374151;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  font-size: 0.625rem;
  color: #9ca3af;
  cursor: pointer;
  transition: all 0.15s;
}
.menu-item:hover { background: rgba(255,255,255,0.05); }
.menu-item.active { background: rgba(59, 130, 246, 0.1); color: #60a5fa; }

.menu-icon {
  width: 0.75rem;
  height: 0.75rem;
  border-radius: 0.125rem;
  background: #374151;
  flex-shrink: 0;
}

.menu-arrow {
  margin-left: auto;
  font-size: 0.5rem;
  color: #6b7280;
  transition: transform 0.2s;
}
.menu-item.open .menu-arrow { transform: rotate(90deg); }

.menu-sub {
  margin-left: 1rem;
  margin-top: 0.125rem;
}
.sub-item {
  padding: 0.125rem 0.5rem;
  font-size: 0.5625rem;
  color: #6b7280;
  border-radius: 0.25rem;
  cursor: pointer;
}
.sub-item:hover { color: #9ca3af; }
.sub-item.active { color: #60a5fa; }`;

const js = `document.querySelectorAll('.menu-item.has-children').forEach(item => {
  item.addEventListener('click', () => {
    item.classList.toggle('open');
    const sub = item.nextElementSibling;
    if (sub) sub.style.display = sub.style.display === 'none' ? 'block' : 'none';
  });
});`;

registerTermComponent({
  id: "menu",
  component: MenuPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
