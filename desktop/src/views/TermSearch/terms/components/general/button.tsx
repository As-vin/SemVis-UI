import { useState } from "react";
import { registerTermComponent } from "../../registry-core";

function ButtonPreview({ interactive = false }: { interactive?: boolean }) {
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleClick = () => {
    if (!interactive) return;
    setLoading(true);
    setTimeout(() => {
      setCount((c) => c + 1);
      setLoading(false);
    }, 600);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {/* Primary */}
        <button
          onClick={handleClick}
          disabled={loading}
          className={`rounded-lg px-4 py-1.5 text-sm font-medium text-white transition-all ${
            interactive
              ? "cursor-pointer bg-brand-500 hover:bg-brand-400 active:scale-95"
              : "cursor-default bg-brand-500/80"
          } ${loading ? "opacity-70" : ""}`}
        >
          {loading ? "提交中..." : `主按钮${count > 0 ? ` (${count})` : ""}`}
        </button>

        {/* Secondary */}
        <button
          onClick={interactive ? () => {} : undefined}
          className={`rounded-lg px-4 py-1.5 text-sm font-medium text-brand-400 ring-1 ring-brand-500/40 transition-all ${
            interactive
              ? "cursor-pointer hover:bg-brand-500/10 active:scale-95"
              : "cursor-default opacity-80"
          }`}
        >
          次要按钮
        </button>

        {/* Danger */}
        <button
          onClick={interactive ? () => {} : undefined}
          className={`rounded-lg px-4 py-1.5 text-sm font-medium text-white transition-all ${
            interactive
              ? "cursor-pointer bg-danger-500 hover:bg-danger-400 active:scale-95"
              : "cursor-default bg-danger-500/80"
          }`}
        >
          危险操作
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        {/* Ghost */}
        <button
          onClick={interactive ? () => {} : undefined}
          className={`rounded-lg px-3 py-1 text-xs text-text-secondary transition-all ${
            interactive ? "cursor-pointer hover:bg-bg-hover hover:text-text-primary" : "cursor-default opacity-70"
          }`}
        >
          幽灵按钮
        </button>

        {/* Icon button */}
        <button
          onClick={interactive ? () => {} : undefined}
          className={`flex h-7 w-7 items-center justify-center rounded-lg text-brand-400 ring-1 ring-brand-500/30 transition-all ${
            interactive ? "cursor-pointer hover:bg-brand-500/10 active:scale-95" : "cursor-default opacity-70"
          }`}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>

        {/* Disabled */}
        <button
          disabled
          className="cursor-not-allowed rounded-lg bg-bg-overlay px-4 py-1.5 text-sm text-text-tertiary"
        >
          禁用状态
        </button>
      </div>
    </div>
  );
}

const html = `<!-- 主按钮 -->
<button class="btn btn-primary">主按钮</button>

<!-- 次要按钮 -->
<button class="btn btn-secondary">次要按钮</button>

<!-- 危险按钮 -->
<button class="btn btn-danger">危险操作</button>

<!-- 幽灵按钮 -->
<button class="btn btn-ghost">幽灵按钮</button>

<!-- 图标按钮 -->
<button class="btn btn-icon">
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
    <path d="M5 12h14M12 5l7 7-7 7"/>
  </svg>
</button>`;

const css = `.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  font-weight: 500;
  transition: all 0.2s ease;
  border: none;
  cursor: pointer;
}
.btn:active { transform: scale(0.95); }

.btn-primary {
  background: #3b82f6;
  color: white;
  padding: 0.375rem 1rem;
}
.btn-primary:hover { background: #60a5fa; }

.btn-secondary {
  background: transparent;
  color: #60a5fa;
  border: 1px solid rgba(59, 130, 246, 0.4);
  padding: 0.375rem 1rem;
}
.btn-secondary:hover { background: rgba(59, 130, 246, 0.1); }

.btn-danger {
  background: #ef4444;
  color: white;
  padding: 0.375rem 1rem;
}
.btn-danger:hover { background: #f87171; }

.btn-ghost {
  background: transparent;
  color: #9ca3af;
  padding: 0.25rem 0.75rem;
  font-size: 0.75rem;
}
.btn-ghost:hover { background: rgba(255,255,255,0.05); color: #e5e7eb; }

.btn-icon {
  width: 1.75rem;
  height: 1.75rem;
  padding: 0;
  color: #60a5fa;
  border: 1px solid rgba(59, 130, 246, 0.3);
  background: transparent;
}
.btn-icon:hover { background: rgba(59, 130, 246, 0.1); }

.btn:disabled {
  background: #374151;
  color: #6b7280;
  cursor: not-allowed;
  transform: none;
}`;

const js = `// 按钮交互逻辑
const buttons = document.querySelectorAll('.btn');

buttons.forEach(btn => {
  btn.addEventListener('click', function(e) {
    if (this.disabled) return;
    
    // 点击反馈动画
    this.style.transform = 'scale(0.95)';
    setTimeout(() => {
      this.style.transform = '';
    }, 150);
    
    // 加载状态示例
    if (this.classList.contains('btn-primary')) {
      const originalText = this.textContent;
      this.textContent = '提交中...';
      this.disabled = true;
      
      setTimeout(() => {
        this.textContent = originalText;
        this.disabled = false;
      }, 1500);
    }
  });
});`;

registerTermComponent({
  id: "button",
  component: ButtonPreview,
  code: {
    full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`,
    html,
    css,
    js,
  },
});
