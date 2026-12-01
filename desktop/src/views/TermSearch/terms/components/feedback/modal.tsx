import { useState } from "react";
import { registerTermComponent } from "../../registry-core";

function ModalPreview({ interactive = false }: { interactive?: boolean }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative w-full">
      <button
        onClick={() => interactive && setVisible(true)}
        className={`rounded bg-brand-500 px-3 py-1 text-[10px] text-white transition-opacity ${interactive ? "cursor-pointer hover:opacity-90" : "cursor-default"}`}
      >
        打开弹窗
      </button>
      {visible && (
        <div className="absolute inset-0 z-10 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/60" onClick={() => interactive && setVisible(false)} />
          <div className="relative z-10 w-52 rounded-lg bg-bg-card p-3 ring-1 ring-bg-overlay">
            <div className="mb-2 text-xs font-semibold text-text-primary">确认删除</div>
            <div className="mb-3 text-[10px] text-text-secondary">此操作不可恢复，是否继续？</div>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => interactive && setVisible(false)}
                className="rounded px-2 py-0.5 text-[10px] text-text-tertiary ring-1 ring-bg-overlay transition-colors hover:text-text-primary"
              >
                取消
              </button>
              <button
                onClick={() => interactive && setVisible(false)}
                className="rounded bg-red-500 px-2 py-0.5 text-[10px] text-white transition-opacity hover:opacity-90"
              >
                确认
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const html = `<div class="modal-overlay">
  <div class="modal">
    <div class="modal-header">确认删除</div>
    <div class="modal-body">此操作不可恢复，是否继续？</div>
    <div class="modal-footer">
      <button class="btn-cancel">取消</button>
      <button class="btn-confirm">确认</button>
    </div>
  </div>
</div>`;

const css = `.modal-overlay {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0,0,0,0.6);
  z-index: 50;
}
.modal {
  width: 20rem;
  padding: 0.75rem;
  background: #1f2937;
  border-radius: 0.5rem;
  border: 1px solid #374151;
}
.modal-header {
  font-size: 0.75rem;
  font-weight: 600;
  color: #e5e7eb;
  margin-bottom: 0.5rem;
}
.modal-body {
  font-size: 0.625rem;
  color: #9ca3af;
  margin-bottom: 0.75rem;
}
.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
}
.btn-cancel {
  padding: 0.125rem 0.5rem;
  font-size: 0.625rem;
  color: #6b7280;
  border: 1px solid #374151;
  border-radius: 0.25rem;
  background: transparent;
  cursor: pointer;
}
.btn-confirm {
  padding: 0.125rem 0.5rem;
  font-size: 0.625rem;
  color: white;
  background: #ef4444;
  border: none;
  border-radius: 0.25rem;
  cursor: pointer;
}`;

const js = `document.querySelector('.btn-cancel').addEventListener('click', () => {
  document.querySelector('.modal-overlay').style.display = 'none';
});
document.querySelector('.btn-confirm').addEventListener('click', () => {
  document.querySelector('.modal-overlay').style.display = 'none';
});`;

registerTermComponent({
  id: "modal",
  component: ModalPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
