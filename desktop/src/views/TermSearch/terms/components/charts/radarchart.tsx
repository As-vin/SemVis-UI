import { registerTermComponent } from "../../registry-core";

function RadarChartPreview(_props: { interactive?: boolean }) {
  const labels = ["速度", "稳定", "功能", "易用", "安全"];
  const values = [0.8, 0.9, 0.7, 0.85, 0.75];
  const cx = 50;
  const cy = 45;
  const r = 28;
  const n = labels.length;

  const point = (i: number, val: number) => {
    const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
    return { x: cx + r * val * Math.cos(angle), y: cy + r * val * Math.sin(angle) };
  };

  const poly = values.map((v, i) => {
    const p = point(i, v);
    return `${p.x},${p.y}`;
  }).join(" ");

  return (
    <div className="w-full rounded-lg bg-bg-card p-2 ring-1 ring-bg-overlay">
      <div className="mb-1 text-[10px] font-medium text-text-primary">能力评估</div>
      <svg viewBox="0 0 100 80" className="w-full" style={{ height: 80 }}>
        {[0.2, 0.4, 0.6, 0.8, 1].map((s) => {
          const pts = Array.from({ length: n }, (_, i) => point(i, s));
          return <polygon key={s} points={pts.map((p) => `${p.x},${p.y}`).join(" ")} fill="none" stroke="#374151" strokeWidth={0.5} />;
        })}
        {Array.from({ length: n }, (_, i) => {
          const p = point(i, 1);
          return <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="#374151" strokeWidth={0.5} />;
        })}
        <polygon points={poly} fill="rgba(59,130,246,0.2)" stroke="#3b82f6" strokeWidth={1.5} />
        {values.map((v, i) => {
          const p = point(i, v);
          return <circle key={i} cx={p.x} cy={p.y} r={2} fill="#3b82f6" stroke="#1f2937" strokeWidth={1} />;
        })}
        {labels.map((l, i) => {
          const p = point(i, 1.18);
          return <text key={i} x={p.x} y={p.y + 2} textAnchor="middle" fill="#9ca3af" fontSize={6}>{l}</text>;
        })}
      </svg>
    </div>
  );
}

const html = `<div class="chart-wrap">
  <div class="chart-title">能力评估</div>
  <svg viewBox="0 0 100 80" class="radar-chart">
    <polygon class="grid" points="50,17 73,30 ..." fill="none" stroke="#374151"/>
    <polygon class="area" points="50,25 68,32 ..." fill="rgba(59,130,246,0.2)" stroke="#3b82f6"/>
    <circle cx="50" cy="25" r="2" fill="#3b82f6"/>
    <text x="50" y="12">速度</text>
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
.radar-chart { width: 100%; height: 5rem; }
.radar-chart .grid { stroke-width: 0.5; }
.radar-chart .area { stroke-width: 1.5; stroke-linejoin: round; }
.radar-chart text { fill: #9ca3af; font-size: 6px; }`;

const js = `// Radar chart data update
function updateRadar(values) {
  const area = document.querySelector('.radar-chart .area');
  const points = values.map((v, i) => {
    const angle = (Math.PI * 2 * i) / 5 - Math.PI / 2;
    const x = 50 + 28 * v * Math.cos(angle);
    const y = 45 + 28 * v * Math.sin(angle);
    return x + ',' + y;
  }).join(' ');
  area.setAttribute('points', points);
}`;

registerTermComponent({
  id: "radarchart",
  component: RadarChartPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
