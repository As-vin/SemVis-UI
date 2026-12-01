import { registerTermComponent } from "../../registry-core";

function ShadowPreview(_props: { interactive?: boolean }) {
  return (
    <div className="grid w-full grid-cols-2 gap-2 py-1">
      {[
        { label: "小阴影", cls: "shadow-sm" },
        { label: "默认", cls: "shadow" },
        { label: "中等", cls: "shadow-md" },
        { label: "大阴影", cls: "shadow-lg" },
        { label: "超大", cls: "shadow-xl" },
        { label: "内阴影", cls: "shadow-inner" },
      ].map((s, i) => (
        <div key={i} className={`flex h-10 items-center justify-center rounded bg-bg-card text-[9px] text-text-secondary ${s.cls}`}>
          {s.label}
        </div>
      ))}
    </div>
  );
}

const html = `<div class="shadow-grid">
  <div class="shadow-box shadow-sm">小阴影</div>
  <div class="shadow-box shadow">默认</div>
  <div class="shadow-box shadow-md">中等</div>
  <div class="shadow-box shadow-lg">大阴影</div>
  <div class="shadow-box shadow-xl">超大</div>
  <div class="shadow-box shadow-inner">内阴影</div>
</div>`;

const css = `.shadow-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.5rem;
  padding: 0.25rem 0;
}
.shadow-box {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 2.5rem;
  background: #1f2937;
  border-radius: 0.25rem;
  font-size: 0.5625rem;
  color: #9ca3af;
}
.shadow-sm { box-shadow: 0 1px 2px rgba(0,0,0,0.3); }
.shadow { box-shadow: 0 1px 3px rgba(0,0,0,0.4); }
.shadow-md { box-shadow: 0 4px 6px rgba(0,0,0,0.4); }
.shadow-lg { box-shadow: 0 10px 15px rgba(0,0,0,0.5); }
.shadow-xl { box-shadow: 0 20px 25px rgba(0,0,0,0.5); }
.shadow-inner { box-shadow: inset 0 2px 4px rgba(0,0,0,0.4); }`;

const js = `// Toggle shadow on element
document.querySelectorAll('.shadow-box').forEach(box => {
  box.addEventListener('click', () => {
    box.style.boxShadow = box.style.boxShadow ? '' : '0 8px 30px rgba(59,130,246,0.3)';
  });
});`;

registerTermComponent({
  id: "shadow",
  component: ShadowPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
