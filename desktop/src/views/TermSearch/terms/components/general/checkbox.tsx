import { useState } from "react";
import { registerTermComponent } from "../../registry-core";

function CheckboxPreview({ interactive = false }: { interactive?: boolean }) {
  const [checked, setChecked] = useState<Set<string>>(new Set(["最新"]));
  const ALL = ["最新", "热门", "推荐", "精华"];

  const toggle = (val: string) => {
    if (!interactive) return;
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(val)) next.delete(val);
      else next.add(val);
      return next;
    });
  };

  const allChecked = checked.size === ALL.length;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <label
          onClick={() => interactive && setChecked(allChecked ? new Set() : new Set(ALL))}
          className={`flex items-center gap-1.5 text-[11px] ${interactive ? "cursor-pointer" : "cursor-default"}`}
        >
          <span className={`flex h-3.5 w-3.5 items-center justify-center rounded border transition-all ${
            allChecked ? "border-brand-500 bg-brand-500" : "border-text-tertiary/40"
          }`}>
            {allChecked && (
              <svg className="h-2.5 w-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path d="M5 13l4 4L19 7" /></svg>
            )}
          </span>
          <span className="text-text-tertiary">全选</span>
        </label>
        <span className="text-[10px] text-text-tertiary">已选 {checked.size}/{ALL.length}</span>
      </div>

      <div className="flex flex-wrap gap-2">
        {ALL.map((opt) => {
          const isChecked = checked.has(opt);
          return (
            <label
              key={opt}
              onClick={() => toggle(opt)}
              className={`flex items-center gap-1.5 rounded-lg bg-bg-card px-2.5 py-1 text-xs ring-1 transition-all ${
                isChecked ? "ring-brand-500/40 text-brand-400" : "ring-bg-overlay text-text-secondary"
              } ${interactive ? "cursor-pointer" : "cursor-default"}`}
            >
              <span className={`flex h-3 w-3 items-center justify-center rounded-sm border transition-all ${
                isChecked ? "border-brand-500 bg-brand-500" : "border-text-tertiary/40"
              }`}>
                {isChecked && <svg className="h-2 w-2 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path d="M5 13l4 4L19 7" /></svg>}
              </span>
              {opt}
            </label>
          );
        })}
      </div>
    </div>
  );
}

const html = `<!-- 复选框组 -->
<div class="checkbox-group">
  <label class="checkbox-all">
    <span class="checkbox-box checked"><svg class="check-icon" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg></span>
    <span>全选</span>
  </label>
  <span class="checkbox-count">已选 1/4</span>
</div>

<div class="checkbox-tags">
  <label class="checkbox-tag checked">
    <span class="checkbox-box checked"><svg class="check-icon" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg></span>
    最新
  </label>
  <label class="checkbox-tag">
    <span class="checkbox-box"></span>
    热门
  </label>
  <label class="checkbox-tag">
    <span class="checkbox-box"></span>
    推荐
  </label>
  <label class="checkbox-tag">
    <span class="checkbox-box"></span>
    精华
  </label>
</div>`;

const css = `.checkbox-group {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.6875rem;
}

.checkbox-box {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 0.875rem;
  height: 0.875rem;
  border-radius: 0.25rem;
  border: 1px solid rgba(156, 163, 175, 0.4);
  transition: all 0.2s;
}
.checkbox-box.checked {
  background: #3b82f6;
  border-color: #3b82f6;
}

.check-icon {
  width: 0.625rem;
  height: 0.625rem;
  color: white;
  stroke-width: 3;
}

.checkbox-all {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  cursor: pointer;
  color: #6b7280;
}
.checkbox-count { color: #4b5563; }

.checkbox-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.checkbox-tag {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.25rem 0.625rem;
  background: #1f2937;
  border: 1px solid #374151;
  border-radius: 0.5rem;
  font-size: 0.75rem;
  color: #9ca3af;
  cursor: pointer;
  transition: all 0.2s;
}
.checkbox-tag:hover { color: #e5e7eb; }
.checkbox-tag.checked {
  border-color: rgba(59, 130, 246, 0.4);
  color: #60a5fa;
}`;

const js = `const tags = document.querySelectorAll('.checkbox-tag');
const allBtn = document.querySelector('.checkbox-all');
const countEl = document.querySelector('.checkbox-count');

function updateCount() {
  const checked = document.querySelectorAll('.checkbox-tag .checkbox-box.checked').length;
  countEl.textContent = \`已选 \${checked}/4\`;
}

tags.forEach(tag => {
  tag.addEventListener('click', () => {
    const box = tag.querySelector('.checkbox-box');
    box.classList.toggle('checked');
    tag.classList.toggle('checked');
    updateCount();
  });
});

allBtn.addEventListener('click', () => {
  const allChecked = document.querySelectorAll('.checkbox-tag').length ===
                     document.querySelectorAll('.checkbox-tag.checked').length;
  tags.forEach(tag => {
    tag.classList.toggle('checked', !allChecked);
    tag.querySelector('.checkbox-box').classList.toggle('checked', !allChecked);
  });
  updateCount();
});`;

registerTermComponent({
  id: "checkbox",
  component: CheckboxPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
