import { useState } from "react";
import {
  Layers,
  ArrowRight,
  ArrowLeft,
  Check,
  Monitor,
  Smartphone,
  Tablet,
  Palette,
  Box,
  Eye,
  Code,
  Copy,
} from "lucide-react";

interface Scene {
  id: string;
  name: string;
  icon: React.ReactNode;
  desc: string;
}

const SCENES: Scene[] = [
  { id: "dashboard", name: "数据仪表盘", icon: <Monitor className="h-5 w-5" />, desc: "数据可视化、统计图表" },
  { id: "admin", name: "管理后台", icon: <Box className="h-5 w-5" />, desc: "表单、表格、CRUD" },
  { id: "landing", name: "落地页", icon: <Palette className="h-5 w-5" />, desc: "营销展示、品牌宣传" },
  { id: "mobile", name: "移动端 App", icon: <Smartphone className="h-5 w-5" />, desc: "H5、小程序、App" },
  { id: "docs", name: "文档站点", icon: <Code className="h-5 w-5" />, desc: "技术文档、知识库" },
];

const PLATFORMS = [
  { id: "web", name: "Web 网页", icon: <Monitor className="h-4 w-4" /> },
  { id: "mobile", name: "移动端", icon: <Smartphone className="h-4 w-4" /> },
  { id: "tablet", name: "平板", icon: <Tablet className="h-4 w-4" /> },
];

const COMPONENTS = [
  { id: "header", name: "顶部导航", category: "布局" },
  { id: "sidebar", name: "侧边栏", category: "布局" },
  { id: "breadcrumb", name: "面包屑", category: "导航" },
  { id: "card", name: "卡片", category: "布局" },
  { id: "table", name: "表格", category: "数据展示" },
  { id: "form", name: "表单", category: "表单" },
  { id: "chart", name: "图表", category: "数据展示" },
  { id: "modal", name: "模态框", category: "反馈" },
  { id: "tabs", name: "标签页", category: "导航" },
  { id: "pagination", name: "分页器", category: "数据展示" },
];

