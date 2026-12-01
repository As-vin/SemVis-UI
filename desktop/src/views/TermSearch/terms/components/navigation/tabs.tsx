import { useState } from "react";
import { registerTermComponent } from "../../registry-core";

function TabsPreview({ interactive = false }: { interactive?: boolean }) {
  const [active, setActive] = useState("概览");
  const items = ["概览", "详情", "评论"];

  return (
    <div className="w-full max-w-[240px]">
      <div className="flex border-b border-bg-overlay">
        {items.map((item) => (
          <button
            key={item}
            onClick={() => interactive && setActive(item)}
            className={`relative px-3 py-1.5 text-xs transition-colors ${
              active === item ? "text-brand-400 font-medium" : "text-text-tertiary hover:text-text-secondary"
            } ${interactive ? "cursor-pointer" : "cursor-default"}`}
          >
            {item}
            {active === item && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-t bg-brand-500" />
            )}
          </button>
        ))}
      </div>
      <div className="mt-2 rounded-lg bg-bg-card p-2 ring-1 ring-bg-overlay">
        <div className="h-1.5 w-3/4 rounded bg-bg-overlay" />
        <div className="mt-1 h-1.5 w-1/2 rounded bg-bg-overlay" />
        <div className="mt-1 h-1.5 w-2/3 rounded bg-bg-overlay" />
      </div>
    </div>
  );
}

const html = `<div class="tabs">
  <div class="tab-header">
    <button class="tab active">概览</button>
    <button class="tab">详情</button>
    <button class="tab">评论</button>
  </div>
  <div class="tab-panel">
    <div class="skeleton-line" style="width:75%"></div>
    <div class="skeleton-line" style="width:50%"></div>
    <div class="skeleton-line" style="width:66%"></div>
  </div>
</div>`;

const css = `.tabs { width: 100%; max-width: 240px; }

.tab-header {
  display: flex;
  border-bottom: 1px solid #374151;
}

.tab {
  position: relative;
  padding: 0.375rem 0.75rem;
  background: none;
  border: none;
  font-size: 0.75rem;
  color: #6b7280;
  cursor: pointer;
  transition: color 0.2s;
}
.tab:hover { color: #9ca3af; }
.tab.active {
  color: #60a5fa;
  font-weight: 500;
}
.tab.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: #3b82f6;
  border-radius: 1px 1px 0 0;
}

.tab-panel {
  margin-top: 0.5rem;
  padding: 0.5rem;
  background: #1f2937;
  border-radius: 0.5rem;
  border: 1px solid #374151;
}

.skeleton-line {
  height: 0.375rem;
  background: #374151;
  border-radius: 0.125rem;
  margin-bottom: 0.25rem;
}`;

const js = `document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});`;

registerTermComponent({
  id: "tabs",
  component: TabsPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
