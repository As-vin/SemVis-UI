import { useState } from "react";
import { registerTermComponent } from "../../registry-core";

function AlertPreview({ interactive = false }: { interactive?: boolean }) {
  const [closed, setClosed] = useState<Set<string>>(new Set());

  const alerts = [
    { id: "a1", type: "info", title: "提示", desc: "新版本已发布，请及时更新。" },
    { id: "a2", type: "success", title: "成功", desc: "数据导出完成，共 128 条记录。" },
    { id: "a3", type: "warning", title: "警告", desc: "存储空间不足，请清理旧文件。" },
    { id: "a4", type: "error", title: "错误", desc: "无法连接到服务器，请检查网络。" },
  ];

  const typeStyles: Record<string, string> = {
    info: "bg-blue-500/10 text-blue-400 ring-blue-500/20",
    success: "bg-green-500/10 text-green-400 ring-green-500/20",
    warning: "bg-yellow-500/10 text-yellow-400 ring-yellow-500/20",
    error: "bg-red-500/10 text-red-400 ring-red-500/20",
  };

  return (
    <div className="flex w-full flex-col gap-1.5">
      {alerts.filter((a) => !closed.has(a.id)).map((a) => (
        <div key={a.id} className={`relative rounded px-2.5 py-1.5 text-[10px] ring-1 ${typeStyles[a.type]}`}>
          <div className="flex items-center gap-1.5">
            <div className={`h-2 w-2 rounded-full ${a.type === "info" ? "bg-blue-400" : a.type === "success" ? "bg-green-400" : a.type === "warning" ? "bg-yellow-400" : "bg-red-400"}`} />
            <span className="font-medium">{a.title}</span>
            {interactive && (
              <button
                onClick={() => setClosed((prev) => new Set(prev).add(a.id))}
                className="absolute right-1.5 top-1 text-text-tertiary hover:text-text-primary"
              >
                ✕
              </button>
            )}
          </div>
          <div className="mt-0.5 pl-3.5 text-[9px] opacity-80">{a.desc}</div>
        </div>
      ))}
    </div>
  );
}

const html = `<div class="alert alert-info">
  <div class="alert-row">
    <span class="alert-dot"></span>
    <strong>提示</strong>
    <button class="alert-close">✕</button>
  </div>
  <div class="alert-desc">新版本已发布，请及时更新。</div>
</div>
<div class="alert alert-success">
  <div class="alert-row">
    <span class="alert-dot"></span>
    <strong>成功</strong>
  </div>
  <div class="alert-desc">数据导出完成，共 128 条记录。</div>
</div>`;

const css = `.alert {
  position: relative;
  padding: 0.375rem 0.625rem;
  border-radius: 0.25rem;
  font-size: 0.625rem;
  border: 1px solid;
  margin-bottom: 0.375rem;
}
.alert-info {
  background: rgba(59, 130, 246, 0.1);
  color: #60a5fa;
  border-color: rgba(59, 130, 246, 0.2);
}
.alert-success {
  background: rgba(34, 197, 94, 0.1);
  color: #4ade80;
  border-color: rgba(34, 197, 94, 0.2);
}
.alert-row {
  display: flex;
  align-items: center;
  gap: 0.375rem;
}
.alert-dot {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  flex-shrink: 0;
}
.alert-info .alert-dot { background: #60a5fa; }
.alert-success .alert-dot { background: #4ade80; }
.alert-close {
  position: absolute;
  right: 0.375rem;
  top: 0.25rem;
  background: none;
  border: none;
  color: inherit;
  cursor: pointer;
  font-size: 0.625rem;
}
.alert-desc {
  margin-top: 0.125rem;
  padding-left: 0.875rem;
  font-size: 0.5625rem;
  opacity: 0.8;
}`;

const js = `document.querySelectorAll('.alert-close').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.closest('.alert').style.display = 'none';
  });
});`;

registerTermComponent({
  id: "alert",
  component: AlertPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
