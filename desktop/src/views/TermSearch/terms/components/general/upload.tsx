import { useState } from "react";
import { registerTermComponent } from "../../registry-core";

function UploadPreview({ interactive = false }: { interactive?: boolean }) {
  const [files, setFiles] = useState<{ name: string; progress: number }[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);

  const startUpload = () => {
    if (!interactive || uploading) return;
    setUploading(true);
    const newFile = { name: `image_${Date.now() % 1000}.png`, progress: 0 };
    setFiles((prev) => [...prev, newFile]);

    let p = 0;
    const timer = setInterval(() => {
      p += Math.random() * 25 + 10;
      if (p >= 100) {
        p = 100;
        clearInterval(timer);
        setUploading(false);
      }
      setFiles((prev) =>
        prev.map((f, i) => (i === prev.length - 1 ? { ...f, progress: Math.min(p, 100) } : f))
      );
    }, 300);
  };

  const removeFile = (idx: number) => {
    if (!interactive) return;
    setFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  return (
    <div className="flex flex-col items-center gap-2 w-full max-w-[240px]">
      {/* Upload area */}
      <div
        onClick={startUpload}
        onDragOver={(e) => { e.preventDefault(); interactive && setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => { e.preventDefault(); setDragOver(false); startUpload(); }}
        className={`flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed py-4 transition-all ${
          dragOver ? "border-brand-500 bg-brand-500/5" : "border-bg-overlay bg-bg-card/50"
        } ${interactive ? "cursor-pointer hover:border-brand-500/50 hover:bg-brand-500/5" : "cursor-default"}`}
      >
        <svg className="h-6 w-6 text-text-tertiary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path d="M12 16.5V9.75m0 0l-3.75 3.75M12 9.75l3.75 3.75" />
          <path d="M12 3v13.5" />
          <circle cx="12" cy="19" r="1.5" fill="currentColor" />
        </svg>
        <span className="mt-1 text-[10px] text-text-tertiary">点击或拖拽上传</span>
      </div>

      {/* File list */}
      {files.length > 0 && (
        <div className="w-full space-y-1.5">
          {files.map((f, i) => (
            <div key={i} className="flex items-center gap-2 rounded-lg bg-bg-card px-2 py-1.5 ring-1 ring-bg-overlay">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-brand-500/10">
                <svg className="h-3 w-3 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <span className="truncate text-[10px] text-text-secondary">{f.name}</span>
                  <span className="text-[9px] text-text-tertiary">{Math.round(f.progress)}%</span>
                </div>
                <div className="mt-0.5 h-1 w-full overflow-hidden rounded-full bg-bg-overlay">
                  <div
                    className="h-full rounded-full bg-brand-500 transition-all duration-300"
                    style={{ width: `${f.progress}%` }}
                  />
                </div>
              </div>
              {f.progress === 100 && interactive && (
                <button onClick={() => removeFile(i)} className="text-text-tertiary hover:text-danger-400">
                  <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const html = `<!-- 上传区域 -->
<div class="upload-zone">
  <svg class="upload-icon"><path d="M12 16.5V9.75m0 0l-3.75 3.75M12 9.75l3.75 3.75"/><path d="M12 3v13.5"/><circle cx="12" cy="19" r="1.5"/></svg>
  <span class="upload-text">点击或拖拽上传</span>
</div>

<!-- 文件列表 -->
<div class="file-list">
  <div class="file-item">
    <div class="file-icon">IMG</div>
    <div class="file-info">
      <div class="file-header">
        <span class="file-name">image_001.png</span>
        <span class="file-pct">100%</span>
      </div>
      <div class="progress-bar"><div class="progress-fill" style="width:100%"></div></div>
    </div>
    <button class="file-delete">×</button>
  </div>
</div>`;

const css = `.upload-zone {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  border: 2px dashed #374151;
  border-radius: 0.75rem;
  background: rgba(31, 41, 55, 0.5);
  cursor: pointer;
  transition: all 0.2s;
}
.upload-zone:hover {
  border-color: rgba(59, 130, 246, 0.5);
  background: rgba(59, 130, 246, 0.05);
}
.upload-zone.dragover {
  border-color: #3b82f6;
  background: rgba(59, 130, 246, 0.05);
}

.upload-icon {
  width: 1.5rem;
  height: 1.5rem;
  color: #6b7280;
  stroke-width: 1.5;
}
.upload-text {
  margin-top: 0.25rem;
  font-size: 0.625rem;
  color: #6b7280;
}

.file-list { display: flex; flex-direction: column; gap: 0.375rem; width: 100%; }

.file-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.375rem 0.5rem;
  background: #1f2937;
  border-radius: 0.5rem;
  border: 1px solid #374151;
}

.file-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 0.25rem;
  background: rgba(59, 130, 246, 0.1);
  color: #60a5fa;
  font-size: 0.5rem;
}

.file-info { flex: 1; min-width: 0; }
.file-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.file-name { font-size: 0.625rem; color: #9ca3af; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.file-pct { font-size: 0.5625rem; color: #6b7280; }

.progress-bar {
  margin-top: 0.125rem;
  height: 0.25rem;
  width: 100%;
  border-radius: 9999px;
  background: #374151;
  overflow: hidden;
}
.progress-fill {
  height: 100%;
  border-radius: 9999px;
  background: #3b82f6;
  transition: width 0.3s;
}

.file-delete {
  background: none;
  border: none;
  color: #6b7280;
  cursor: pointer;
  font-size: 0.75rem;
}
.file-delete:hover { color: #ef4444; }`;

const js = `const uploadZone = document.querySelector('.upload-zone');
const fileList = document.querySelector('.file-list');

uploadZone.addEventListener('click', () => {
  // 模拟文件选择
  const fileName = 'image_' + Date.now() + '.png';
  addFile(fileName);
});

uploadZone.addEventListener('dragover', (e) => {
  e.preventDefault();
  uploadZone.classList.add('dragover');
});
uploadZone.addEventListener('dragleave', () => {
  uploadZone.classList.remove('dragover');
});
uploadZone.addEventListener('drop', (e) => {
  e.preventDefault();
  uploadZone.classList.remove('dragover');
  Array.from(e.dataTransfer.files).forEach(f => addFile(f.name));
});

function addFile(name) {
  const item = document.createElement('div');
  item.className = 'file-item';
  item.innerHTML = \`
    <div class="file-icon">IMG</div>
    <div class="file-info">
      <div class="file-header"><span class="file-name">\${name}</span><span class="file-pct">0%</span></div>
      <div class="progress-bar"><div class="progress-fill" style="width:0%"></div></div>
    </div>
    <button class="file-delete">×</button>
  \`;
  fileList.appendChild(item);

  let pct = 0;
  const fill = item.querySelector('.progress-fill');
  const pctEl = item.querySelector('.file-pct');
  const timer = setInterval(() => {
    pct += Math.random() * 25 + 10;
    if (pct >= 100) { pct = 100; clearInterval(timer); }
    fill.style.width = pct + '%';
    pctEl.textContent = Math.round(pct) + '%';
  }, 300);

  item.querySelector('.file-delete').addEventListener('click', () => item.remove());
}`;

registerTermComponent({
  id: "upload",
  component: UploadPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
