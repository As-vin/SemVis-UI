import { useState } from "react";
import { registerTermComponent } from "../../registry-core";

function AvatarPreview({ interactive = false }: { interactive?: boolean }) {
  const [users] = useState([
    { name: "A", color: "bg-brand-500" },
    { name: "B", color: "bg-green-500" },
    { name: "C", color: "bg-yellow-500" },
    { name: "D", color: "bg-purple-500" },
    { name: "E", color: "bg-pink-500" },
  ]);
  const max = 3;
  const show = users.slice(0, max);
  const rest = users.length - max;

  return (
    <div className="flex items-center gap-3 py-1">
      <div className="flex -space-x-1.5">
        {show.map((u, i) => (
          <div
            key={i}
            className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] text-white ring-2 ring-bg-card ${u.color} ${interactive ? "cursor-pointer hover:scale-110" : ""} transition-transform`}
            title={u.name}
          >
            {u.name}
          </div>
        ))}
        {rest > 0 && (
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-bg-overlay text-[9px] text-text-tertiary ring-2 ring-bg-card">
            +{rest}
          </div>
        )}
      </div>
      <div className="flex gap-1">
        {["small", "medium", "large"].map((size) => (
          <div
            key={size}
            className={`rounded-full bg-brand-500 ${size === "small" ? "h-4 w-4" : size === "medium" ? "h-5 w-5" : "h-6 w-6"}`}
          />
        ))}
      </div>
    </div>
  );
}

const html = `<div class="avatar-group">
  <div class="avatar" style="background:#3b82f6">A</div>
  <div class="avatar" style="background:#22c55e">B</div>
  <div class="avatar" style="background:#eab308">C</div>
  <div class="avatar more">+2</div>
</div>`;

const css = `.avatar-group {
  display: flex;
  align-items: center;
}
.avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 50%;
  font-size: 0.625rem;
  color: white;
  border: 2px solid #1f2937;
  margin-left: -0.375rem;
}
.avatar:first-child { margin-left: 0; }
.avatar.more {
  background: #374151;
  color: #9ca3af;
}`;

const js = `// Avatar group with overlap effect
// Hover to show user name tooltip
document.querySelectorAll('.avatar').forEach(avatar => {
  avatar.addEventListener('mouseenter', () => {
    avatar.style.transform = 'translateY(-2px)';
    avatar.style.zIndex = '10';
  });
  avatar.addEventListener('mouseleave', () => {
    avatar.style.transform = 'translateY(0)';
    avatar.style.zIndex = '1';
  });
});`;

registerTermComponent({
  id: "avatar",
  component: AvatarPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});