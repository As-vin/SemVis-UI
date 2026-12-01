import { useState } from "react";
import { registerTermComponent } from "../../registry-core";

function PaginationPreview({ interactive = false }: { interactive?: boolean }) {
  const [current, setCurrent] = useState(3);
  const total = 10;

  const pages = [];
  for (let i = Math.max(1, current - 2); i <= Math.min(total, current + 2); i++) {
    pages.push(i);
  }

  return (
    <div className="flex items-center gap-1">
      <button
        onClick={() => interactive && setCurrent(Math.max(1, current - 1))}
        className={`flex h-6 w-6 items-center justify-center rounded bg-bg-card text-[10px] text-text-tertiary ring-1 ring-bg-overlay transition-colors ${interactive ? "cursor-pointer hover:text-text-primary" : "cursor-default"}`}
      >
        <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M15 19l-7-7 7-7" /></svg>
      </button>
      {current > 3 && <span className="text-[10px] text-text-tertiary">...</span>}
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => interactive && setCurrent(p)}
          className={`flex h-6 min-w-[1.5rem] items-center justify-center rounded px-1 text-[10px] transition-colors ${
            p === current ? "bg-brand-500 text-white" : "bg-bg-card text-text-tertiary ring-1 ring-bg-overlay hover:text-text-primary"
          } ${interactive ? "cursor-pointer" : "cursor-default"}`}
        >
          {p}
        </button>
      ))}
      {current < total - 2 && <span className="text-[10px] text-text-tertiary">...</span>}
      <button
        onClick={() => interactive && setCurrent(Math.min(total, current + 1))}
        className={`flex h-6 w-6 items-center justify-center rounded bg-bg-card text-[10px] text-text-tertiary ring-1 ring-bg-overlay transition-colors ${interactive ? "cursor-pointer hover:text-text-primary" : "cursor-default"}`}
      >
        <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M9 5l7 7-7 7" /></svg>
      </button>
    </div>
  );
}

const html = `<div class="pagination">
  <button class="page-btn">◀</button>
  <button class="page-btn">1</button>
  <span class="page-ellipsis">...</span>
  <button class="page-btn active">3</button>
  <button class="page-btn">4</button>
  <button class="page-btn">5</button>
  <span class="page-ellipsis">...</span>
  <button class="page-btn">10</button>
  <button class="page-btn">▶</button>
</div>`;

const css = `.pagination {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.page-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 1.5rem;
  height: 1.5rem;
  padding: 0 0.25rem;
  background: #1f2937;
  border: 1px solid #374151;
  border-radius: 0.25rem;
  font-size: 0.625rem;
  color: #6b7280;
  cursor: pointer;
  transition: all 0.2s;
}
.page-btn:hover { color: #e5e7eb; }
.page-btn.active {
  background: #3b82f6;
  color: white;
  border-color: #3b82f6;
}

.page-ellipsis {
  font-size: 0.625rem;
  color: #4b5563;
}`;

const js = `document.querySelectorAll('.page-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (btn.textContent === '◀' || btn.textContent === '▶') return;
    document.querySelectorAll('.page-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});`;

registerTermComponent({
  id: "pagination",
  component: PaginationPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
