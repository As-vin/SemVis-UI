import { registerTermComponent } from "../../registry-core";

function GlassmorphismPreview(_props: { interactive?: boolean }) {
  return (
    <div className="relative w-full overflow-hidden rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-3">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] opacity-30" />
      <div className="relative space-y-2">
        <div className="rounded-lg bg-white/5 p-2 backdrop-blur-md ring-1 ring-white/10">
          <div className="text-[10px] text-white/90">毛玻璃卡片</div>
          <div className="text-[8px] text-white/50">backdrop-blur + bg-white/5</div>
        </div>
        <div className="flex gap-2">
          <div className="h-8 flex-1 rounded bg-white/10 backdrop-blur-sm" />
          <div className="h-8 flex-1 rounded bg-white/10 backdrop-blur-sm" />
          <div className="h-8 flex-1 rounded bg-white/10 backdrop-blur-sm" />
        </div>
      </div>
    </div>
  );
}

const html = `<div class="glass-bg">
  <div class="glass-card">
    <div class="glass-title">毛玻璃卡片</div>
    <div class="glass-desc">backdrop-blur + bg-white/5</div>
  </div>
  <div class="glass-row">
    <div class="glass-item"></div>
    <div class="glass-item"></div>
    <div class="glass-item"></div>
  </div>
</div>`;

const css = `.glass-bg {
  position: relative;
  padding: 0.75rem;
  background: linear-gradient(to bottom right, rgba(59,130,246,0.2), rgba(168,85,247,0.2));
  border-radius: 0.5rem;
  overflow: hidden;
}
.glass-card {
  padding: 0.5rem;
  background: rgba(255,255,255,0.05);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-radius: 0.5rem;
  border: 1px solid rgba(255,255,255,0.1);
}
.glass-title { font-size: 0.625rem; color: rgba(255,255,255,0.9); }
.glass-desc { font-size: 0.5rem; color: rgba(255,255,255,0.5); }
.glass-row { display: flex; gap: 0.5rem; margin-top: 0.5rem; }
.glass-item {
  flex: 1;
  height: 2rem;
  background: rgba(255,255,255,0.1);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  border-radius: 0.25rem;
}`;

const js = `// Glassmorphism hover effect
document.querySelectorAll('.glass-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.background = 'rgba(255,255,255,0.1)';
  });
  card.addEventListener('mouseleave', () => {
    card.style.background = 'rgba(255,255,255,0.05)';
  });
});`;

registerTermComponent({
  id: "glassmorphism",
  component: GlassmorphismPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
