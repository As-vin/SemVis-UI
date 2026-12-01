import { registerTermComponent } from "../../registry-core";

function PieChartPreview(_props: { interactive?: boolean }) {
  const data = [
    { label: "技术", value: 35, color: "#3b82f6" },
    { label: "设计", value: 25, color: "#22c55e" },
    { label: "产品", value: 20, color: "#eab308" },
    { label: "运营", value: 20, color: "#a855f7" },
  ];
  const total = data.reduce((s, d) => s + d.value, 0);
  const cx = 50;
  const cy = 40;
  const r = 30;

  let start = 0;
  const slices = data.map((d) => {
    const angle = (d.value / total) * 360;
    const end = start + angle;
    const largeArc = angle > 180 ? 1 : 0;
    const x1 = cx + r * Math.cos((Math.PI * start) / 180);
    const y1 = cy + r * Math.sin((Math.PI * start) / 180);
    const x2 = cx + r * Math.cos((Math.PI * end) / 180);
    const y2 = cy + r * Math.sin((Math.PI * end) / 180);
    const path = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
    const mid = start + angle / 2;
    const lx = cx + (r + 12) * Math.cos((Math.PI * mid) / 180);
    const ly = cy + (r + 12) * Math.sin((Math.PI * mid) / 180);
    start = end;
    return { ...d, path, lx, ly, mid };
  });

  return (
    <div className="w-full rounded-lg bg-bg-card p-2 ring-1 ring-bg-overlay">
      <div className="mb-1 text-[10px] font-medium text-text-primary">部门人员占比</div>
      <div className="flex items-center gap-3">
        <svg viewBox="0 0 100 80" className="h-20 w-24 shrink-0">
          {slices.map((s, i) => (
            <g key={i}>
              <path d={s.path} fill={s.color} stroke="#1f2937" strokeWidth={1.5} />
            </g>
          ))}
          <circle cx={cx} cy={cy} r={10} fill="#1f2937" />
          <text x={cx} y={cy + 1} textAnchor="middle" fill="#e5e7eb" fontSize={6} fontWeight={600}>100%</text>
        </svg>
        <div className="flex flex-col gap-1">
          {slices.map((s, i) => (
            <div key={i} className="flex items-center gap-1 text-[9px]">
              <div className="h-2 w-2 rounded-sm" style={{ background: s.color }} />
              <span className="text-text-secondary">{s.label}</span>
              <span className="text-text-tertiary">{s.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const html = `<div class="chart-wrap">
  <div class="chart-title">部门人员占比</div>
  <div class="pie-layout">
    <svg viewBox="0 0 100 80" class="pie-chart">
      <path class="slice" d="M 50 40 L 80 40 A 30 30 0 0 1 35 67 Z" fill="#3b82f6"/>
      <path class="slice" d="M 50 40 L 35 67 A 30 30 0 0 1 23 28 Z" fill="#22c55e"/>
      ...
      <circle cx="50" cy="40" r="10" fill="#1f2937"/>
      <text x="50" y="41" text-anchor="middle" font-size="6">100%</text>
    </svg>
    <div class="pie-legend">
      <div class="legend-item"><span class="dot" style="background:#3b82f6"></span>技术 35%</div>
      <div class="legend-item"><span class="dot" style="background:#22c55e"></span>设计 25%</div>
    </div>
  </div>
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
.pie-layout { display: flex; align-items: center; gap: 0.75rem; }
.pie-chart { width: 6rem; height: 5rem; flex-shrink: 0; }
.pie-chart .slice { stroke: #1f2937; stroke-width: 1.5; }
.pie-legend { display: flex; flex-direction: column; gap: 0.25rem; }
.legend-item {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.5625rem;
  color: #9ca3af;
}
.dot {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 0.125rem;
  flex-shrink: 0;
}`;

const js = `// Pie slice hover highlight
document.querySelectorAll('.pie-chart .slice').forEach(slice => {
  slice.addEventListener('mouseenter', () => {
    slice.style.opacity = '0.8';
    slice.style.transform = 'scale(1.02)';
    slice.style.transformOrigin = '50px 40px';
  });
  slice.addEventListener('mouseleave', () => {
    slice.style.opacity = '1';
    slice.style.transform = 'scale(1)';
  });
});`;

registerTermComponent({
  id: "piechart",
  component: PieChartPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
