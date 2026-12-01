import { registerTermComponent } from "../../registry-core";

function AnimationPreview(_props: { interactive?: boolean }) {
  return (
    <div className="grid w-full grid-cols-3 gap-2 py-1">
      <div className="flex flex-col items-center gap-1">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-bg-overlay border-t-brand-500" />
        <span className="text-[8px] text-text-tertiary">旋转</span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <div className="h-6 w-6 animate-pulse rounded bg-brand-500" />
        <span className="text-[8px] text-text-tertiary">脉冲</span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <div className="flex h-6 items-end gap-0.5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="w-1.5 animate-bounce rounded-sm bg-brand-500" style={{ animationDelay: `${i * 0.15}s`, height: `${12 + i * 4}px` }} />
          ))}
        </div>
        <span className="text-[8px] text-text-tertiary">弹跳</span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <div className="h-6 w-6 rounded bg-brand-500 transition-transform hover:scale-110" />
        <span className="text-[8px] text-text-tertiary">缩放</span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <div className="h-6 w-6 rounded bg-brand-500 transition-opacity hover:opacity-50" />
        <span className="text-[8px] text-text-tertiary">淡入淡出</span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <div className="h-6 w-6 rounded bg-brand-500 shadow-[0_0_10px_#3b82f6]" />
        <span className="text-[8px] text-text-tertiary">发光</span>
      </div>
    </div>
  );
}

const html = `<div class="animation-grid">
  <div class="anim-item"><div class="spinner"></div><span>旋转</span></div>
  <div class="anim-item"><div class="pulse"></div><span>脉冲</span></div>
  <div class="anim-item"><div class="bounce-bar"></div><div class="bounce-bar"></div><div class="bounce-bar"></div><span>弹跳</span></div>
  <div class="anim-item"><div class="scale"></div><span>缩放</span></div>
  <div class="anim-item"><div class="fade"></div><span>淡入淡出</span></div>
  <div class="anim-item"><div class="glow"></div><span>发光</span></div>
</div>`;

const css = `.animation-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.5rem;
  padding: 0.25rem 0;
}
.anim-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
}
.anim-item span { font-size: 0.5rem; color: #6b7280; }
.spinner {
  width: 1.5rem;
  height: 1.5rem;
  border: 2px solid #374151;
  border-top-color: #3b82f6;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
.pulse {
  width: 1.5rem;
  height: 1.5rem;
  background: #3b82f6;
  border-radius: 0.25rem;
  animation: pulse 1.5s ease-in-out infinite;
}
.bounce-bar {
  width: 0.375rem;
  background: #3b82f6;
  border-radius: 0.125rem;
  animation: bounce 0.6s ease-in-out infinite;
}
.bounce-bar:nth-child(2) { animation-delay: 0.15s; }
.bounce-bar:nth-child(3) { animation-delay: 0.3s; }
.scale {
  width: 1.5rem;
  height: 1.5rem;
  background: #3b82f6;
  border-radius: 0.25rem;
  transition: transform 0.2s;
}
.scale:hover { transform: scale(1.1); }
.fade {
  width: 1.5rem;
  height: 1.5rem;
  background: #3b82f6;
  border-radius: 0.25rem;
  transition: opacity 0.2s;
}
.fade:hover { opacity: 0.5; }
.glow {
  width: 1.5rem;
  height: 1.5rem;
  background: #3b82f6;
  border-radius: 0.25rem;
  box-shadow: 0 0 10px #3b82f6;
}
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
@keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-4px)} }`;

const js = `// Toggle animation on click
document.querySelectorAll('.anim-item > div:first-child').forEach(el => {
  el.addEventListener('click', () => {
    el.style.animationPlayState = el.style.animationPlayState === 'paused' ? 'running' : 'paused';
  });
});`;

registerTermComponent({
  id: "animation",
  component: AnimationPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
