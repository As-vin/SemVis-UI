import { useState } from "react";
import { registerTermComponent } from "../../registry-core";

function BreadcrumbPreview({ interactive = false }: { interactive?: boolean }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const items = ["首页", "产品中心", "电子产品", "手机"];

  return (
    <div className="flex items-center gap-1 text-[10px]">
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-1">
          {i > 0 && (
            <svg className="h-2.5 w-2.5 text-text-tertiary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path d="M9 5l7 7-7 7" />
            </svg>
          )}
          <span
            onMouseEnter={() => interactive && setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            className={`transition-colors ${
              i === items.length - 1 ? "text-text-primary font-medium" :
              hovered === i ? "text-brand-400 cursor-pointer" : "text-text-tertiary"
            }`}
          >
            {item}
          </span>
        </div>
      ))}
    </div>
  );
}

const html = `<nav class="breadcrumb">
  <a class="breadcrumb-link">首页</a>
  <span class="breadcrumb-sep">/</span>
  <a class="breadcrumb-link">产品中心</a>
  <span class="breadcrumb-sep">/</span>
  <a class="breadcrumb-link">电子产品</a>
  <span class="breadcrumb-sep">/</span>
  <span class="breadcrumb-current">手机</span>
</nav>`;

const css = `.breadcrumb {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.625rem;
}

.breadcrumb-link {
  color: #6b7280;
  text-decoration: none;
  cursor: pointer;
  transition: color 0.2s;
}
.breadcrumb-link:hover { color: #60a5fa; }

.breadcrumb-sep {
  color: #374151;
}

.breadcrumb-current {
  color: #e5e7eb;
  font-weight: 500;
}`;

const js = ``;

registerTermComponent({
  id: "breadcrumb",
  component: BreadcrumbPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
