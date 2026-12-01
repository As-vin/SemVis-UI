import { registerTermComponent } from "../../registry-core";

function FunnelChartPreview(_props: { interactive?: boolean }) {
  const data = [
    { label: "访问", value: 10000, color: "#3b82f6" },
    { label: "点击", value: 6500, color: "#22c55e" },
    { label: "加购", value: 3200, color: "#eab308" },
    { label: "下单", value: 1200, color: "#f97316" },
    { label: "支付", value: 850, color: "#ef4444" },
  ];
  const max = data[0].value;
  const w = 180;
  const h = 100;
  const cx = w / 2;
  const rowH = h / data.length;

  return (
    <div className="w-full rounded-lg bg-bg-card p-2 ring-1 ring-bg-overlay">
      <div className="mb-1 text-[10px] font-medium text-text-primary">转化漏斗</div>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full" style={{ height: h }}>
        {data.map((d, i) => {
          const ratio = d.value / max;
          const rw = w * ratio * 0.9;
          const y = i * rowH;
          const x = cx - rw / 2;
          return (
            <g key={i}>
              <rect x={x} y={y + 1} width={rw} height={rowH - 2} rx={3} fill={d.color} opacity={0.85} />
              <text x={cx} y={y + rowH / 2 + 3} textAnchor="middle" fill="white" fontSize={7} fontWeight={500}>
                {d.label} {d.value}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

const html = `<div class="chart-wrap">
  <div class="chart-title">转化漏斗</div>
  <svg viewBox="0 0 180 100" class="funnel-chart">
    <rect class="funnel-bar" x="9" y="1" width="162" height="18" rx="3" fill="#3b82f6"/>
    <text x="90" y="14" text-anchor="middle" font-size="7">访问 10000</text>
    <rect class="funnel-bar" x="40.5" y="21" width="99" height="18" rx="3" fill="#22c55e"/>
    <text x="90" y="34" text-anchor="middle" font-size="7">点击 6500</text>
    ...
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
.funnel-chart { width: 100%; height: 6.25rem; }
.funnel-chart .funnel-bar { opacity: 0.85; }
.funnel-chart text { fill: white; font-weight: 500; }`;

const js = `// Funnel hover effect
document.querySelectorAll('.funnel-chart .funnel-bar').forEach(bar => {
  bar.addEventListener('mouseenter', () => {
    bar.style.opacity = '1';
    bar.style.filter = 'brightness(1.2)';
  });
  bar.addEventListener('mouseleave', () => {
    bar.style.opacity = '0.85';
    bar.style.filter = 'none';
  });
});`;

registerTermComponent({
  id: "funnelchart",
  component: FunnelChartPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
