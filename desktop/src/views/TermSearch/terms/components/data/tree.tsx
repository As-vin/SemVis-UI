import { useState } from "react";
import { registerTermComponent } from "../../registry-core";

function TreePreview({ interactive = false }: { interactive?: boolean }) {
  const [open, setOpen] = useState<Set<string>>(new Set(["src", "components"]));

  const toggle = (key: string) => {
    if (!interactive) return;
    setOpen((prev) => {
      const n = new Set(prev);
      if (n.has(key)) n.delete(key);
      else n.add(key);
      return n;
    });
  };

  const tree = [
    {
      label: "src",
      children: [
        {
          label: "components",
          children: [{ label: "Button.tsx" }, { label: "Modal.tsx" }],
        },
        { label: "utils", children: [{ label: "helpers.ts" }] },
        { label: "App.tsx" },
      ],
    },
    { label: "package.json" },
    { label: "tsconfig.json" },
  ];

  const render = (nodes: any[], depth = 0) =>
    nodes.map((node) => {
      const hasChildren = !!node.children;
      const key = node.label + depth;
      const isOpen = open.has(key);
      return (
        <div key={key} style={{ paddingLeft: depth * 12 }}>
          <div
            onClick={() => hasChildren && toggle(key)}
            className={`flex items-center gap-1 py-0.5 text-[10px] ${hasChildren ? "text-text-primary" : "text-text-secondary"} ${interactive && hasChildren ? "cursor-pointer" : "cursor-default"}`}
          >
            {hasChildren && (
              <svg className={`h-2.5 w-2.5 text-text-tertiary transition-transform ${isOpen ? "rotate-90" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path d="M9 5l7 7-7 7" />
              </svg>
            )}
            {!hasChildren && <div className="h-2.5 w-2.5" />}
            <div className={`h-2.5 w-2.5 rounded-sm ${hasChildren ? "bg-brand-500/30" : "bg-bg-overlay"}`} />
            <span>{node.label}</span>
          </div>
          {hasChildren && isOpen && render(node.children, depth + 1)}
        </div>
      );
    });

  return (
    <div className="w-full rounded-lg bg-bg-card p-2 ring-1 ring-bg-overlay">
      {render(tree)}
    </div>
  );
}

const html = `<div class="tree">
  <div class="tree-node">
    <span class="tree-arrow">▶</span>
    <span class="tree-icon folder"></span>
    <span>src</span>
  </div>
  <div class="tree-children">
    <div class="tree-node">
      <span class="tree-arrow">▶</span>
      <span class="tree-icon folder"></span>
      <span>components</span>
    </div>
    <div class="tree-children">
      <div class="tree-node"><span class="tree-icon file"></span><span>Button.tsx</span></div>
      <div class="tree-node"><span class="tree-icon file"></span><span>Modal.tsx</span></div>
    </div>
    <div class="tree-node"><span class="tree-icon file"></span><span>App.tsx</span></div>
  </div>
  <div class="tree-node"><span class="tree-icon file"></span><span>package.json</span></div>
</div>`;

const css = `.tree {
  padding: 0.5rem;
  background: #1f2937;
  border-radius: 0.5rem;
  border: 1px solid #374151;
  font-size: 0.625rem;
}
.tree-node {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.125rem 0;
  cursor: pointer;
}
.tree-arrow {
  font-size: 0.5rem;
  color: #6b7280;
  transition: transform 0.2s;
}
.tree-node.open > .tree-arrow { transform: rotate(90deg); }
.tree-icon {
  width: 0.625rem;
  height: 0.625rem;
  border-radius: 0.125rem;
  flex-shrink: 0;
}
.tree-icon.folder { background: rgba(59, 130, 246, 0.3); }
.tree-icon.file { background: #374151; }
.tree-children { padding-left: 0.75rem; }`;

const js = `document.querySelectorAll('.tree-node').forEach(node => {
  node.addEventListener('click', (e) => {
    e.stopPropagation();
    node.classList.toggle('open');
    const children = node.nextElementSibling;
    if (children && children.classList.contains('tree-children')) {
      children.style.display = children.style.display === 'none' ? 'block' : 'none';
    }
  });
});`;

registerTermComponent({
  id: "tree",
  component: TreePreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
