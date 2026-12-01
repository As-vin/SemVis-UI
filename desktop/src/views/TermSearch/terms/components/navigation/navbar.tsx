import { useState } from "react";
import { registerTermComponent } from "../../registry-core";

function NavbarPreview({ interactive = false }: { interactive?: boolean }) {
  const [active, setActive] = useState("首页");
  const items = ["首页", "产品", "解决方案", "文档", "关于"];

  return (
    <div className="w-full max-w-[280px]">
      <div className="flex items-center gap-1 rounded-lg bg-bg-card px-2 py-1.5 ring-1 ring-bg-overlay">
        <div className="mr-1 flex h-5 w-5 items-center justify-center rounded bg-brand-500 text-[8px] font-bold text-white">S</div>
        {items.map((item) => (
          <button
            key={item}
            onClick={() => interactive && setActive(item)}
            className={`rounded px-2 py-0.5 text-[10px] transition-colors ${
              active === item ? "bg-brand-500/15 text-brand-400 font-medium" : "text-text-tertiary hover:text-text-secondary"
            } ${interactive ? "cursor-pointer" : "cursor-default"}`}
          >
            {item}
          </button>
        ))}
        <div className="ml-auto flex items-center gap-1">
          <div className="h-3.5 w-3.5 rounded-full bg-bg-overlay" />
        </div>
      </div>
    </div>
  );
}

const html = `<nav class="navbar">
  <div class="nav-logo">S</div>
  <a class="nav-link active">首页</a>
  <a class="nav-link">产品</a>
  <a class="nav-link">解决方案</a>
  <a class="nav-link">文档</a>
  <a class="nav-link">关于</a>
  <div class="nav-avatar"></div>
</nav>`;

const css = `.navbar {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.375rem 0.5rem;
  background: #1f2937;
  border-radius: 0.5rem;
  border: 1px solid #374151;
}
.nav-logo {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.25rem;
  height: 1.25rem;
  border-radius: 0.25rem;
  background: #3b82f6;
  color: white;
  font-size: 0.5rem;
  font-weight: bold;
  margin-right: 0.25rem;
}
.nav-link {
  padding: 0.125rem 0.5rem;
  border-radius: 0.25rem;
  font-size: 0.625rem;
  color: #6b7280;
  cursor: pointer;
  transition: all 0.2s;
  text-decoration: none;
}
.nav-link:hover { color: #9ca3af; }
.nav-link.active {
  background: rgba(59, 130, 246, 0.15);
  color: #60a5fa;
  font-weight: 500;
}
.nav-avatar {
  margin-left: auto;
  width: 0.875rem;
  height: 0.875rem;
  border-radius: 50%;
  background: #374151;
}`;

const js = `document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});`;

registerTermComponent({
  id: "navbar",
  component: NavbarPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
