import { useState } from "react";
import { registerTermComponent } from "../../registry-core";

function MessagePreview({ interactive = false }: { interactive?: boolean }) {
  const [msgs, setMsgs] = useState<{ id: number; type: string; text: string }[]>([]);
  const [idCounter, setIdCounter] = useState(1);

  const push = (type: string, text: string) => {
    const id = idCounter;
    setIdCounter((c) => c + 1);
    setMsgs((prev) => [...prev, { id, type, text }]);
    setTimeout(() => setMsgs((prev) => prev.filter((m) => m.id !== id)), 2200);
  };

  const typeMap: Record<string, { bg: string; text: string }> = {
    success: { bg: "bg-green-500", text: "保存成功" },
    error: { bg: "bg-red-500", text: "操作失败" },
    loading: { bg: "bg-brand-500", text: "加载中..." },
  };

  return (
    <div className="w-full">
      {interactive && (
        <div className="mb-2 flex gap-1">
          {Object.entries(typeMap).map(([key, { text }]) => (
            <button
              key={key}
              onClick={() => push(key, text)}
              className="cursor-pointer rounded bg-bg-card px-2 py-0.5 text-[9px] text-text-tertiary ring-1 ring-bg-overlay hover:text-text-primary"
            >
              {key}
            </button>
          ))}
        </div>
      )}
      <div className="flex flex-col items-center gap-1.5">
        {msgs.map((m) => (
          <div
            key={m.id}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] text-white shadow ${typeMap[m.type]?.bg || "bg-brand-500"}`}
          >
            {m.type === "loading" && (
              <div className="h-2.5 w-2.5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            )}
            <span>{m.text}</span>
          </div>
        ))}
        {!interactive && (
          <>
            <div className="flex items-center gap-1.5 rounded-full bg-green-500 px-3 py-1 text-[10px] text-white shadow">
              <span>保存成功</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-full bg-brand-500 px-3 py-1 text-[10px] text-white shadow">
              <div className="h-2.5 w-2.5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              <span>加载中...</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const html = `<div class="message-container">
  <div class="message message-success">保存成功</div>
  <div class="message message-loading">
    <span class="message-spinner"></span>
    加载中...
  </div>
</div>`;

const css = `.message-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.375rem;
}
.message {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.625rem;
  color: white;
  box-shadow: 0 2px 6px rgba(0,0,0,0.2);
}
.message-success { background: #22c55e; }
.message-loading { background: #3b82f6; }
.message-spinner {
  width: 0.625rem;
  height: 0.625rem;
  border: 2px solid rgba(255,255,255,0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }`;

const js = `function showMessage(type, text) {
  const container = document.querySelector('.message-container');
  const msg = document.createElement('div');
  msg.className = 'message message-' + type;
  if (type === 'loading') {
    msg.innerHTML = '<span class="message-spinner"></span>' + text;
  } else {
    msg.textContent = text;
  }
  container.appendChild(msg);
  setTimeout(() => msg.remove(), 2500);
}`;

registerTermComponent({
  id: "message",
  component: MessagePreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
