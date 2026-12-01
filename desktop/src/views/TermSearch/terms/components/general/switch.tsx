import { useState } from "react";
import { registerTermComponent } from "../../registry-core";

function SwitchPreview({ interactive = false }: { interactive?: boolean }) {
  const [on1, setOn1] = useState(false);
  const [on2, setOn2] = useState(true);

  return (
    <div className="flex flex-col gap-3">
      {/* Basic switch */}
      <div className="flex items-center justify-between gap-4">
        <span className="text-xs text-text-secondary">开启通知</span>
        <button
          onClick={() => interactive && setOn1(!on1)}
          className={`relative h-5 w-9 rounded-full transition-colors ${
            on1 ? "bg-brand-500" : "bg-bg-overlay"
          } ${interactive ? "cursor-pointer" : "cursor-default"}`}
        >
          <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${
            on1 ? "translate-x-4.5 left-0" : "left-0.5"
          }`} style={{ transform: on1 ? "translateX(16px)" : "translateX(0)" }} />
        </button>
      </div>

      {/* With text */}
      <div className="flex items-center justify-between gap-4">
        <span className="text-xs text-text-secondary">深色模式</span>
        <button
          onClick={() => interactive && setOn2(!on2)}
          className={`relative flex h-6 w-11 items-center rounded-full px-1 transition-colors ${
            on2 ? "bg-brand-500" : "bg-bg-overlay"
          } ${interactive ? "cursor-pointer" : "cursor-default"}`}
        >
          <span className="text-[9px] font-medium text-white/80 absolute left-1.5">ON</span>
          <span className="text-[9px] font-medium text-text-tertiary absolute right-1.5">OFF</span>
          <span className={`relative h-4.5 w-4.5 rounded-full bg-white shadow-sm transition-transform z-10`}
            style={{ transform: on2 ? "translateX(20px)" : "translateX(0)", width: "18px", height: "18px" }} />
        </button>
      </div>

      {/* Loading state */}
      <div className="flex items-center justify-between gap-4">
        <span className="text-xs text-text-secondary">同步中</span>
        <div className="relative h-5 w-9 rounded-full bg-bg-overlay">
          <span className="absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white/60 shadow-sm" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-2 w-2 animate-spin rounded-full border border-white/30 border-t-white" />
          </div>
        </div>
      </div>

      {/* Disabled */}
      <div className="flex items-center justify-between gap-4 opacity-50">
        <span className="text-xs text-text-secondary">禁止修改</span>
        <div className="relative h-5 w-9 rounded-full bg-bg-overlay">
          <span className="absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white/40 shadow-sm" />
        </div>
      </div>
    </div>
  );
}

const html = `<!-- 基础开关 -->
<div class="switch-row">
  <span class="switch-label">开启通知</span>
  <button class="switch" data-on="false">
    <span class="switch-thumb"></span>
  </button>
</div>

<!-- 带文字开关 -->
<div class="switch-row">
  <span class="switch-label">深色模式</span>
  <button class="switch switch-text" data-on="true">
    <span class="switch-on">ON</span>
    <span class="switch-off">OFF</span>
    <span class="switch-thumb"></span>
  </button>
</div>

<!-- 加载状态 -->
<div class="switch-row">
  <span class="switch-label">同步中</span>
  <div class="switch switch-loading">
    <span class="switch-thumb"></span>
    <span class="switch-spinner"></span>
  </div>
</div>`;

const css = `.switch-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}
.switch-label { font-size: 0.75rem; color: #9ca3af; }

.switch {
  position: relative;
  width: 2.25rem;
  height: 1.25rem;
  border-radius: 9999px;
  background: #374151;
  border: none;
  cursor: pointer;
  transition: background 0.3s;
  padding: 0;
}
.switch[data-on="true"] { background: #3b82f6; }

.switch-thumb {
  position: absolute;
  top: 0.125rem;
  left: 0.125rem;
  width: 1rem;
  height: 1rem;
  border-radius: 50%;
  background: white;
  box-shadow: 0 1px 3px rgba(0,0,0,0.2);
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
.switch[data-on="true"] .switch-thumb { transform: translateX(16px); }

/* 带文字 */
.switch-text {
  width: 2.75rem;
  height: 1.5rem;
}
.switch-on, .switch-off {
  position: absolute;
  font-size: 0.5625rem;
  font-weight: 500;
  top: 50%;
  transform: translateY(-50%);
}
.switch-on { left: 0.375rem; color: rgba(255,255,255,0.8); }
.switch-off { right: 0.375rem; color: #6b7280; }

/* 加载状态 */
.switch-loading { cursor: default; }
.switch-spinner {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
.switch-spinner::after {
  content: '';
  width: 0.5rem;
  height: 0.5rem;
  border: 1px solid rgba(255,255,255,0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }`;

const js = `document.querySelectorAll('.switch').forEach(sw => {
  sw.addEventListener('click', () => {
    if (sw.classList.contains('switch-loading')) return;
    const isOn = sw.dataset.on === 'true';
    sw.dataset.on = String(!isOn);
  });
});`;

registerTermComponent({
  id: "switch",
  component: SwitchPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});