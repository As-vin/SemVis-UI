import { registerTermComponent } from "../../registry-core";

function LoadingPreview(_props: { interactive?: boolean }) {
  return (
    <div className="flex w-full items-center justify-center gap-6 py-2">
      {/* Spinner */}
      <div className="flex flex-col items-center gap-1.5">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-bg-overlay border-t-brand-500" />
        <span className="text-[9px] text-text-tertiary">加载中</span>
      </div>
      {/* Dots */}
      <div className="flex flex-col items-center gap-1.5">
        <div className="flex gap-0.5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand-500"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
        <span className="text-[9px] text-text-tertiary">请稍候</span>
      </div>
      {/* Circular progress */}
      <div className="flex flex-col items-center gap-1.5">
        <div className="relative h-6 w-6">
          <svg className="h-6 w-6 -rotate-90" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" fill="none" stroke="#374151" strokeWidth="3" />
            <circle cx="12" cy="12" r="10" fill="none" stroke="#3b82f6" strokeWidth="3" strokeDasharray="50 63" strokeLinecap="round" />
          </svg>
        </div>
        <span className="text-[9px] text-text-tertiary">60%</span>
      </div>
    </div>
  );
}

const html = `<div class="loading-group">
  <div class="loading-item">
    <div class="spinner"></div>
    <span>加载中</span>
  </div>
  <div class="loading-item">
    <div class="dots">
      <div class="dot"></div>
      <div class="dot"></div>
      <div class="dot"></div>
    </div>
    <span>请稍候</span>
  </div>
  <div class="loading-item">
    <div class="circular">
      <svg viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" class="track"/>
        <circle cx="12" cy="12" r="10" class="progress"/>
      </svg>
    </div>
    <span>60%</span>
  </div>
</div>`;

const css = `.loading-group {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
  padding: 0.5rem 0;
}
.loading-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.375rem;
}
.loading-item span {
  font-size: 0.5625rem;
  color: #6b7280;
}
.spinner {
  width: 1.5rem;
  height: 1.5rem;
  border: 2px solid #374151;
  border-top-color: #3b82f6;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
.dots {
  display: flex;
  gap: 0.125rem;
}
.dot {
  width: 0.375rem;
  height: 0.375rem;
  border-radius: 50%;
  background: #3b82f6;
  animation: bounce 0.6s ease-in-out infinite;
}
.dot:nth-child(2) { animation-delay: 0.15s; }
.dot:nth-child(3) { animation-delay: 0.3s; }
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-4px); }
}
.circular {
  width: 1.5rem;
  height: 1.5rem;
}
.circular svg {
  transform: rotate(-90deg);
}
.track {
  fill: none;
  stroke: #374151;
  stroke-width: 3;
}
.progress {
  fill: none;
  stroke: #3b82f6;
  stroke-width: 3;
  stroke-dasharray: 50 63;
  stroke-linecap: round;
}`;

const js = `// Loading states are typically controlled by framework state or CSS animations
// Example: toggle visibility
function showLoading() {
  document.querySelector('.loading-group').style.display = 'flex';
}
function hideLoading() {
  document.querySelector('.loading-group').style.display = 'none';
}`;

registerTermComponent({
  id: "loading",
  component: LoadingPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
