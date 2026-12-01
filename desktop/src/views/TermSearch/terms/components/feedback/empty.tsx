import { registerTermComponent } from "../../registry-core";

function EmptyPreview({ interactive = false }: { interactive?: boolean }) {
  return (
    <div className="flex w-full flex-col items-center justify-center py-4 text-center">
      <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-bg-overlay">
        <svg className="h-5 w-5 text-text-tertiary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
        </svg>
      </div>
      <div className="mb-0.5 text-[11px] text-text-secondary">暂无数据</div>
      <div className="mb-2 text-[9px] text-text-tertiary">当前列表为空，请添加数据</div>
      <button
        className={`rounded bg-brand-500 px-2.5 py-0.5 text-[10px] text-white transition-opacity ${interactive ? "cursor-pointer hover:opacity-90" : "cursor-default"}`}
      >
        立即添加
      </button>
    </div>
  );
}

const html = `<div class="empty-state">
  <div class="empty-icon">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <path d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"/>
    </svg>
  </div>
  <div class="empty-title">暂无数据</div>
  <div class="empty-desc">当前列表为空，请添加数据</div>
  <button class="empty-btn">立即添加</button>
</div>`;

const css = `.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 1rem 0;
  text-align: center;
}
.empty-icon {
  width: 2.5rem;
  height: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #374151;
  margin-bottom: 0.5rem;
}
.empty-icon svg {
  width: 1.25rem;
  height: 1.25rem;
  color: #6b7280;
}
.empty-title {
  font-size: 0.6875rem;
  color: #9ca3af;
  margin-bottom: 0.125rem;
}
.empty-desc {
  font-size: 0.5625rem;
  color: #4b5563;
  margin-bottom: 0.5rem;
}
.empty-btn {
  padding: 0.125rem 0.625rem;
  font-size: 0.625rem;
  color: white;
  background: #3b82f6;
  border: none;
  border-radius: 0.25rem;
  cursor: pointer;
}`;

const js = `document.querySelector('.empty-btn').addEventListener('click', () => {
  // Trigger add data flow
  console.log('Add data clicked');
});`;

registerTermComponent({
  id: "empty",
  component: EmptyPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
