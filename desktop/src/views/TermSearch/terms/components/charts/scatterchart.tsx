import { registerTermComponent } from "../../registry-core";

function ScatterChartPreview(_props: { interactive?: boolean }) {
  const data = [
    { x: 20, y: 30, group: "A" },
    { x: 35, y: 55, group: "A" },
    { x: 50, y: 40, group: "A" },
    { x: 65, y: 70, group: "A" },
    { x: 80, y: 50, group: "A" },
    { x: 25, y: 60, group: "B" },
    { x: 45, y: 25, group: "B" },
    { x: 60, y: 55, group: "B" },
    { x: 75, y: 35, group: "B" },
    { x: 55, y: 65, group: "B" },
  ];
  const colors: Record<string, string> = { A: "#3b82f6", B: "#ef4444" };
  const w = 180;
  const h = 90;
  const pad = 12;

  return (
    <div className="w-full rounded-lg bg-bg-card p-2 ring-1 ring-bg-overlay">
      <div className="mb-1 text-[10px] font-medium text-text-primary">相关性分析</div>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full" style={{ height: h }}>
        <line x1={pad} y1={h - pad} x2={w - pad} y2={h - pad} stroke="#374151" strokeWidth={0.5} />
        <line x1={pad} y1={pad} x2={pad} y2={h - pad} stroke="#374151" strokeWidth={0.5} />
        {/* trend line */}
        <line x1={pad + 20} y1={h - pad - 30} x2={w - pad - 20} y2={h - pad - 55} stroke="#4b5563" strokeWidth={0.5} strokeDasharray="3 3" />
        {data.map((d, i) => (
          <circle
            key={i}
            cx={pad + d.x}
            cy={h - pad - d.y}
            r={3}
            fill={colors[d.group]}
            opacity={0.7}
            stroke="#1f2937"
            strokeWidth={0.5}
          />
        ))}
      </svg>
      <div className="mt-1 flex gap-3">
        {Object.entries(colors).map(([g, c]) => (
          <div key={g} className="flex items-center gap-1 text-[8px] text-text-tertiary">
            <div className="h-2 w-2 rounded-full" style={{ background: c }} />
            <span>组{g}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const html = `<div class="chart-wrap">
  <div class="chart-title">相关性分析</div>
  <svg viewBox="0 0 180 90" class="scatter-chart">
    <line class="axis" x1="12" y1="78" x2="168" y2="78"/>
    <line class="axis" x1="12" y1="12" x2="12" y2="78"/>
    <line class="trend" x1="32" y1="48" x2="148" y2="23"/>
    <circle cx="32" cy="48" r="3" fill="#3b82f6" opacity="0.7"/>
    <circle cx="47" cy="23" r="3" fill="#3b82f6" opacity="0.7"/>
    <circle cx="37" cy="18" r="3" fill="#ef4444" opacity="0.7"/>
  </svg>
  <div class="scatter-legend">
    <span><span class="dot" style="background:#3b82f6"></span>组A</span>
    <span><span class="dot" style="background:#ef4444"></span>组B</span>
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
.scatter-chart { width: 100%; height: 5.5rem; }
.scatter-chart .axis { stroke: #374151; stroke-width: 0.5; }
.scatter-chart .trend { stroke: #4b5563; stroke-width: 0.5; stroke-dasharray: 3 3; }
.scatter-legend {
  display: flex;
  gap: 0.75rem;
  margin-top: 0.25rem;
}
.scatter-legend span {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.5rem;
  color: #6b7280;
}
.dot {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  flex-shrink: 0;
}`;

const js = `// Scatter plot tooltip on hover
document.querySelectorAll('.scatter-chart circle').forEach(dot => {
  dot.addEventListener('mouseenter', () => {
    dot.setAttribute('r', '5');
    dot.style.opacity = '1';
  });
  dot.addEventListener('mouseleave', () => {
    dot.setAttribute('r', '3');
    dot.style.opacity = '0.7';
  });
});`;

registerTermComponent({
  id: "scatterchart",
  component: ScatterChartPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
