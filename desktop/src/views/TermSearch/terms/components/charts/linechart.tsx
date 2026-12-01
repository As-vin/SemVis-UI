import { registerTermComponent } from "../../registry-core";

function LineChartPreview(_props: { interactive?: boolean }) {
  const data = [20, 45, 30, 60, 55, 80, 70];
  const labels = ["一", "二", "三", "四", "五", "六", "日"];
  const max = 100;
  const w = 200;
  const h = 80;
  const pad = 16;

  const points = data.map((v, i) => {
    const x = pad + (i / (data.length - 1)) * (w - pad * 2);
    const y = h - pad - (v / max) * (h - pad * 2);
    return `${x},${y}`;
  }).join(" ");

  return (
    <div className="w-full rounded-lg bg-bg-card p-2 ring-1 ring-bg-overlay">
      <div className="mb-1 text-[10px] font-medium text-text-primary">周访问量趋势</div>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full" style={{ height: h }}>
        {/* grid */}
        {[0, 25, 50, 75, 100].map((g) => {
          const y = h - pad - (g / max) * (h - pad * 2);
          return <line key={g} x1={pad} y1={y} x2={w - pad} y2={y} stroke="#374151" strokeWidth={0.5} strokeDasharray="2 2" />;
        })}
        {/* area */}
        <polygon
          points={`${pad},${h - pad} ${points} ${w - pad},${h - pad}`}
          fill="rgba(59,130,246,0.15)"
        />
        {/* line */}
        <polyline points={points} fill="none" stroke="#3b82f6" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        {/* dots */}
        {data.map((v, i) => {
          const x = pad + (i / (data.length - 1)) * (w - pad * 2);
          const y = h - pad - (v / max) * (h - pad * 2);
          return <circle key={i} cx={x} cy={y} r={2.5} fill="#3b82f6" stroke="#1f2937" strokeWidth={1.5} />;
        })}
        {/* labels */}
        {labels.map((l, i) => {
          const x = pad + (i / (labels.length - 1)) * (w - pad * 2);
          return <text key={i} x={x} y={h - 2} textAnchor="middle" fill="#6b7280" fontSize={7}>{l}</text>;
        })}
      </svg>
    </div>
  );
}

const html = `<div class="chart-wrap">
  <div class="chart-title">周访问量趋势</div>
  <svg viewBox="0 0 200 80" class="line-chart">
    <polygon class="area" points="16,64 16,51 46,30 ... 184,64"/>
    <polyline class="line" points="16,51 46,30 ... 184,19"/>
    <circle cx="16" cy="51" r="2.5"/>
    ...
    <text x="16" y="78">一</text>
  </svg>
</div>`;

const css = `.chart-wrap {
  padding: 0.5rem;
  background: #1f2937;
  border-radius: 0.5rem;
  border: 1px solid #374151;
}
.chart-title {
  font-size: 0.625rem;
  font-weight: 500;
  color: #e5e7eb;
  margin-bottom: 0.25rem;
}
.line-chart { width: 100%; height: 5rem; }
.line-chart .area { fill: rgba(59,130,246,0.15); }
.line-chart .line { fill: none; stroke: #3b82f6; stroke-width: 2; stroke-linecap: round; }
.line-chart text { fill: #6b7280; font-size: 7px; }`;

const js = `// Animate line chart on load
const line = document.querySelector('.line-chart .line');
const length = line.getTotalLength();
line.style.strokeDasharray = length;
line.style.strokeDashoffset = length;
line.animate([
  { strokeDashoffset: length },
  { strokeDashoffset: 0 }
], { duration: 1000, easing: 'ease-out', fill: 'forwards' });`;

registerTermComponent({
  id: "linechart",
  component: LineChartPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