export default function DesignFromScratch() {
  const [step, setStep] = useState(0);
  const [currentScene, setScene] = useState<string>("");
  const [semanticDesc, setSemanticDesc] = useState("");
  const [platform, setPlatform] = useState("web");
  const [selectedComponents, setSelectedComponents] = useState<string[]>([]);
  const [generating, setGenerating] = useState(false);
  const [previewHtml, setPreviewHtml] = useState("");

  const steps = ["选择场景", "语义描述", "组件拼装", "实时预览"];

  const toggleComponent = (id: string) => {
    setSelectedComponents((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const generatePreview = () => {
    setGenerating(true);
    setTimeout(() => {
      const html = buildPreviewHtml(currentScene, platform, selectedComponents, semanticDesc);
      setPreviewHtml(html);
      setGenerating(false);
      setStep(3);
    }, 800);
  };

  const canNext = () => {
    if (step === 0) return !!currentScene;
    if (step === 1) return semanticDesc.trim().length > 0;
    if (step === 2) return selectedComponents.length > 0;
    return false;
  };

  return (
    <div className="flex h-full flex-col">
      {/* Stepper */}
      <div className="flex items-center border-b border-bg-overlay px-6 py-3">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center">
            <div
              className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium ${
                i === step
                  ? "bg-brand-500 text-white"
                  : i < step
                  ? "bg-brand-500/20 text-brand-400"
                  : "bg-bg-card text-text-tertiary ring-1 ring-bg-overlay"
              }`}
            >
              {i < step ? <Check className="h-3.5 w-3.5" /> : i + 1}
            </div>
            <span
              className={`ml-2 text-xs ${
                i === step ? "text-brand-400" : i < step ? "text-text-secondary" : "text-text-tertiary"
              }`}
            >
              {s}
            </span>
            {i < steps.length - 1 && (
              <ArrowRight className="mx-3 h-3 w-3 text-text-tertiary" />
            )}
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {step === 0 && (
          <div>
            <h2 className="mb-1 text-lg font-semibold text-text-primary">选择设计场景</h2>
            <p className="mb-5 text-sm text-text-secondary">根据您的项目类型，选择最匹配的场景模板</p>
            <div className="grid grid-cols-2 gap-3">
              {SCENES.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setScene(s.id)}
                  className={`flex items-center gap-3 rounded-xl p-4 text-left transition-all ${
                    currentScene === s.id
                      ? "bg-brand-500/10 ring-1 ring-brand-500/40"
                      : "bg-bg-card hover:bg-bg-hover"
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                      currentScene === s.id ? "bg-brand-500/20 text-brand-400" : "bg-bg-deepest text-text-tertiary"
                    }`}
                  >
                    {s.icon}
                  </div>
                  <div>
                    <div className={`text-sm font-medium ${currentScene === s.id ? "text-brand-400" : "text-text-primary"}`}>
                      {s.name}
                    </div>
                    <div className="text-xs text-text-tertiary">{s.desc}</div>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-6">
              <h3 className="mb-2 text-sm font-medium text-text-secondary">目标平台</h3>
              <div className="flex gap-2">
                {PLATFORMS.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setPlatform(p.id)}
                    className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm transition-colors ${
                      platform === p.id
                        ? "bg-brand-500/15 text-brand-400 ring-1 ring-brand-500/30"
                        : "bg-bg-card text-text-secondary hover:bg-bg-hover"
                    }`}
                  >
                    {p.icon}
                    {p.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <h2 className="mb-1 text-lg font-semibold text-text-primary">语义化描述</h2>
            <p className="mb-5 text-sm text-text-secondary">用自然语言描述您期望的界面布局和功能</p>
            <textarea
              value={semanticDesc}
              onChange={(e) => setSemanticDesc(e.target.value)}
              placeholder={`例如：
"一个电商后台管理系统，左侧有商品管理、订单管理、用户管理三个菜单。顶部显示平台 Logo 和用户头像。首页展示今日销售额、订单量、新增用户的统计卡片，下方是最近 10 条订单的表格。"`}
              className="h-48 w-full resize-none rounded-xl bg-bg-card p-4 text-sm text-text-primary outline-none ring-1 ring-bg-overlay transition-all placeholder:text-text-tertiary focus:ring-brand-500/50"
            />
            <div className="mt-3 flex flex-wrap gap-2">
              {["数据仪表盘", "管理后台", "表单页面", "列表页", "详情页"].map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSemanticDesc((prev) => prev + (prev ? "，" : "") + tag)}
                  className="rounded-full bg-bg-card px-3 py-1 text-xs text-text-tertiary ring-1 ring-bg-overlay hover:text-brand-400 hover:ring-brand-500/30"
                >
                  + {tag}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="mb-1 text-lg font-semibold text-text-primary">组件拼装</h2>
            <p className="mb-5 text-sm text-text-secondary">从组件库中选择需要的组件，构建页面结构</p>
            <div className="grid grid-cols-2 gap-2">
              {COMPONENTS.map((c) => {
                const selected = selectedComponents.includes(c.id);
                return (
                  <button
                    key={c.id}
                    onClick={() => toggleComponent(c.id)}
                    className={`flex items-center gap-3 rounded-lg px-4 py-3 text-left transition-all ${
                      selected
                        ? "bg-brand-500/10 ring-1 ring-brand-500/40"
                        : "bg-bg-card hover:bg-bg-hover"
                    }`}
                  >
                    <div
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                        selected ? "border-brand-500 bg-brand-500" : "border-bg-overlay"
                      }`}
                    >
                      {selected && <Check className="h-3.5 w-3.5 text-white" />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className={`text-sm font-medium ${selected ? "text-brand-400" : "text-text-primary"}`}>
                        {c.name}
                      </div>
                      <div className="text-xs text-text-tertiary">{c.category}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="flex h-full flex-col">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-text-primary">实时预览</h2>
              <button
                onClick={() => navigator.clipboard.writeText(previewHtml)}
                className="flex items-center gap-1.5 rounded-lg bg-bg-card px-3 py-1.5 text-xs text-text-secondary ring-1 ring-bg-overlay hover:text-brand-400"
              >
                <Copy className="h-3.5 w-3.5" />
                复制 HTML
              </button>
            </div>
            <div className="flex-1 overflow-hidden rounded-xl ring-1 ring-bg-overlay">
              <iframe
                title="preview"
                srcDoc={previewHtml}
                className="h-full w-full bg-white"
                sandbox="allow-scripts"
              />
            </div>
          </div>
        )}
      </div>

      {/* Footer actions */}
      {step < 3 && (
        <div className="flex items-center justify-between border-t border-bg-overlay px-6 py-3">
          <button
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="flex items-center gap-1 rounded-lg px-4 py-2 text-sm text-text-secondary transition-colors hover:bg-bg-card disabled:opacity-30"
          >
            <ArrowLeft className="h-4 w-4" />
            上一步
          </button>
          <button
            onClick={() => {
              if (step === 2) generatePreview();
              else setStep((s) => s + 1);
            }}
            disabled={!canNext() || generating}
            className="flex items-center gap-1 rounded-lg bg-brand-500 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-600 disabled:opacity-40"
          >
            {generating ? (
              <>
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                生成中...
              </>
            ) : step === 2 ? (
              <>
                <Eye className="h-4 w-4" />
                生成预览
              </>
            ) : (
              <>
                下一步
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      )}

      {step === 3 && (
        <div className="flex items-center justify-between border-t border-bg-overlay px-6 py-3">
          <button
            onClick={() => setStep(0)}
            className="flex items-center gap-1 rounded-lg px-4 py-2 text-sm text-text-secondary transition-colors hover:bg-bg-card"
          >
            <Layers className="h-4 w-4" />
            重新开始
          </button>
          <button
            onClick={() => setStep(2)}
            className="flex items-center gap-1 rounded-lg bg-bg-card px-4 py-2 text-sm text-text-secondary ring-1 ring-bg-overlay transition-colors hover:text-brand-400"
          >
            <ArrowLeft className="h-4 w-4" />
            调整组件
          </button>
        </div>
      )}
    </div>
  );
}

function buildPreviewHtml(
  _scene: string,
  platform: string,
  components: string[],
  desc: string
): string {
  const has = (id: string) => components.includes(id);

  let body = "";

  if (has("header")) {
    body += `
      <header style="background:#6366F1;color:#fff;padding:0 24px;height:56px;display:flex;align-items:center;justify-content:space-between;">
        <div style="font-weight:600;">SemVis UI</div>
        <div style="width:32px;height:32px;background:rgba(255,255,255,0.2);border-radius:50%;"></div>
      </header>`;
  }

  body += `<div style="display:flex;flex:1;min-height:0;">`;

  if (has("sidebar")) {
    body += `
      <aside style="width:200px;background:#f8fafc;border-right:1px solid #e2e8f0;padding:16px;flex-shrink:0;">
        <div style="font-size:12px;color:#94a3b8;margin-bottom:8px;">菜单</div>
        ${["首页", "商品管理", "订单管理", "用户管理"]
          .map(
            (m) =>
              `<div style="padding:8px 12px;border-radius:6px;margin-bottom:4px;${
                m === "首页" ? "background:#6366F1;color:#fff;" : "color:#475569;"
              }">${m}</div>`
          )
          .join("")}
      </aside>`;
  }

  body += `<main style="flex:1;padding:24px;overflow:auto;">`;

  if (has("breadcrumb")) {
    body += `<div style="font-size:12px;color:#94a3b8;margin-bottom:16px;">首页 / 当前页面</div>`;
  }

  if (desc) {
    body += `<div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:8px;padding:12px 16px;margin-bottom:20px;font-size:13px;color:#1e40af;">
      <strong>语义描述：</strong>${desc.substring(0, 120)}${desc.length > 120 ? "..." : ""}
    </div>`;
  }

  if (has("card")) {
    body += `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px;margin-bottom:20px;">`;
    ["今日访问", "活跃用户", "转化率", "收入"].forEach((t, i) => {
      const vals = ["12,345", "8,920", "3.2%", "¥45,200"];
      body += `
        <div style="background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:20px;">
          <div style="font-size:12px;color:#64748b;margin-bottom:8px;">${t}</div>
          <div style="font-size:22px;font-weight:700;color:#0f172a;">${vals[i]}</div>
        </div>`;
    });
    body += `</div>`;
  }

  if (has("chart")) {
    body += `
      <div style="background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:20px;margin-bottom:20px;">
        <div style="font-size:14px;font-weight:600;margin-bottom:16px;">数据趋势</div>
        <div style="display:flex;align-items:flex-end;gap:8px;height:120px;padding-bottom:8px;">
          ${[40, 65, 45, 80, 55, 90, 70]
            .map(
              (h) =>
                `<div style="flex:1;background:#6366F1;border-radius:4px 4px 0 0;opacity:0.8;height:${h}%;"></div>`
            )
            .join("")}
        </div>
      </div>`;
  }

  if (has("table")) {
    body += `
      <div style="background:#fff;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;margin-bottom:20px;">
        <table style="width:100%;border-collapse:collapse;font-size:13px;">
          <thead><tr style="background:#f8fafc;">
            ${["ID", "名称", "状态", "操作"].map((h) => `<th style="padding:12px 16px;text-align:left;font-weight:600;color:#475569;border-bottom:1px solid #e2e8f0;">${h}</th>`).join("")}
          </tr></thead>
          <tbody>
            ${[1, 2, 3]
              .map(
                (i) =>
                  `<tr><td style="padding:12px 16px;border-bottom:1px solid #f1f5f9;">#${1000 + i}</td><td style="padding:12px 16px;border-bottom:1px solid #f1f5f9;">示例项目 ${i}</td><td style="padding:12px 16px;border-bottom:1px solid #f1f5f9;"><span style="background:#dcfce7;color:#166534;padding:2px 8px;border-radius:4px;font-size:11px;">进行中</span></td><td style="padding:12px 16px;border-bottom:1px solid #f1f5f9;color:#6366F1;cursor:pointer;">编辑</td></tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>`;
  }

  if (has("form")) {
    body += `
      <div style="background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:20px;margin-bottom:20px;">
        <div style="font-size:14px;font-weight:600;margin-bottom:16px;">基本信息</div>
        <div style="display:grid;gap:12px;">
          ${["名称", "邮箱", "电话"]
            .map(
              (l) =>
                `<div><div style="font-size:12px;color:#64748b;margin-bottom:4px;">${l}</div><input style="width:100%;padding:8px 12px;border:1px solid #e2e8f0;border-radius:6px;font-size:13px;" placeholder="请输入${l}"/></div>`
            )
            .join("")}
        </div>
        <div style="margin-top:16px;display:flex;gap:8px;">
          <button style="background:#6366F1;color:#fff;padding:8px 20px;border-radius:6px;border:none;font-size:13px;cursor:pointer;">提交</button>
          <button style="background:#f8fafc;color:#475569;padding:8px 20px;border-radius:6px;border:1px solid #e2e8f0;font-size:13px;cursor:pointer;">重置</button>
        </div>
      </div>`;
  }

  if (has("tabs")) {
    body += `
      <div style="background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:20px;margin-bottom:20px;">
        <div style="display:flex;gap:16px;border-bottom:1px solid #e2e8f0;margin-bottom:16px;">
          ${["概览", "详情", "设置"].map((t, i) => `<div style="padding-bottom:12px;border-bottom:2px solid ${i === 0 ? "#6366F1" : "transparent"};color:${i === 0 ? "#6366F1" : "#64748b"};font-size:13px;cursor:pointer;">${t}</div>`).join("")}
        </div>
        <div style="font-size:13px;color:#475569;">当前选中：${["概览", "详情", "设置"][0]} 面板内容区域</div>
      </div>`;
  }

  if (has("pagination")) {
    body += `
      <div style="display:flex;justify-content:flex-end;gap:4px;margin-top:8px;">
        ${["<", "1", "2", "3", "...", ">"]
          .map(
            (p) =>
              `<button style="min-width:32px;height:32px;border:1px solid #e2e8f0;border-radius:6px;background:${p === "1" ? "#6366F1" : "#fff"};color:${p === "1" ? "#fff" : "#475569"};font-size:13px;cursor:pointer;">${p}</button>`
          )
          .join("")}
      </div>`;
  }

  body += `</main></div>`;

  const platformStyle =
    platform === "mobile"
      ? "max-width:375px;margin:0 auto;border-left:1px solid #e2e8f0;border-right:1px solid #e2e8f0;"
      : platform === "tablet"
      ? "max-width:768px;margin:0 auto;border-left:1px solid #e2e8f0;border-right:1px solid #e2e8f0;"
      : "";

  return `<!DOCTYPE html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<style>body{margin:0;font-family:system-ui,-apple-system,sans-serif;background:#f1f5f9;}*{box-sizing:border-box;}</style>
</head><body><div style="display:flex;flex-direction:column;min-height:100vh;${platformStyle}">${body}</div></body></html>`;
}
