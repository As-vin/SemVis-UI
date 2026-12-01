import { registerTermComponent } from "../../registry-core";

function ResultPreview({ interactive = false }: { interactive?: boolean }) {
  return (
    <div className="flex w-full flex-col items-center py-3 text-center">
      <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-green-500/10">
        <svg className="h-5 w-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <div className="mb-0.5 text-[11px] font-medium text-text-primary">操作成功</div>
      <div className="mb-2 text-[9px] text-text-tertiary">您的订单已提交，我们将尽快处理</div>
      <div className="flex gap-2">
        <button
          className={`rounded bg-brand-500 px-2.5 py-0.5 text-[10px] text-white transition-opacity ${interactive ? "cursor-pointer hover:opacity-90" : "cursor-default"}`}
        >
          查看详情
        </button>
        <button
          className={`rounded px-2.5 py-0.5 text-[10px] text-text-tertiary ring-1 ring-bg-overlay transition-colors ${interactive ? "cursor-pointer hover:text-text-primary" : "cursor-default"}`}
        >
          返回首页
        </button>
      </div>
    </div>
  );
}

const html = `<div class="result-state">
  <div class="result-icon success">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M5 13l4 4L19 7"/>
    </svg>
  </div>
  <div class="result-title">操作成功</div>
  <div class="result-desc">您的订单已提交，我们将尽快处理</div>
  <div class="result-actions">
    <button class="btn-primary">查看详情</button>
    <button class="btn-default">返回首页</button>
  </div>
</div>`;

const css = `.result-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0.75rem 0;
  text-align: center;
}
.result-icon {
  width: 2.5rem;
  height: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  margin-bottom: 0.5rem;
}
.result-icon.success {
  background: rgba(34, 197, 94, 0.1);
  color: #4ade80;
}
.result-icon svg {
  width: 1.25rem;
  height: 1.25rem;
}
.result-title {
  font-size: 0.6875rem;
  font-weight: 500;
  color: #e5e7eb;
  margin-bottom: 0.125rem;
}
.result-desc {
  font-size: 0.5625rem;
  color: #4b5563;
  margin-bottom: 0.5rem;
}
.result-actions {
  display: flex;
  gap: 0.5rem;
}
.btn-primary {
  padding: 0.125rem 0.625rem;
  font-size: 0.625rem;
  color: white;
  background: #3b82f6;
  border: none;
  border-radius: 0.25rem;
  cursor: pointer;
}
.btn-default {
  padding: 0.125rem 0.625rem;
  font-size: 0.625rem;
  color: #6b7280;
  background: transparent;
  border: 1px solid #374151;
  border-radius: 0.25rem;
  cursor: pointer;
}`;

const js = `document.querySelector('.btn-primary').addEventListener('click', () => {
  location.href = '/detail';
});
document.querySelector('.btn-default').addEventListener('click', () => {
  location.href = '/';
});`;

registerTermComponent({
  id: "result",
  component: ResultPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
