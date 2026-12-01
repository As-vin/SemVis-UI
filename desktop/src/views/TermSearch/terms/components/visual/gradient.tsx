import { registerTermComponent } from "../../registry-core";

function GradientPreview(_props: { interactive?: boolean }) {
  return (
    <div className="grid w-full grid-cols-2 gap-2 py-1">
      {[
        { label: "线性蓝紫", cls: "bg-gradient-to-r from-blue-500 to-purple-500" },
        { label: "线性青绿", cls: "bg-gradient-to-r from-cyan-400 to-green-400" },
        { label: "线性橙红", cls: "bg-gradient-to-r from-orange-400 to-red-500" },
        { label: "径向", cls: "bg-[radial-gradient(circle_at_center,_#3b82f6,_#1f2937)]" },
        { label: "角度", cls: "bg-[conic-gradient(from_180deg,_#3b82f6,_#22c55e,_#eab308)]" },
        { label: "条纹", cls: "bg-[repeating-linear-gradient(45deg,_#374151_0,_#374151_4px,_#1f2937_4px,_#1f2937_8px)]" },
      ].map((g, i) => (
        <div key={i} className={`flex h-10 items-center justify-center rounded text-[9px] text-white ${g.cls}`}>
          {g.label}
        </div>
      ))}
    </div>
  );
}

const html = `<div class="gradient-grid">
  <div class="gradient-box linear-blue">线性蓝紫</div>
  <div class="gradient-box linear-cyan">线性青绿</div>
  <div class="gradient-box linear-orange">线性橙红</div>
  <div class="gradient-box radial">径向</div>
  <div class="gradient-box conic">角度</div>
  <div class="gradient-box striped">条纹</div>
</div>`;

const css = `.gradient-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.5rem;
  padding: 0.25rem 0;
}
.gradient-box {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 2.5rem;
  border-radius: 0.25rem;
  font-size: 0.5625rem;
  color: white;
}
.linear-blue { background: linear-gradient(to right, #3b82f6, #a855f7); }
.linear-cyan { background: linear-gradient(to right, #22d3ee, #4ade80); }
.linear-orange { background: linear-gradient(to right, #fb923c, #ef4444); }
.radial { background: radial-gradient(circle at center, #3b82f6, #1f2937); }
.conic { background: conic-gradient(from 180deg, #3b82f6, #22c55e, #eab308); }
.striped { background: repeating-linear-gradient(45deg, #374151 0, #374151 4px, #1f2937 4px, #1f2937 8px); }`;

const js = `// Animate gradient position
const box = document.querySelector('.linear-blue');
let pos = 0;
setInterval(() => {
  pos = (pos + 1) % 100;
  box.style.backgroundPosition = pos + '% 50%';
}, 50);`;

registerTermComponent({
  id: "gradient",
  component: GradientPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
