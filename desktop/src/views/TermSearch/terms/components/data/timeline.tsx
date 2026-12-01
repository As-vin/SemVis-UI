import { registerTermComponent } from "../../registry-core";

function TimelinePreview(_props: { interactive?: boolean }) {
  const items = [
    { time: "09:30", title: "提交代码", desc: "feat: 新增用户管理模块", status: "done" },
    { time: "11:00", title: "CR 通过", desc: "代码审查无问题", status: "done" },
    { time: "14:00", title: "合并主干", desc: "PR #284 已合并", status: "done" },
    { time: "16:00", title: "部署预发", desc: "等待 CI 构建完成", status: "pending" },
  ];

  return (
    <div className="w-full pl-1">
      {items.map((item, i) => (
        <div key={i} className="relative flex gap-2 pb-3 last:pb-0">
          {i < items.length - 1 && <div className="absolute left-[5px] top-3 h-full w-px bg-bg-overlay" />}
          <div className={`relative z-10 mt-1 h-2.5 w-2.5 shrink-0 rounded-full border-2 ${item.status === "done" ? "border-brand-500 bg-brand-500" : "border-bg-overlay bg-bg-card"}`} />
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline gap-1.5">
              <span className="text-[9px] text-text-tertiary">{item.time}</span>
              <span className={`text-[10px] ${item.status === "done" ? "text-text-primary" : "text-text-secondary"}`}>{item.title}</span>
            </div>
            <div className="text-[9px] text-text-tertiary">{item.desc}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

const html = `<div class="timeline">
  <div class="timeline-item done">
    <div class="timeline-dot"></div>
    <div class="timeline-body">
      <div class="timeline-header">
        <span class="time">09:30</span>
        <span class="title">提交代码</span>
      </div>
      <div class="desc">feat: 新增用户管理模块</div>
    </div>
  </div>
  <div class="timeline-item done">
    <div class="timeline-dot"></div>
    <div class="timeline-body">
      <div class="timeline-header">
        <span class="time">11:00</span>
        <span class="title">CR 通过</span>
      </div>
      <div class="desc">代码审查无问题</div>
    </div>
  </div>
  <div class="timeline-item pending">
    <div class="timeline-dot"></div>
    <div class="timeline-body">
      <div class="timeline-header">
        <span class="time">16:00</span>
        <span class="title">部署预发</span>
      </div>
      <div class="desc">等待 CI 构建完成</div>
    </div>
  </div>
</div>`;

const css = `.timeline { padding-left: 0.25rem; }
.timeline-item {
  position: relative;
  display: flex;
  gap: 0.5rem;
  padding-bottom: 0.75rem;
}
.timeline-item:last-child { padding-bottom: 0; }
.timeline-item:not(:last-child)::before {
  content: '';
  position: absolute;
  left: 5px;
  top: 10px;
  height: 100%;
  width: 1px;
  background: #374151;
}
.timeline-dot {
  position: relative;
  z-index: 1;
  width: 0.625rem;
  height: 0.625rem;
  border-radius: 50%;
  border: 2px solid;
  flex-shrink: 0;
  margin-top: 0.25rem;
}
.timeline-item.done .timeline-dot { border-color: #3b82f6; background: #3b82f6; }
.timeline-item.pending .timeline-dot { border-color: #374151; background: #1f2937; }
.timeline-header { display: flex; align-items: baseline; gap: 0.375rem; }
.time { font-size: 0.5625rem; color: #6b7280; }
.title { font-size: 0.625rem; }
.timeline-item.done .title { color: #e5e7eb; }
.timeline-item.pending .title { color: #9ca3af; }
.desc { font-size: 0.5625rem; color: #4b5563; }`;

const js = `// Timeline is typically static data display
// Example: dynamically add timeline item
function addTimelineItem(time, title, desc) {
  const container = document.querySelector('.timeline');
  const item = document.createElement('div');
  item.className = 'timeline-item pending';
  item.innerHTML = '<div class="timeline-dot"></div><div class="timeline-body"><div class="timeline-header"><span class="time">' + time + '</span><span class="title">' + title + '</span></div><div class="desc">' + desc + '</div></div>';
  container.appendChild(item);
}`;

registerTermComponent({
  id: "timeline",
  component: TimelinePreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
