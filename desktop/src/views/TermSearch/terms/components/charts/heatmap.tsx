import { registerTermComponent } from "../../registry-core";

function HeatmapPreview(_props: { interactive?: boolean }) {
  const days = ["一", "二", "三", "四", "五", "六", "日"];
  const hours = ["早", "中", "晚"];
  const values = [
    [2, 4, 1, 3, 5, 2, 1],
    [5, 3, 4, 2, 4, 3, 2],
    [1, 2, 3, 4, 2, 5, 4],
  ];
  const max = 5;

  const color = (v: number) => {
    const intensity = v / max;
    return `rgba(59, 130, 246, ${0.1 + intensity * 0.85})`;
  };

  return (
    <div className="w-full rounded-lg bg-bg-card p-2 ring-1 ring-bg-overlay">
      <div className="mb-1 text-[10px] font-medium text-text-primary">活跃度热力图</div>
      <div className="flex gap-2">
        <div className="flex flex-col justify-around py-4">
          {hours.map((h) => (
            <span key={h} className="text-[8px] text-text-tertiary">{h}</span>
          ))}
        </div>
        <div>
          <div className="mb-1 flex justify-around">
            {days.map((d) => (
              <span key={d} className="w-5 text-center text-[8px] text-text-tertiary">{d}</span>
            ))}
          </div>
          <div className="flex flex-col gap-1">
            {values.map((row, ri) => (
              <div key={ri} className="flex gap-1">
                {row.map((v, ci) => (
                  <div
                    key={ci}
                    className="h-5 w-5 rounded-sm"
                    style={{ background: color(v) }}
                    title={`${v}`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-1.5 flex items-center gap-1 text-[8px] text-text-tertiary">
        <span>低</span>
        <div className="h-2 w-16 rounded-sm" style={{ background: "linear-gradient(to right, rgba(59,130,246,0.1), rgba(59,130,246,0.95))" }} />
        <span>高</span>
      </div>
    </div>
  );
}

const html = `<div class="chart-wrap">
  <div class="chart-title">活跃度热力图</div>
  <div class="heatmap">
    <div class="row-labels"><span>早</span><span>中</span><span>晚</span></div>
    <div class="grid-wrap">
      <div class="col-labels"><span>一</span><span>二</span>...</div>
      <div class="grid">
        <div class="cell" style="background:rgba(59,130,246,0.2)"></div>
        <div class="cell" style="background:rgba(59,130,246,0.5)"></div>
        ...
      </div>
    </div>
  </div>
  <div class="heatmap-legend"><span>低</span><div class="bar"></div><span>高</span></div>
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
.heatmap { display: flex; gap: 0.5rem; }
.row-labels {
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  padding: 1rem 0;
}
.row-labels span { font-size: 0.5rem; color: #6b7280; }
.col-labels {
  display: flex;
  justify-content: space-around;
  margin-bottom: 0.25rem;
}
.col-labels span { font-size: 0.5rem; color: #6b7280; width: 1.25rem; text-align: center; }
.grid { display: flex; flex-direction: column; gap: 0.25rem; }
.grid .row { display: flex; gap: 0.25rem; }
.cell {
  width: 1.25rem;
  height: 1.25rem;
  border-radius: 0.125rem;
}
.heatmap-legend {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  margin-top: 0.375rem;
  font-size: 0.5rem;
  color: #6b7280;
}
.heatmap-legend .bar {
  width: 4rem;
  height: 0.5rem;
  border-radius: 0.125rem;
  background: linear-gradient(to right, rgba(59,130,246,0.1), rgba(59,130,246,0.95));
}`;

const js = `// Heatmap cell tooltip
document.querySelectorAll('.cell').forEach(cell => {
  cell.addEventListener('mouseenter', () => {
    cell.style.outline = '1px solid #60a5fa';
  });
  cell.addEventListener('mouseleave', () => {
    cell.style.outline = 'none';
  });
});`;

registerTermComponent({
  id: "heatmap",
  component: HeatmapPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
