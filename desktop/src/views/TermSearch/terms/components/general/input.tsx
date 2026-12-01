import { useState } from "react";
import { registerTermComponent } from "../../registry-core";

function InputPreview({ interactive = false }: { interactive?: boolean }) {
  const [value1, setValue1] = useState("");
  const [value2, setValue2] = useState("password");
  const [focused, setFocused] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-2.5 w-full max-w-[220px]">
      {/* Search input */}
      <div className={`relative flex items-center rounded-lg bg-bg-card ring-1 transition-all ${focused === "search" ? "ring-brand-500/50" : "ring-bg-overlay"}`}>
        <svg className="ml-2.5 h-3.5 w-3.5 text-text-tertiary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
        </svg>
        <input
          type="text"
          value={value1}
          onChange={(e) => interactive && setValue1(e.target.value)}
          onFocus={() => interactive && setFocused("search")}
          onBlur={() => setFocused(null)}
          readOnly={!interactive}
          placeholder="搜索..."
          className="w-full bg-transparent px-2 py-1.5 text-xs text-text-primary outline-none placeholder:text-text-tertiary"
        />
        {value1 && interactive && (
          <button onClick={() => setValue1("")} className="mr-2 text-text-tertiary hover:text-text-primary">
            <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M18 6L6 18M6 6l12 12" /></svg>
          </button>
        )}
      </div>

      {/* Password input */}
      <div className={`relative flex items-center rounded-lg bg-bg-card ring-1 transition-all ${focused === "pwd" ? "ring-brand-500/50" : "ring-bg-overlay"}`}>
        <input
          type="password"
          value={value2}
          onChange={(e) => interactive && setValue2(e.target.value)}
          onFocus={() => interactive && setFocused("pwd")}
          onBlur={() => setFocused(null)}
          readOnly={!interactive}
          className="w-full bg-transparent px-2.5 py-1.5 text-xs text-text-primary outline-none"
        />
        <span className="mr-2.5 text-[10px] text-text-tertiary">密码</span>
      </div>

      {/* Number input with prefix */}
      <div className="flex items-center rounded-lg bg-bg-card ring-1 ring-bg-overlay">
        <span className="px-2.5 py-1.5 text-xs text-text-tertiary border-r border-bg-overlay">¥</span>
        <input
          type="text"
          defaultValue="199.00"
          readOnly={!interactive}
          className="w-full bg-transparent px-2 py-1.5 text-xs text-text-primary outline-none"
        />
      </div>
    </div>
  );
}

const html = `<!-- 搜索输入框 -->
<div class="input-wrapper">
  <svg class="icon-search"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
  <input type="text" class="input" placeholder="搜索..." />
  <button class="btn-clear">×</button>
</div>

<!-- 密码输入框 -->
<div class="input-wrapper">
  <input type="password" class="input" value="password" />
  <span class="input-label">密码</span>
</div>

<!-- 带前缀的输入框 -->
<div class="input-wrapper">
  <span class="input-prefix">¥</span>
  <input type="text" class="input" value="199.00" />
</div>`;

const css = `.input-wrapper {
  display: flex;
  align-items: center;
  background: #1f2937;
  border-radius: 0.5rem;
  border: 1px solid #374151;
  transition: border-color 0.2s;
}
.input-wrapper:focus-within {
  border-color: rgba(59, 130, 246, 0.5);
}

.input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  padding: 0.375rem 0.5rem;
  font-size: 0.75rem;
  color: #e5e7eb;
}
.input::placeholder { color: #6b7280; }

.icon-search {
  margin-left: 0.625rem;
  width: 0.875rem;
  height: 0.875rem;
  color: #6b7280;
  flex-shrink: 0;
}

.input-label {
  margin-right: 0.625rem;
  font-size: 0.625rem;
  color: #6b7280;
}

.input-prefix {
  padding: 0.375rem 0.625rem;
  font-size: 0.75rem;
  color: #6b7280;
  border-right: 1px solid #374151;
}

.btn-clear {
  background: none;
  border: none;
  color: #6b7280;
  cursor: pointer;
  margin-right: 0.5rem;
  font-size: 0.75rem;
}
.btn-clear:hover { color: #e5e7eb; }`;

const js = `// 输入框交互
const inputs = document.querySelectorAll('.input');
const wrappers = document.querySelectorAll('.input-wrapper');

inputs.forEach(input => {
  input.addEventListener('focus', () => {
    input.closest('.input-wrapper').style.borderColor = 'rgba(59, 130, 246, 0.5)';
  });
  input.addEventListener('blur', () => {
    input.closest('.input-wrapper').style.borderColor = '#374151';
  });
});

// 一键清除
document.querySelectorAll('.btn-clear').forEach(btn => {
  btn.addEventListener('click', () => {
    const input = btn.closest('.input-wrapper').querySelector('.input');
    input.value = '';
    input.focus();
  });
});`;

registerTermComponent({
  id: "input",
  component: InputPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
