import { useState } from "react";
import { registerTermComponent } from "../../registry-core";

function CalendarPreview(_props: { interactive?: boolean }) {
  const [month] = useState(6); // July
  const year = 2026;
  const daysInMonth = 31;
  const startDay = 3; // Wednesday

  const events: Record<number, string> = { 7: "会议", 15: "截止", 24: "发布" };
  const eventColor: Record<string, string> = { 会议: "bg-brand-500", 截止: "bg-yellow-500", 发布: "bg-green-500" };

  const header = ["日", "一", "二", "三", "四", "五", "六"];
  const days = [];
  for (let i = 0; i < startDay; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);

  return (
    <div className="w-full rounded-lg bg-bg-card p-2 ring-1 ring-bg-overlay">
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-[10px] font-medium text-text-primary">{year}年{month + 1}月</span>
        <div className="flex gap-1">
          <button className="rounded p-0.5 text-[8px] text-text-tertiary hover:bg-bg-hover">◀</button>
          <button className="rounded p-0.5 text-[8px] text-text-tertiary hover:bg-bg-hover">▶</button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-px">
        {header.map((h) => (
          <div key={h} className="py-0.5 text-center text-[8px] text-text-tertiary">{h}</div>
        ))}
        {days.map((d, i) => (
          <div key={i} className={`relative py-0.5 text-center text-[9px] ${d === 7 ? "text-brand-400" : "text-text-secondary"}`}>
            {d}
            {d && events[d] && <div className={`mx-auto mt-0.5 h-1 w-1 rounded-full ${eventColor[events[d]]}`} />}
          </div>
        ))}
      </div>
    </div>
  );
}

const html = `<div class="calendar">
  <div class="calendar-header">
    <strong>2026年7月</strong>
    <div class="calendar-nav">
      <button>◀</button><button>▶</button>
    </div>
  </div>
  <div class="calendar-grid">
    <div class="weekday">日</div><div class="weekday">一</div>...<div class="weekday">六</div>
    <div class="day"></div><div class="day"></div><div class="day"></div>
    <div class="day today">1</div>
    <div class="day">7<span class="dot meeting"></span></div>
    ...
  </div>
</div>`;

const css = `.calendar {
  padding: 0.5rem;
  background: #1f2937;
  border-radius: 0.5rem;
  border: 1px solid #374151;
}
.calendar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.375rem;
}
.calendar-header strong {
  font-size: 0.625rem;
  color: #e5e7eb;
}
.calendar-nav button {
  padding: 0.0625rem 0.125rem;
  font-size: 0.5rem;
  color: #6b7280;
  background: none;
  border: none;
  cursor: pointer;
}
.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 1px;
}
.weekday {
  text-align: center;
  padding: 0.125rem 0;
  font-size: 0.5rem;
  color: #6b7280;
}
.day {
  text-align: center;
  padding: 0.125rem 0;
  font-size: 0.5625rem;
  color: #9ca3af;
  position: relative;
}
.day.today { color: #60a5fa; font-weight: 600; }
.dot {
  display: block;
  width: 0.25rem;
  height: 0.25rem;
  border-radius: 50%;
  margin: 0.125rem auto 0;
}
.dot.meeting { background: #3b82f6; }
.dot.deadline { background: #eab308; }
.dot.release { background: #22c55e; }`;

const js = `// Calendar navigation
let currentMonth = 6; // July
function renderCalendar(month) {
  // Recalculate days and re-render grid
}
document.querySelectorAll('.calendar-nav button').forEach((btn, idx) => {
  btn.addEventListener('click', () => {
    currentMonth += idx === 0 ? -1 : 1;
    renderCalendar(currentMonth);
  });
});`;

registerTermComponent({
  id: "calendar",
  component: CalendarPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
