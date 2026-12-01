import { useState } from "react";
import { registerTermComponent } from "../../registry-core";

function SliderPreview({ interactive = false }: { interactive?: boolean }) {
  const [val1, setVal1] = useState(35);
  const [val2] = useState([20, 70]);

  return (
    <div className="flex flex-col gap-4 w-full max-w-[220px]">
      {/* Single slider */}
      <div>
        <div className="flex justify-between mb-1">
          <span className="text-[10px] text-text-tertiary">音量</span>
          <span className="text-[10px] text-brand-400 font-medium">{val1}%</span>
        </div>
        <div className="relative h-4 flex items-center">
          <div className="absolute w-full h-1 rounded-full bg-bg-overlay" />
          <div className="absolute h-1 rounded-full bg-brand-500" style={{ width: `${val1}%` }} />
          <input
            type="range"
            min={0}
            max={100}
            value={val1}
            onChange={(e) => interactive && setVal1(Number(e.target.value))}
            readOnly={!interactive}
            className={`absolute w-full h-4 opacity-0 ${interactive ? "cursor-pointer" : "cursor-default"}`}
          />
          <div
            className="absolute h-3 w-3 rounded-full bg-white shadow-md ring-2 ring-brand-500 pointer-events-none"
            style={{ left: `calc(${val1}% - 6px)` }}
          />
        </div>
      </div>

      {/* Range slider */}
      <div>
        <div className="flex justify-between mb-1">
          <span className="text-[10px] text-text-tertiary">价格区间</span>
          <span className="text-[10px] text-brand-400 font-medium">¥{val2[0]} - ¥{val2[1]}</span>
        </div>
        <div className="relative h-4 flex items-center">
          <div className="absolute w-full h-1 rounded-full bg-bg-overlay" />
          <div className="absolute h-1 rounded-full bg-brand-500" style={{ left: `${val2[0]}%`, width: `${val2[1] - val2[0]}%` }} />
          {/* Visual thumbs */}
          <div className="absolute h-3 w-3 rounded-full bg-white shadow-md ring-2 ring-brand-500 pointer-events-none" style={{ left: `calc(${val2[0]}% - 6px)` }} />
          <div className="absolute h-3 w-3 rounded-full bg-white shadow-md ring-2 ring-brand-500 pointer-events-none" style={{ left: `calc(${val2[1]}% - 6px)` }} />
        </div>
        {/* Ticks */}
        <div className="flex justify-between mt-1 px-0.5">
          {["0", "25", "50", "75", "100"].map((t) => (
            <span key={t} className="text-[9px] text-text-tertiary">{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

const html = `<!-- 单滑块 -->
<div class="slider-row">
  <div class="slider-header">
    <span>音量</span>
    <span class="slider-value">35%</span>
  </div>
  <div class="slider-track">
    <div class="slider-fill" style="width:35%"></div>
    <div class="slider-thumb" style="left:calc(35% - 6px)"></div>
    <input type="range" class="slider-input" min="0" max="100" value="35" />
  </div>
</div>

<!-- 双滑块区间 -->
<div class="slider-row">
  <div class="slider-header">
    <span>价格区间</span>
    <span class="slider-value">¥20 - ¥70</span>
  </div>
  <div class="slider-track">
    <div class="slider-fill" style="left:20%;width:50%"></div>
    <div class="slider-thumb" style="left:calc(20% - 6px)"></div>
    <div class="slider-thumb" style="left:calc(70% - 6px)"></div>
  </div>
  <div class="slider-ticks">
    <span>0</span><span>25</span><span>50</span><span>75</span><span>100</span>
  </div>
</div>`;

const css = `.slider-row { margin-bottom: 0.75rem; }

.slider-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.25rem;
  font-size: 0.625rem;
  color: #6b7280;
}
.slider-value { color: #60a5fa; font-weight: 500; }

.slider-track {
  position: relative;
  height: 1rem;
  display: flex;
  align-items: center;
}
.slider-track::before {
  content: '';
  position: absolute;
  width: 100%;
  height: 0.25rem;
  background: #374151;
  border-radius: 9999px;
}

.slider-fill {
  position: absolute;
  height: 0.25rem;
  background: #3b82f6;
  border-radius: 9999px;
}

.slider-thumb {
  position: absolute;
  width: 0.75rem;
  height: 0.75rem;
  background: white;
  border-radius: 50%;
  box-shadow: 0 1px 4px rgba(0,0,0,0.3);
  border: 2px solid #3b82f6;
  pointer-events: none;
}

.slider-input {
  position: absolute;
  width: 100%;
  height: 1rem;
  opacity: 0;
  cursor: pointer;
}

.slider-ticks {
  display: flex;
  justify-content: space-between;
  margin-top: 0.25rem;
  padding: 0 0.125rem;
  font-size: 0.5625rem;
  color: #4b5563;
}`;

const js = `document.querySelectorAll('.slider-input').forEach(input => {
  const track = input.closest('.slider-track');
  const fill = track.querySelector('.slider-fill');
  const thumb = track.querySelector('.slider-thumb');
  const valueEl = track.closest('.slider-row').querySelector('.slider-value');

  input.addEventListener('input', () => {
    const val = input.value;
    fill.style.width = val + '%';
    thumb.style.left = \`calc(\${val}% - 6px)\`;
    if (valueEl) valueEl.textContent = val + '%';
  });
});`;

registerTermComponent({
  id: "slider",
  component: SliderPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
