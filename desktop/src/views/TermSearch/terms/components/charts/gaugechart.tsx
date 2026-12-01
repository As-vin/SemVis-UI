import { registerTermComponent } from "../../registry-core";

function GaugeChartPreview(_props: { interactive?: boolean }) {
  const value = 78;
  const min = 0;
  const max = 100;
  const cx = 60;
  const cy = 55;
  const r = 38;
  const startAngle = -Math.PI * 0.75;
  const endAngle = Math.PI * 0.75;
  const totalAngle = endAngle - startAngle;
  const currentAngle = startAngle + (value / max) * totalAngle;

  const arc = (start: number, end: number) => {
    const x1 = cx + r * Math.cos(start);
    const y1 = cy + r * Math.sin(start);
    const x2 = cx + r * Math.cos(end);
    const y2 = cy + r * Math.sin(end);
    const largeArc = end - start > Math.PI ? 1 : 0;
    return `M ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2}`;
  };

  const nx = cx + (r - 8) * Math.cos(currentAngle);
  const ny = cy + (r - 8) * Math.sin(currentAngle);

  return (
    <div className="w-full rounded-lg bg-bg-card p-2 ring-1 ring-bg-overlay">
      <div className="mb-1 text-[10px] font-medium text-text-primary">系统健康度</div>
      <svg viewBox="0 0 120 65" className="w-full" style={{ height: 65 }}>
        <path d={arc(startAngle, endAngle)} fill="none" stroke="#374151" strokeWidth={8} strokeLinecap="round" />
        <path d={arc(startAngle, currentAngle)} fill="none" stroke="#3b82f6" strokeWidth={8} strokeLinecap="round" />
        <circle cx={nx} cy={ny} r={4} fill="#60a5fa" stroke="#1f2937" strokeWidth={1.5} />
        <text x={cx} y={cy + 6} textAnchor="middle" fill="#e5e7eb" fontSize={12} fontWeight={600}>{value}</text>
        <text x={cx} y={cy + 16} textAnchor="middle" fill="#6b7280" fontSize={6}>健康度</text>
      </svg>
      <div className="mt-1 flex justify-between text-[8px] text-text-tertiary">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}

const html = `<div class="chart-wrap">
  <div class="chart-title">系统健康度</div>
  <svg viewBox="0 0 120 65" class="gauge-chart">
    <path class="track" d="M 18.4 54.6 A 38 38 0 1 1 101.6 54.6" fill="none" stroke="#374151" stroke-width="8" stroke-linecap="round"/>
    <path class="progress" d="M 18.4 54.6 A 38 38 0 1 1 101.6 54.6" fill="none" stroke="#3b82f6" stroke-width="8" stroke-linecap="round" stroke-dasharray="179 179"/>
    <circle class="knob" cx="78" cy="18" r="4" fill="#60a5fa"/>
    <text x="60" y="61" text-anchor="middle" font-size="12" font-weight="600">78</text>
    <text x="60" y="71" text-anchor="middle" font-size="6">健康度</text>
  </svg>
  <div class="gauge-labels"><span>0</span><span>100</span></div>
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
.gauge-chart { width: 100%; height: 4rem; }
.gauge-chart .progress {
  stroke-dasharray: 140 179;
  stroke-dashoffset: 0;
}
.gauge-labels {
  display: flex;
  justify-content: space-between;
  margin-top: 0.25rem;
  font-size: 0.5rem;
  color: #6b7280;
}`;

const js = `// Animate gauge value
const progress = document.querySelector('.gauge-chart .progress');
const target = 140; // (78/100) * 179
progress.style.strokeDasharray = '0 179';
progress.animate([
  { strokeDasharray: '0 179' },
  { strokeDasharray: target + ' 179' }
], { duration: 1000, easing: 'ease-out', fill: 'forwards' });`;

registerTermComponent({
  id: "gaugechart",
  component: GaugeChartPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});