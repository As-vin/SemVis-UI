import { useState } from "react";
import { registerTermComponent } from "../../registry-core";

function ToastPreview({ interactive = false }: { interactive?: boolean }) {
  const [toasts, setToasts] = useState<{ id: number; type: string; msg: string }[]>([
    { id: 1, type: "success", msg: "保存成功" },
    { id: 2, type: "error", msg: "网络错误" },
  ]);
  const [nextId, setNextId] = useState(3);

  const addToast = (type: string, msg: string) => {
    const id = nextId;
    setNextId((n) => n + 1);
    setToasts((prev) => [...prev, { id, type, msg }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2500);
  };

  const typeColor: Record<string, string> = {
    success: "bg-green-500/10 text-green-400 ring-green-500/20",
    error: "bg-red-500/10 text-red-400 ring-red-500/20",
    warning: "bg-yellow-500/10 text-yellow-400 ring-yellow-500/20",
    info: "bg-blue-500/10 text-blue-400 ring-blue-500/20",
  };

  return (
    <div className="w-full">
      {interactive && (
        <div className="mb-2 flex gap-1">
          {["success", "error", "warning", "info"].map((t) => (
            <button
              key={t}
              onClick={() => addToast(t, t === "success" ? "保存成功" : t === "error" ? "请求失败" : t === "warning" ? "注意检查" : "新消息")}
              className="cursor-pointer rounded bg-bg-card px-1.5 py-0.5 text-[9px] text-text-tertiary ring-1 ring-bg-overlay hover:text-text-primary"
            >
              {t}
            </button>
          ))}
        </div>
      )}
      <div className="flex flex-col gap-1">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`flex items-center gap-1.5 rounded px-2 py-1 text-[10px] ring-1 ${typeColor[t.type] || typeColor.info}`}
          >
            <div className={`h-2 w-2 rounded-full ${t.type === "success" ? "bg-green-400" : t.type === "error" ? "bg-red-400" : t.type === "warning" ? "bg-yellow-400" : "bg-blue-400"}`} />
            <span>{t.msg}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const html = `<div class="toast-container">
  <div class="toast toast-success">
    <span class="toast-dot"></span>
    <span>保存成功</span>
  </div>
  <div class="toast toast-error">
    <span class="toast-dot"></span>
    <span>网络错误</span>
  </div>
</div>`;

const css = `.toast-container {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}
.toast {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  font-size: 0.625rem;
  border: 1px solid;
}
.toast-success {
  background: rgba(34, 197, 94, 0.1);
  color: #4ade80;
  border-color: rgba(34, 197, 94, 0.2);
}
.toast-error {
  background: rgba(239, 68, 68, 0.1);
  color: #f87171;
  border-color: rgba(239, 68, 68, 0.2);
}
.toast-dot {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  flex-shrink: 0;
}
.toast-success .toast-dot { background: #4ade80; }
.toast-error .toast-dot { background: #f87171; }`;

const js = `function showToast(type, message) {
  const container = document.querySelector('.toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast toast-' + type;
  toast.innerHTML = '<span class="toast-dot"></span><span>' + message + '</span>';
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}`;

registerTermComponent({
  id: "toast",
  component: ToastPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
