import { useState } from "react";
import { registerTermComponent } from "../../registry-core";

function StepsPreview({ interactive = false }: { interactive?: boolean }) {
  const [current, setCurrent] = useState(1);
  const steps = [
    { title: "填写信息", desc: "Step 1" },
    { title: "验证手机", desc: "Step 2" },
    { title: "完成注册", desc: "Step 3" },
  ];

  return (
    <div className="w-full max-w-[260px]">
      <div className="flex items-center">
        {steps.map((step, i) => (
          <div key={i} className="flex flex-1 items-center">
            <div className="flex flex-col items-center">
              <button
                onClick={() => interactive && setCurrent(i)}
                className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-medium transition-all ${
                  i < current ? "bg-brand-500 text-white" :
                  i === current ? "bg-bg-card text-brand-400 ring-2 ring-brand-500" :
                  "bg-bg-overlay text-text-tertiary"
                } ${interactive ? "cursor-pointer" : "cursor-default"}`}
              >
                {i < current ? (
                  <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path d="M5 13l4 4L19 7" /></svg>
                ) : (
                  i + 1
                )}
              </button>
              <span className={`mt-1 text-[9px] ${i <= current ? "text-text-secondary" : "text-text-tertiary"}`}>{step.title}</span>
            </div>
            {i < steps.length - 1 && (
              <div className={`mx-1 h-px flex-1 ${i < current ? "bg-brand-500" : "bg-bg-overlay"}`} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const html = `<div class="steps">
  <div class="step-item">
    <div class="step-dot completed">✓</div>
    <div class="step-title">填写信息</div>
  </div>
  <div class="step-line completed"></div>
  <div class="step-item">
    <div class="step-dot active">2</div>
    <div class="step-title">验证手机</div>
  </div>
  <div class="step-line"></div>
  <div class="step-item">
    <div class="step-dot">3</div>
    <div class="step-title">完成注册</div>
  </div>
</div>`;

const css = `.steps {
  display: flex;
  align-items: flex-start;
  width: 100%;
  max-width: 260px;
}

.step-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex-shrink: 0;
}

.step-dot {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 50%;
  background: #374151;
  color: #6b7280;
  font-size: 0.625rem;
  font-weight: 500;
}
.step-dot.completed {
  background: #3b82f6;
  color: white;
}
.step-dot.active {
  background: #1f2937;
  color: #60a5fa;
  border: 2px solid #3b82f6;
}

.step-title {
  margin-top: 0.25rem;
  font-size: 0.5625rem;
  color: #9ca3af;
}

.step-line {
  flex: 1;
  height: 1px;
  background: #374151;
  margin: 0.75rem 0.25rem 0;
}
.step-line.completed {
  background: #3b82f6;
}`;

const js = `// 步骤条通常由业务状态驱动，无需额外JS`;

registerTermComponent({
  id: "steps",
  component: StepsPreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
