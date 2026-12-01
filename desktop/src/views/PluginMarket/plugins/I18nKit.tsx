import { useState } from "react";
import { Globe, Copy, Check, Wand2 } from "lucide-react";

const MOCK_TRANS: Record<string, string> = {
  "你好": "Hello",
  "保存": "Save",
  "取消": "Cancel",
  "提交": "Submit",
  "删除": "Delete",
  "编辑": "Edit",
  "搜索": "Search",
  "设置": "Settings",
  "用户": "User",
  "确认": "Confirm",
};

export default function I18nKit() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);

  const extract = () => {
    const lines = input.split(/\n|，|,|、/).map((s) => s.trim()).filter(Boolean);
    const map: Record<string, string> = {};
    lines.forEach((line) => {
      map[line] = MOCK_TRANS[line] || line;
    });
    setResult(map);
  };

  const copyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(result, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="flex h-full flex-col rounded-xl bg-bg-card ring-1 ring-bg-overlay">
      <div className="flex items-center gap-2 border-b border-bg-overlay px-4 py-2.5">
        <Globe className="h-4 w-4 text-brand-400" />
        <span className="text-sm font-medium text-text-primary">国际化工具箱</span>
      </div>

      <div className="flex flex-1 gap-3 overflow-hidden p-3">
        <div className="flex flex-1 flex-col gap-2">
          <span className="text-[11px] font-medium text-text-tertiary">输入中文文案（每行一个或用逗号分隔）</span>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="保存\n取消\n提交"
            className="flex-1 resize-none rounded-lg bg-bg-deepest p-3 text-xs text-text-primary outline-none ring-1 ring-bg-overlay focus:ring-brand-500/30"
          />
          <button
            onClick={extract}
            className="flex items-center justify-center gap-1.5 rounded-lg bg-brand-500 py-2 text-xs font-medium text-white transition-colors hover:bg-brand-600"
          >
            <Wand2 className="h-3.5 w-3.5" />
            提取并翻译
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-text-tertiary">翻译结果 (en)</span>
            <button
              onClick={copyJson}
              className="flex items-center gap-1 rounded-md bg-bg-overlay px-2 py-1 text-[11px] text-text-tertiary transition-colors hover:text-text-secondary"
            >
              {copied ? <Check className="h-3 w-3 text-success-500" /> : <Copy className="h-3 w-3" />}
              {copied ? "已复制" : "复制 JSON"}
            </button>
          </div>
          <div className="flex-1 overflow-auto rounded-lg bg-bg-deepest p-3 font-mono text-xs">
            {Object.keys(result).length > 0 ? (
              <pre className="text-text-secondary">{JSON.stringify(result, null, 2)}</pre>
            ) : (
              <div className="flex h-full items-center justify-center text-text-tertiary">点击提取后显示结果</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
