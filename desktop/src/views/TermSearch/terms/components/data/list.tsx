import { useState } from "react";
import { registerTermComponent } from "../../registry-core";

function ListPreview({ interactive = false }: { interactive?: boolean }) {
  const [items, setItems] = useState([
    { id: 1, title: "项目启动会议", desc: "讨论Q3产品规划与资源分配", time: "10:00", done: false },
    { id: 2, title: "设计评审", desc: "确认新版首页视觉方案", time: "14:00", done: true },
    { id: 3, title: "代码走查", desc: "核心模块安全审计", time: "16:30", done: false },
  ]);

  const toggle = (id: number) => {
    if (!interactive) return;
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, done: !i.done } : i)));
  };

  return (
    <div className="w-full space-y-1">
      {items.map((item) => (
        <div
          key={item.id}
          onClick={() => toggle(item.id)}
          className={`flex items-start gap-2 rounded-lg bg-bg-card p-2 ring-1 ring-bg-overlay transition-opacity ${interactive ? "cursor-pointer" : "cursor-default"} ${item.done ? "opacity-50" : ""}`}
        >
          <div className={`mt-0.5 h-3.5 w-3.5 shrink-0 rounded border ${item.done ? "border-green-500 bg-green-500" : "border-bg-overlay"} flex items-center justify-center`}>
            {item.done && (
              <svg className="h-2.5 w-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path d="M5 13l4 4L19 7" />
              </svg>
            )}
          </div>
          <div className="min-w-0 flex-1">
            <div className={`text-[10px] ${item.done ? "text-text-tertiary line-through" : "text-text-primary"}`}>{item.title}</div>
            <div className="text-[9px] text-text-tertiary">{item.desc}</div>
          </div>
          <span className="shrink-0 text-[9px] text-text-tertiary">{item.time}</span>
        </div>
      ))}
    </div>
  );
}

const html = `<div class="task-list">
  <div class="task-item">
    <div class="task-check"></div>
    <div class="task-body">
      <div class="task-title">项目启动会议</div>
      <div class="task-desc">讨论Q3产品规划与资源分配</div>
    </div>
    <span class="task-time">10:00</span>
  </div>
  <div class="task-item done">
    <div class="task-check checked">✓</div>
    <div class="task-body">
      <div class="task-title">设计评审</div>
      <div class="task-desc">确认新版首页视觉方案</div>
    </div>
    <span class="task-time">14:00</span>
  </div>
</div>`;

const css = `.task-list { display: flex; flex-direction: column; gap: 0.25rem; }
.task-item {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  padding: 0.5rem;
  background: #1f2937;
  border-radius: 0.5rem;
  border: 1px solid #374151;
}
.task-check {
  width: 0.875rem;
  height: 0.875rem;
  border: 1px solid #374151;
  border-radius: 0.25rem;
  flex-shrink: 0;
  margin-top: 0.125rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.5rem;
  color: white;
}
.task-check.checked { background: #22c55e; border-color: #22c55e; }
.task-body { flex: 1; min-width: 0; }
.task-title { font-size: 0.625rem; color: #e5e7eb; }
.task-desc { font-size: 0.5625rem; color: #4b5563; }
.task-time { font-size: 0.5625rem; color: #6b7280; flex-shrink: 0; }
.task-item.done { opacity: 0.5; }
.task-item.done .task-title { text-decoration: line-through; color: #6b7280; }`;

const js = `document.querySelectorAll('.task-item').forEach(item => {
  item.addEventListener('click', () => {
    item.classList.toggle('done');
    const check = item.querySelector('.task-check');
    check.classList.toggle('checked');
    check.textContent = check.classList.contains('checked') ? '✓' : '';
  });
});`;

registerTermComponent({
  id: "list",
  component: ListPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
