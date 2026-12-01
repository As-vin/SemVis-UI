import { registerTermComponent } from "../../registry-core";

function BarChartPreview(_props: { interactive?: boolean }) {
  const data = [
    { label: "1月", value: 45 },
    { label: "2月", value: 72 },
    { label: "3月", value: 58 },
    { label: "4月", value: 90 },
    { label: "5月", value: 65 },
  ];
  const max = 100;
  const w = 180;
  const h = 80;
  const pad = 12;
  const barW = 18;

  return (
    <div className="w-full rounded-lg bg-bg-card p-2 ring-1 ring-bg-overlay">
      <div className="mb-1 text-[10px] font-medium text-text-primary">月度营收</div>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full" style={{ height: h }}>
        {/* grid */}
        {[0, 50, 100].map((g) => {
          const y = h - pad - (g / max) * (h - pad * 2);
          return <line key={g} x1={pad} y1={y} x2={w - pad} y2={y} stroke="#374151" strokeWidth={0.5} strokeDasharray="2 2" />;
        })}
        {data.map((d, i) => {
          const x = pad + 10 + i * ((w - pad * 2 - 20) / data.length);
          const bh = (d.value / max) * (h - pad * 2);
          const y = h - pad - bh;
          return (
            <g key={i}>
              <rect x={x} y={y} width={barW} height={bh} rx={2} fill="#3b82f6" opacity={0.85} />
              <text x={x + barW / 2} y={h - 2} textAnchor="middle" fill="#6b7280" fontSize={7}>{d.label}</text>
              <text x={x + barW / 2} y={y - 3} textAnchor="middle" fill="#9ca3af" fontSize={7}>{d.value}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

const html = `<div class="chart-wrap">
  <div class="chart-title">月度营收</div>
  <svg viewBox="0 0 180 80" class="bar-chart">
    <rect class="bar" x="20" y="35" width="18" height="29" rx="2"/>
    <rect class="bar" x="52" y="12" width="18" height="52" rx="2"/>
    ...
    <text x="29" y="78">1月</text>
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
.bar-chart { width: 100%; height: 5rem; }
.bar-chart .bar { fill: #3b82f6; opacity: 0.85; }
.bar-chart text { fill: #6b7280; font-size: 7px; }`;

const js = `// Bar chart animation
const bars = document.querySelectorAll('.bar-chart .bar');
bars.forEach((bar, i) => {
  const height = bar.getAttribute('height');
  const y = bar.getAttribute('y');
  bar.setAttribute('height', 0);
  bar.setAttribute('y', 64);
  bar.animate([
    { height: 0, y: 64 },
    { height: height, y: y }
  ], { duration: 600, delay: i * 100, easing: 'ease-out', fill: 'forwards' });
});`;

registerTermComponent({
  id: "barchart",
  component: BarChartPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
