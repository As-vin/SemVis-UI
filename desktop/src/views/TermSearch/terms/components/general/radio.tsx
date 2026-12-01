import { useState } from "react";
import { registerTermComponent } from "../../registry-core";

function RadioPreview({ interactive = false }: { interactive?: boolean }) {
  const [selected, setSelected] = useState("是");
  const OPTIONS = ["是", "否", "不确定"];

  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-4">
        {OPTIONS.map((opt) => {
          const isSelected = selected === opt;
          return (
            <label
              key={opt}
              onClick={() => interactive && setSelected(opt)}
              className={`flex items-center gap-1.5 text-xs ${interactive ? "cursor-pointer" : "cursor-default"}`}
            >
              <span className={`flex h-4 w-4 items-center justify-center rounded-full border-2 transition-all ${
                isSelected ? "border-brand-500" : "border-text-tertiary/40"
              }`}>
                {isSelected && <span className="h-2 w-2 rounded-full bg-brand-500" />}
              </span>
              <span className={isSelected ? "text-text-primary" : "text-text-secondary"}>{opt}</span>
            </label>
          );
        })}
      </div>

      {/* Button style radio */}
      <div className="mt-1 flex rounded-lg bg-bg-card p-0.5 ring-1 ring-bg-overlay">
        {["日", "周", "月", "年"].map((opt) => (
          <button
            key={opt}
            onClick={() => interactive && setSelected(opt)}
            className={`flex-1 rounded-md py-1 text-[11px] transition-all ${
              selected === opt ? "bg-brand-500/20 text-brand-400 font-medium" : "text-text-tertiary hover:text-text-secondary"
            } ${interactive ? "cursor-pointer" : "cursor-default"}`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

const html = `<!-- 基础单选框 -->
<div class="radio-group">
  <label class="radio-label">
    <span class="radio-input checked"><span class="radio-dot"></span></span>
    <span class="radio-text">是</span>
  </label>
  <label class="radio-label">
    <span class="radio-input"><span class="radio-dot"></span></span>
    <span class="radio-text">否</span>
  </label>
  <label class="radio-label">
    <span class="radio-input"><span class="radio-dot"></span></span>
    <span class="radio-text">不确定</span>
  </label>
</div>

<!-- 按钮式单选 -->
<div class="radio-segmented">
  <button class="segment active">日</button>
  <button class="segment">周</button>
  <button class="segment">月</button>
  <button class="segment">年</button>
</div>`;

const css = `.radio-group { display: flex; gap: 1rem; }

.radio-label {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  cursor: pointer;
  font-size: 0.75rem;
}

.radio-input {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1rem;
  height: 1rem;
  border-radius: 50%;
  border: 2px solid rgba(156, 163, 175, 0.4);
  transition: border-color 0.2s;
}
.radio-input.checked { border-color: #3b82f6; }

.radio-dot {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background: #3b82f6;
  opacity: 0;
  transform: scale(0);
  transition: all 0.2s;
}
.radio-input.checked .radio-dot { opacity: 1; transform: scale(1); }

.radio-text { color: #9ca3af; transition: color 0.2s; }
.radio-label:hover .radio-text { color: #e5e7eb; }

/* 按钮式 */
.radio-segmented {
  display: flex;
  background: #1f2937;
  border: 1px solid #374151;
  border-radius: 0.5rem;
  padding: 0.125rem;
}
.segment {
  flex: 1;
  padding: 0.25rem 0;
  border: none;
  background: transparent;
  color: #6b7280;
  font-size: 0.6875rem;
  border-radius: 0.375rem;
  cursor: pointer;
  transition: all 0.2s;
}
.segment:hover { color: #9ca3af; }
.segment.active {
  background: rgba(59, 130, 246, 0.2);
  color: #60a5fa;
  font-weight: 500;
}`;

const js = `// 基础单选
document.querySelectorAll('.radio-label').forEach(label => {
  label.addEventListener('click', () => {
    document.querySelectorAll('.radio-input').forEach(r => r.classList.remove('checked'));
    label.querySelector('.radio-input').classList.add('checked');
  });
});

// 按钮式单选
document.querySelectorAll('.segment').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.segment').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});`;

registerTermComponent({
  id: "radio",
  component: RadioPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
