import { registerTermComponent } from "../../registry-core";

function CardPreview(_props: { interactive?: boolean }) {
  return (
    <div className="w-full space-y-2">
      <div className="rounded-lg bg-bg-card p-2.5 ring-1 ring-bg-overlay">
        <div className="mb-1.5 flex items-center gap-2">
          <div className="h-6 w-6 shrink-0 rounded bg-brand-500/20" />
          <div>
            <div className="text-[10px] font-medium text-text-primary">产品设计方案</div>
            <div className="text-[8px] text-text-tertiary">设计部 · 2小时前</div>
          </div>
        </div>
        <div className="mb-2 text-[9px] text-text-secondary">
          新版首页的视觉设计稿已完成，包含深色模式和响应式适配...
        </div>
        <div className="flex items-center gap-1.5">
          <span className="rounded bg-bg-overlay px-1 py-0.5 text-[8px] text-text-tertiary">UI</span>
          <span className="rounded bg-bg-overlay px-1 py-0.5 text-[8px] text-text-tertiary">Figma</span>
        </div>
      </div>
      <div className="flex gap-2">
        <div className="flex-1 rounded-lg bg-bg-card p-2 ring-1 ring-bg-overlay">
          <div className="mb-1 h-8 w-full rounded bg-bg-overlay" />
          <div className="h-2 w-3/4 rounded bg-bg-overlay" />
        </div>
        <div className="flex-1 rounded-lg bg-bg-card p-2 ring-1 ring-bg-overlay">
          <div className="mb-1 h-8 w-full rounded bg-bg-overlay" />
          <div className="h-2 w-2/3 rounded bg-bg-overlay" />
        </div>
      </div>
    </div>
  );
}

const html = `<div class="card">
  <div class="card-header">
    <div class="card-thumb"></div>
    <div class="card-meta">
      <div class="card-title">产品设计方案</div>
      <div class="card-subtitle">设计部 · 2小时前</div>
    </div>
  </div>
  <div class="card-body">
    新版首页的视觉设计稿已完成，包含深色模式和响应式适配...
  </div>
  <div class="card-tags">
    <span class="tag">UI</span>
    <span class="tag">Figma</span>
  </div>
</div>`;

const css = `.card {
  padding: 0.625rem;
  background: #1f2937;
  border-radius: 0.5rem;
  border: 1px solid #374151;
}
.card-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.375rem;
}
.card-thumb {
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 0.25rem;
  background: rgba(59, 130, 246, 0.2);
  flex-shrink: 0;
}
.card-title {
  font-size: 0.625rem;
  font-weight: 500;
  color: #e5e7eb;
}
.card-subtitle {
  font-size: 0.5rem;
  color: #4b5563;
}
.card-body {
  font-size: 0.5625rem;
  color: #9ca3af;
  margin-bottom: 0.5rem;
}
.card-tags {
  display: flex;
  gap: 0.375rem;
}
.tag {
  padding: 0.0625rem 0.25rem;
  border-radius: 0.125rem;
  font-size: 0.5rem;
  color: #6b7280;
  background: #374151;
}`;

const js = `// Card hover effect
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.borderColor = '#4b5563';
  });
  card.addEventListener('mouseleave', () => {
    card.style.borderColor = '#374151';
  });
});`;

registerTermComponent({
  id: "card",
  component: CardPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
