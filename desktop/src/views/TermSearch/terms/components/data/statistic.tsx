import { registerTermComponent } from "../../registry-core";

function StatisticPreview(_props: { interactive?: boolean }) {
  const stats = [
    { label: "总销售额", value: "¥128,450", change: "+12.5%", up: true },
    { label: "活跃用户", value: "8,432", change: "+5.2%", up: true },
    { label: "订单数量", value: "1,205", change: "-2.1%", up: false },
  ];

  return (
    <div className="grid w-full grid-cols-3 gap-2">
      {stats.map((s, i) => (
        <div key={i} className="rounded-lg bg-bg-card p-2 ring-1 ring-bg-overlay">
          <div className="mb-0.5 text-[8px] text-text-tertiary">{s.label}</div>
          <div className="mb-0.5 text-[11px] font-semibold text-text-primary">{s.value}</div>
          <div className={`text-[8px] ${s.up ? "text-green-400" : "text-red-400"}`}>
            {s.change}
          </div>
        </div>
      ))}
    </div>
  );
}

const html = `<div class="stat-grid">
  <div class="stat-card">
    <div class="stat-label">总销售额</div>
    <div class="stat-value">¥128,450</div>
    <div class="stat-change up">+12.5%</div>
  </div>
  <div class="stat-card">
    <div class="stat-label">活跃用户</div>
    <div class="stat-value">8,432</div>
    <div class="stat-change up">+5.2%</div>
  </div>
  <div class="stat-card">
    <div class="stat-label">订单数量</div>
    <div class="stat-value">1,205</div>
    <div class="stat-change down">-2.1%</div>
  </div>
</div>`;

const css = `.stat-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.5rem;
}
.stat-card {
  padding: 0.5rem;
  background: #1f2937;
  border-radius: 0.5rem;
  border: 1px solid #374151;
}
.stat-label {
  font-size: 0.5rem;
  color: #6b7280;
  margin-bottom: 0.125rem;
}
.stat-value {
  font-size: 0.6875rem;
  font-weight: 600;
  color: #e5e7eb;
  margin-bottom: 0.125rem;
}
.stat-change {
  font-size: 0.5rem;
}
.stat-change.up { color: #4ade80; }
.stat-change.down { color: #f87171; }`;

const js = `// Update statistic value dynamically
function updateStat(index, newValue, change) {
  const cards = document.querySelectorAll('.stat-card');
  cards[index].querySelector('.stat-value').textContent = newValue;
  cards[index].querySelector('.stat-change').textContent = change;
}`;

registerTermComponent({
  id: "statistic",
  component: StatisticPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
