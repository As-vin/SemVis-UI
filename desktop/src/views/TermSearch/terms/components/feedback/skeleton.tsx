import { registerTermComponent } from "../../registry-core";

function SkeletonPreview(_props: { interactive?: boolean }) {
  return (
    <div className="w-full space-y-2">
      {/* Card skeleton */}
      <div className="flex gap-2 rounded-lg bg-bg-card p-2 ring-1 ring-bg-overlay">
        <div className="h-8 w-8 shrink-0 animate-pulse rounded bg-bg-overlay" />
        <div className="flex-1 space-y-1.5 py-0.5">
          <div className="h-2 w-3/4 animate-pulse rounded bg-bg-overlay" />
          <div className="h-2 w-1/2 animate-pulse rounded bg-bg-overlay" />
        </div>
      </div>
      {/* List skeleton */}
      <div className="space-y-1.5 rounded-lg bg-bg-card p-2 ring-1 ring-bg-overlay">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="h-2 w-2 animate-pulse rounded-full bg-bg-overlay" />
            <div className="h-2 flex-1 animate-pulse rounded bg-bg-overlay" />
            <div className="h-2 w-8 animate-pulse rounded bg-bg-overlay" />
          </div>
        ))}
      </div>
    </div>
  );
}

const html = `<div class="skeleton-wrap">
  <div class="skeleton-card">
    <div class="skeleton-avatar"></div>
    <div class="skeleton-lines">
      <div class="skeleton-line" style="width:75%"></div>
      <div class="skeleton-line" style="width:50%"></div>
    </div>
  </div>
  <div class="skeleton-list">
    <div class="skeleton-row"><div class="skeleton-dot"></div><div class="skeleton-line"></div><div class="skeleton-line short"></div></div>
    <div class="skeleton-row"><div class="skeleton-dot"></div><div class="skeleton-line"></div><div class="skeleton-line short"></div></div>
    <div class="skeleton-row"><div class="skeleton-dot"></div><div class="skeleton-line"></div><div class="skeleton-line short"></div></div>
  </div>
</div>`;

const css = `.skeleton-wrap {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.skeleton-card, .skeleton-list {
  padding: 0.5rem;
  background: #1f2937;
  border-radius: 0.5rem;
  border: 1px solid #374151;
}
.skeleton-card {
  display: flex;
  gap: 0.5rem;
}
.skeleton-avatar {
  width: 2rem;
  height: 2rem;
  border-radius: 0.25rem;
  background: #374151;
  animation: pulse 1.5s ease-in-out infinite;
  flex-shrink: 0;
}
.skeleton-lines {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  padding: 0.125rem 0;
}
.skeleton-line {
  height: 0.5rem;
  border-radius: 0.125rem;
  background: #374151;
  animation: pulse 1.5s ease-in-out infinite;
}
.skeleton-line.short { width: 2rem; }
.skeleton-list { display: flex; flex-direction: column; gap: 0.375rem; }
.skeleton-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.skeleton-dot {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background: #374151;
  animation: pulse 1.5s ease-in-out infinite;
  flex-shrink: 0;
}
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}`;

const js = `// Skeleton screens are shown while data is loading
// Hide skeleton and show real content when data arrives
function hideSkeleton() {
  document.querySelector('.skeleton-wrap').style.display = 'none';
  document.querySelector('.real-content').style.display = 'block';
}`;

registerTermComponent({
  id: "skeleton",
  component: SkeletonPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
