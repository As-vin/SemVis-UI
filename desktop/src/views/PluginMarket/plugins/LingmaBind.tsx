import { useState, useEffect } from "react";
import {
  Wand2, User, Building2, ArrowRight, Check, Loader2,
  KeyRound, FolderOpen, Keyboard, Link2, LogOut, QrCode,
  ChevronRight, Shield, Globe, MessageSquare, Code,
  Copy, AlertCircle, Eye, EyeOff,
  FileCode, Zap, RefreshCw, Server, BookOpen,
  Info
} from "lucide-react";

type Edition = "personal" | "enterprise";
type SSOType = "feishu" | "dingtalk" | "wecom";
type Step = "select" | "login" | "logging-in" | "logged-in";
type SettingTab = "account" | "model" | "index" | "mcp" | "shortcut" | "integration";

const SSO_OPTIONS: { key: SSOType; label: string; icon: React.ReactNode }[] = [
  { key: "feishu", label: "飞书", icon: <Globe className="h-4 w-4" /> },
  { key: "dingtalk", label: "钉钉", icon: <Globe className="h-4 w-4" /> },
  { key: "wecom", label: "企业微信", icon: <Globe className="h-4 w-4" /> },
];

const SHORTCUTS = [
  { name: "代码对话", key: "Ctrl + I", desc: "唤起行间代码编辑对话" },
  { name: "生成注释", key: "Ctrl + Shift + D", desc: "为选中代码生成文档注释" },
  { name: "代码审查", key: "Ctrl + Shift + R", desc: "对当前文件执行 AI 代码审查" },
  { name: "智能补全", key: "Tab", desc: "接受 AI 行内代码补全建议" },
  { name: "打开侧边栏", key: "Ctrl + Shift + L", desc: "打开 Qoder CN 对话面板" },
];

export default function LingmaBind() {
  const [step, setStep] = useState<Step>("select");
  const [edition, setEdition] = useState<Edition>("personal");
  const [enterpriseUrl, setEnterpriseUrl] = useState("");
  const [ssoType, setSsoType] = useState<SSOType>("feishu");
  const [account, setAccount] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [apiKey, setApiKey] = useState("");
  const [modelType, setModelType] = useState("free");
  const [ignoreDirs, setIgnoreDirs] = useState("node_modules, target, dist, .git, build, coverage");
  const [mcpUrl, setMcpUrl] = useState("");
  const [mcpToken, setMcpToken] = useState("");
  const [tab, setTab] = useState<SettingTab>("account");
  const [copied, setCopied] = useState(false);
  const [loginMethod, setLoginMethod] = useState<"password" | "qrcode">("password");
  const [indexing, setIndexing] = useState(false);
  const [indexProgress, setIndexProgress] = useState(0);

  useEffect(() => {
    if (step === "logged-in" && !indexing) {
      setIndexing(true);
      let p = 0;
      const timer = setInterval(() => {
        p += Math.random() * 15;
        if (p >= 100) { p = 100; clearInterval(timer); }
        setIndexProgress(Math.min(p, 100));
      }, 400);
      return () => clearInterval(timer);
    }
  }, [step, indexing]);

  const simulateLogin = () => {
    setStep("logging-in");
    setTimeout(() => setStep("logged-in"), 2500);
  };

  const reset = () => {
    setStep("select");
    setAccount("");
    setPassword("");
    setApiKey("");
    setEnterpriseUrl("");
    setIndexing(false);
    setIndexProgress(0);
    setTab("account");
  };

  const copyMcpJson = () => {
    const json = JSON.stringify({
      mcpServers: {
        "semvis-app": {
          type: "streamable-http",
          url: mcpUrl || "https://your-app.domain.com/mcp/sse",
          headers: { Authorization: mcpToken || "Bearer xxx" }
        }
      }
    }, null, 2);
    navigator.clipboard.writeText(json);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  // ==================== Step 1: Select Edition ====================
  if (step === "select") {
    return (
      <div className="flex h-full flex-col items-center justify-center p-8">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-500/10">
          <Wand2 className="h-8 w-8 text-brand-400" />
        </div>
        <h3 className="mt-5 text-xl font-bold text-text-primary">Qoder CN 助手</h3>
        <p className="mt-2 max-w-md text-center text-sm text-text-secondary">
          阿里云 AI 编程助手，支持行间补全、代码对话、重构、单元测试与 Agent 多文件修改。
        </p>

        <div className="mt-10 grid w-full max-w-lg grid-cols-2 gap-4">
          {/* Personal */}
          <button
            onClick={() => { setEdition("personal"); setStep("login"); }}
            className="group flex flex-col items-center gap-4 rounded-2xl bg-bg-card p-6 ring-1 ring-bg-overlay transition-all hover:ring-brand-500/30 hover:shadow-lg"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/10 transition-colors group-hover:bg-brand-500/20">
              <User className="h-6 w-6 text-brand-400" />
            </div>
            <div className="text-center">
              <div className="text-base font-semibold text-text-primary">个人版</div>
              <div className="mt-1 text-xs text-text-tertiary">阿里云账号 / 扫码登录</div>
            </div>
            <ChevronRight className="h-4 w-4 text-text-tertiary transition-colors group-hover:text-brand-400" />
          </button>

          {/* Enterprise */}
          <button
            onClick={() => { setEdition("enterprise"); setStep("login"); }}
            className="group flex flex-col items-center gap-4 rounded-2xl bg-bg-card p-6 ring-1 ring-bg-overlay transition-all hover:ring-success-500/30 hover:shadow-lg"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success-500/10 transition-colors group-hover:bg-success-500/20">
              <Building2 className="h-6 w-6 text-success-400" />
            </div>
            <div className="text-center">
              <div className="text-base font-semibold text-text-primary">企业版</div>
              <div className="mt-1 text-xs text-text-tertiary">SSO 免密 / 专属地址</div>
            </div>
            <ChevronRight className="h-4 w-4 text-text-tertiary transition-colors group-hover:text-success-400" />
          </button>
        </div>

        <div className="mt-6 flex items-center gap-2 rounded-lg bg-bg-card px-4 py-2.5 ring-1 ring-bg-overlay">
          <Info className="h-4 w-4 text-text-tertiary" />
          <span className="text-xs text-text-tertiary">
            企业版支持私有模型、私有插件市场、LDAP/SSO 与数据回流集成
          </span>
        </div>
      </div>
    );
  }

  // ==================== Step 2: Login ====================
  if (step === "login") {
    const isEnterprise = edition === "enterprise";
    return (
      <div className="flex h-full flex-col items-center justify-center p-8">
        <button
          onClick={() => setStep("select")}
          className="absolute left-4 top-4 flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs text-text-tertiary transition-colors hover:bg-bg-card hover:text-text-secondary"
        >
          <ArrowRight className="h-3.5 w-3.5 rotate-180" />
          返回版本选择
        </button>

        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-500/10">
          {isEnterprise
            ? <Building2 className="h-7 w-7 text-success-400" />
            : <User className="h-7 w-7 text-brand-400" />}
        </div>
        <h3 className="mt-4 text-lg font-bold text-text-primary">
          {isEnterprise ? "企业版登录" : "个人版登录"}
        </h3>
        <p className="mt-1 text-xs text-text-tertiary">
          {isEnterprise ? "配置企业专属地址后通过 SSO 登录" : "使用阿里云账号或扫码登录"}
        </p>

        <div className="mt-8 w-full max-w-sm space-y-4">
          {isEnterprise && (
            <>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-text-secondary">企业专属地址</label>
                <input
                  value={enterpriseUrl}
                  onChange={(e) => setEnterpriseUrl(e.target.value)}
                  placeholder="https://your-company.lingma.aliyun.com"
                  className="w-full rounded-lg bg-bg-deepest px-3.5 py-2.5 text-sm text-text-primary outline-none ring-1 ring-bg-overlay transition-shadow focus:ring-brand-500/30"
                />
                <p className="mt-1 text-[11px] text-text-tertiary">企业管理员分配的专属访问地址</p>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-text-secondary">SSO 登录方式</label>
                <div className="flex gap-2">
                  {SSO_OPTIONS.map((s) => (
                    <button
                      key={s.key}
                      onClick={() => setSsoType(s.key)}
                      className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2.5 text-xs font-medium transition-all ${
                        ssoType === s.key
                          ? "bg-brand-500/10 text-brand-400 ring-1 ring-brand-500/30"
                          : "bg-bg-deepest text-text-tertiary ring-1 ring-bg-overlay hover:text-text-secondary"
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-lg bg-success-500/5 p-3 ring-1 ring-success-500/20">
                <div className="flex items-start gap-2">
                  <Shield className="mt-0.5 h-4 w-4 shrink-0 text-success-400" />
                  <div className="text-xs text-text-secondary">
                    <div className="font-medium text-success-400">企业版特权</div>
                    <div className="mt-1 text-[11px] text-text-tertiary">
                      专属模型 · 私有插件市场 · LDAP/SSO 免密 · 数据回流 · 私有模型对接
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {!isEnterprise && (
            <>
              <div className="flex gap-1 rounded-lg bg-bg-deepest p-1 ring-1 ring-bg-overlay">
                <button
                  onClick={() => setLoginMethod("password")}
                  className={`flex-1 rounded-md py-1.5 text-xs font-medium transition-colors ${loginMethod === "password" ? "bg-bg-card text-text-primary shadow-sm" : "text-text-tertiary hover:text-text-secondary"}`}
                >
                  账号密码
                </button>
                <button
                  onClick={() => setLoginMethod("qrcode")}
                  className={`flex-1 rounded-md py-1.5 text-xs font-medium transition-colors ${loginMethod === "qrcode" ? "bg-bg-card text-text-primary shadow-sm" : "text-text-tertiary hover:text-text-secondary"}`}
                >
                  扫码登录
                </button>
              </div>

              {loginMethod === "password" ? (
                <>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-text-secondary">阿里云账号</label>
                    <input
                      value={account}
                      onChange={(e) => setAccount(e.target.value)}
                      placeholder="手机号 / 邮箱"
                      className="w-full rounded-lg bg-bg-deepest px-3.5 py-2.5 text-sm text-text-primary outline-none ring-1 ring-bg-overlay transition-shadow focus:ring-brand-500/30"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-text-secondary">密码</label>
                    <div className="relative">
                      <input
                        type={showPwd ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="登录密码"
                        className="w-full rounded-lg bg-bg-deepest px-3.5 py-2.5 pr-10 text-sm text-text-primary outline-none ring-1 ring-bg-overlay transition-shadow focus:ring-brand-500/30"
                      />
                      <button
                        onClick={() => setShowPwd(!showPwd)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-text-tertiary hover:text-text-secondary"
                      >
                        {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center gap-3 rounded-xl bg-bg-card p-6 ring-1 ring-bg-overlay">
                  <div className="flex h-36 w-36 items-center justify-center rounded-lg bg-white">
                    <QrCode className="h-28 w-28 text-black" />
                  </div>
                  <p className="text-xs text-text-secondary">请使用阿里云 App 扫码登录</p>
                </div>
              )}
            </>
          )}

          <button
            onClick={simulateLogin}
            disabled={isEnterprise ? !enterpriseUrl.trim() : loginMethod === "password" ? !account.trim() : false}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-500 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-600 disabled:opacity-50"
          >
            {isEnterprise ? (
              <>通过 {SSO_OPTIONS.find((s) => s.key === ssoType)?.label} SSO 登录</>
            ) : loginMethod === "qrcode" ? (
              <>我已扫码完成</>
            ) : (
              <>阿里云账号登录</>
            )}
          </button>
        </div>
      </div>
    );
  }

  // ==================== Step 2.5: Logging In ====================
  if (step === "logging-in") {
    return (
      <div className="flex h-full flex-col items-center justify-center p-8">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-500/10">
          <Loader2 className="h-7 w-7 animate-spin text-brand-400" />
        </div>
        <h3 className="mt-5 text-lg font-bold text-text-primary">正在连接 Qoder CN...</h3>
        <div className="mt-3 w-48">
          <div className="h-1 overflow-hidden rounded-full bg-bg-overlay">
            <div className="h-full animate-[loading_2s_ease-in-out_infinite] rounded-full bg-brand-500" style={{ width: "60%" }} />
          </div>
        </div>
        <p className="mt-3 text-xs text-text-tertiary">
          {edition === "enterprise" ? `正在连接企业专属地址: ${enterpriseUrl}` : "正在验证阿里云账号身份..."}
        </p>
      </div>
    );
  }

  // ==================== Step 3: Logged In Dashboard ====================
  return (
    <div className="flex h-full">
      {/* Sidebar */}
      <div className="flex w-52 flex-col border-r border-bg-overlay bg-bg-deepest/50">
        <div className="flex items-center gap-3 border-b border-bg-overlay px-4 py-3.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500/10">
            {edition === "enterprise" ? <Building2 className="h-5 w-5 text-success-400" /> : <User className="h-5 w-5 text-brand-400" />}
          </div>
          <div className="min-w-0">
            <div className="truncate text-xs font-semibold text-text-primary">
              {edition === "enterprise" ? "企业版" : "个人版"}
            </div>
            <div className="truncate text-[10px] text-text-tertiary">
              {account || "admin@aliyun.com"}
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-0.5 p-2">
          <SidebarItem tab="account" label="账户信息" icon={<User className="h-4 w-4" />} active={tab} onClick={setTab} />
          <SidebarItem tab="model" label="模型与密钥" icon={<KeyRound className="h-4 w-4" />} active={tab} onClick={setTab} />
          <SidebarItem tab="index" label="项目索引" icon={<FolderOpen className="h-4 w-4" />} active={tab} onClick={setTab} />
          <SidebarItem tab="mcp" label="MCP 连接器" icon={<Link2 className="h-4 w-4" />} active={tab} onClick={setTab} badge="推荐" />
          <SidebarItem tab="shortcut" label="快捷键" icon={<Keyboard className="h-4 w-4" />} active={tab} onClick={setTab} />
          <SidebarItem tab="integration" label="集成状态" icon={<Zap className="h-4 w-4" />} active={tab} onClick={setTab} />
        </nav>

        <div className="border-t border-bg-overlay p-2">
          <button
            onClick={reset}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs text-text-tertiary transition-colors hover:bg-danger-500/10 hover:text-danger-400"
          >
            <LogOut className="h-3.5 w-3.5" />
            退出登录
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="mx-auto max-w-2xl space-y-5">
          {tab === "account" && (
            <>
              <SectionTitle icon={<User className="h-4 w-4" />} title="账户信息" />
              <Card>
                <div className="flex items-center gap-4">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${edition === "enterprise" ? "bg-success-500/10" : "bg-brand-500/10"}`}>
                    {edition === "enterprise" ? <Building2 className="h-6 w-6 text-success-400" /> : <User className="h-6 w-6 text-brand-400" />}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-text-primary">{edition === "enterprise" ? "企业版已激活" : "个人版已激活"}</div>
                    <div className="mt-0.5 text-xs text-text-secondary">{account || "admin@aliyun.com"}</div>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-full bg-success-500/10 px-2.5 py-1 text-[11px] font-medium text-success-400">
                    <Check className="h-3 w-3" />
                    已登录
                  </div>
                </div>
                {edition === "enterprise" && (
                  <div className="mt-4 rounded-lg bg-bg-deepest px-3 py-2.5 ring-1 ring-bg-overlay">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-text-secondary">企业专属地址</span>
                      <span className="text-xs font-mono text-brand-400">{enterpriseUrl}</span>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-xs text-text-secondary">SSO 方式</span>
                      <span className="text-xs text-text-secondary">{SSO_OPTIONS.find(s => s.key === ssoType)?.label}</span>
                    </div>
                  </div>
                )}
              </Card>
            </>
          )}

          {tab === "model" && (
            <>
              <SectionTitle icon={<KeyRound className="h-4 w-4" />} title="模型与密钥" />
              <Card>
                <div className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-text-secondary">API Key</label>
                    <div className="relative">
                      <input
                        value={apiKey}
                        onChange={(e) => setApiKey(e.target.value)}
                        placeholder="sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                        className="w-full rounded-lg bg-bg-deepest px-3.5 py-2.5 font-mono text-xs text-text-primary outline-none ring-1 ring-bg-overlay transition-shadow focus:ring-brand-500/30"
                      />
                      {apiKey && (
                        <button className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-brand-400 hover:text-brand-300">
                          验证
                        </button>
                      )}
                    </div>
                    <p className="mt-1 text-[11px] text-text-tertiary">在阿里云控制台获取灵码 API Key，用于切换至企业专属模型</p>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-text-secondary">模型版本</label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { key: "free", label: "免费版", desc: "基础能力" },
                        { key: "pro", label: "专业版", desc: "更强模型" },
                        ...(edition === "enterprise" ? [{ key: "private", label: "企业专属", desc: "私有部署" }] : []),
                      ].map((m) => (
                        <button
                          key={m.key}
                          onClick={() => setModelType(m.key)}
                          className={`flex flex-col items-center gap-1 rounded-xl p-3 text-center transition-all ${
                            modelType === m.key
                              ? m.key === "private" ? "bg-success-500/10 ring-1 ring-success-500/30" : "bg-brand-500/10 ring-1 ring-brand-500/30"
                              : "bg-bg-deepest ring-1 ring-bg-overlay hover:ring-bg-overlay/80"
                          }`}
                        >
                          <span className={`text-xs font-semibold ${modelType === m.key ? (m.key === "private" ? "text-success-400" : "text-brand-400") : "text-text-secondary"}`}>
                            {m.label}
                          </span>
                          <span className="text-[10px] text-text-tertiary">{m.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </>
          )}

          {tab === "index" && (
            <>
              <SectionTitle icon={<FolderOpen className="h-4 w-4" />} title="项目索引配置" />
              <Card>
                <div className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-text-secondary">忽略目录</label>
                    <textarea
                      value={ignoreDirs}
                      onChange={(e) => setIgnoreDirs(e.target.value)}
                      className="w-full resize-none rounded-lg bg-bg-deepest px-3.5 py-2.5 font-mono text-xs text-text-primary outline-none ring-1 ring-bg-overlay transition-shadow focus:ring-brand-500/30"
                      rows={3}
                    />
                    <p className="mt-1 text-[11px] text-text-tertiary">控制索引范围，排除无需分析的目录以加速代码补全与问答响应</p>
                  </div>

                  <div className="rounded-lg bg-bg-deepest p-3 ring-1 ring-bg-overlay">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <RefreshCw className={`h-4 w-4 text-brand-400 ${indexing && indexProgress < 100 ? "animate-spin" : ""}`} />
                        <span className="text-xs font-medium text-text-secondary">索引状态</span>
                      </div>
                      <span className="text-[11px] text-text-tertiary">
                        {indexProgress >= 100 ? "已完成" : `正在索引 ${Math.round(indexProgress)}%`}
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-bg-overlay">
                      <div
                        className="h-full rounded-full bg-brand-500 transition-all duration-300"
                        style={{ width: `${indexProgress}%` }}
                      />
                    </div>
                    <p className="mt-2 text-[11px] text-text-tertiary">
                      自动扫描项目文件，构建代码知识库以支持行间补全与代码问答
                    </p>
                  </div>
                </div>
              </Card>
            </>
          )}

          {tab === "mcp" && (
            <>
              <SectionTitle icon={<Link2 className="h-4 w-4" />} title="MCP 连接器" />
              <Card>
                <div className="mb-3 flex items-center gap-2">
                  <span className="rounded bg-brand-500/10 px-1.5 py-0.5 text-[10px] font-medium text-brand-400">推荐</span>
                  <span className="text-[11px] text-text-tertiary">将 SemVis-UI 作为 MCP 服务接入 Qoder CN</span>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-text-secondary">MCP 服务地址</label>
                    <input
                      value={mcpUrl}
                      onChange={(e) => setMcpUrl(e.target.value)}
                      placeholder="https://your-app.domain.com/mcp/sse"
                      className="w-full rounded-lg bg-bg-deepest px-3.5 py-2.5 text-sm text-text-primary outline-none ring-1 ring-bg-overlay transition-shadow focus:ring-brand-500/30"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-text-secondary">鉴权 Token</label>
                    <input
                      value={mcpToken}
                      onChange={(e) => setMcpToken(e.target.value)}
                      placeholder="Bearer 企业统一鉴权token"
                      className="w-full rounded-lg bg-bg-deepest px-3.5 py-2.5 font-mono text-xs text-text-primary outline-none ring-1 ring-bg-overlay transition-shadow focus:ring-brand-500/30"
                    />
                  </div>

                  <div className="rounded-lg bg-bg-deepest p-3 ring-1 ring-bg-overlay">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-xs font-medium text-text-secondary">配置预览</span>
                      <button
                        onClick={copyMcpJson}
                        className="flex items-center gap-1 text-[11px] text-brand-400 hover:text-brand-300"
                      >
                        {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                        {copied ? "已复制" : "复制 JSON"}
                      </button>
                    </div>
                    <pre className="overflow-x-auto rounded-md bg-bg-deepest p-2.5 font-mono text-[11px] leading-relaxed text-text-tertiary">
{`{
  "mcpServers": {
    "semvis-app": {
      "type": "streamable-http",
      "url": "${mcpUrl || "https://your-app.domain.com/mcp/sse"}",
      "headers": {
        "Authorization": "${mcpToken || "Bearer xxx"}"
      }
    }
  }
}`}
                    </pre>
                  </div>

                  <div className="rounded-lg bg-brand-500/5 p-3 ring-1 ring-brand-500/20">
                    <div className="flex items-start gap-2">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                      <div className="text-[11px] text-text-secondary">
                        在 VS Code / IDEA 的 Qoder 侧边栏 → 设置 → 连接器与 MCP → 添加 MCP 服务器，粘贴上述配置即可让 AI 调用 SemVis-UI 的接口。
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </>
          )}

          {tab === "shortcut" && (
            <>
              <SectionTitle icon={<Keyboard className="h-4 w-4" />} title="快捷键" />
              <Card>
                <div className="space-y-2">
                  {SHORTCUTS.map((s) => (
                    <div key={s.name} className="flex items-center justify-between rounded-lg bg-bg-deepest px-3.5 py-2.5 ring-1 ring-bg-overlay">
                      <div>
                        <div className="text-xs font-medium text-text-secondary">{s.name}</div>
                        <div className="text-[11px] text-text-tertiary">{s.desc}</div>
                      </div>
                      <kbd className="shrink-0 rounded-md bg-bg-overlay px-2 py-1 font-mono text-[11px] text-text-tertiary">
                        {s.key}
                      </kbd>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-[11px] text-text-tertiary">
                  快捷键可在 IDE 设置中自定义。当前为 VS Code 默认绑定，IDEA 可能略有不同。
                </p>
              </Card>
            </>
          )}

          {tab === "integration" && (
            <>
              <SectionTitle icon={<Zap className="h-4 w-4" />} title="集成状态" />
              <Card>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-success-500/10">
                    <Check className="h-5 w-5 text-success-400" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-success-400">集成就绪</div>
                    <div className="text-xs text-text-secondary">
                      AI 辅助编码、行间补全、代码对话、重构、单元测试、Agent 多文件修改全部可用
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  <StatusItem icon={<Code className="h-3.5 w-3.5" />} label="行间补全" status="ok" />
                  <StatusItem icon={<MessageSquare className="h-3.5 w-3.5" />} label="代码对话" status="ok" />
                  <StatusItem icon={<FileCode className="h-3.5 w-3.5" />} label="重构建议" status="ok" />
                  <StatusItem icon={<BookOpen className="h-3.5 w-3.5" />} label="单元测试" status="ok" />
                  <StatusItem icon={<Server className="h-3.5 w-3.5" />} label="MCP 连接器" status={mcpUrl ? "ok" : "warn"} />
                  <StatusItem icon={<RefreshCw className="h-3.5 w-3.5" />} label="项目索引" status={indexProgress >= 100 ? "ok" : "pending"} />
                </div>

                {edition === "enterprise" && (
                  <div className="mt-4 rounded-lg bg-success-500/5 p-3 ring-1 ring-success-500/20">
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-success-400" />
                      <span className="text-xs font-medium text-success-400">企业数据回流已启用</span>
                    </div>
                    <p className="mt-1 text-[11px] text-text-secondary">
                      AI 具备完整业务感知，可调用内部接口、查询业务数据、提交工单、读写业务库。
                    </p>
                  </div>
                )}
              </Card>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function SidebarItem({ tab, label, icon, active, onClick, badge }: {
  tab: SettingTab; label: string; icon: React.ReactNode; active: SettingTab; onClick: (t: SettingTab) => void; badge?: string;
}) {
  const isActive = active === tab;
  return (
    <button
      onClick={() => onClick(tab)}
      className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs transition-colors ${
        isActive ? "bg-brand-500/10 font-medium text-brand-400" : "text-text-tertiary hover:bg-bg-card hover:text-text-secondary"
      }`}
    >
      <div className="flex items-center gap-2.5">
        {icon}
        {label}
      </div>
      {badge && <span className="rounded bg-brand-500/10 px-1 py-0.5 text-[9px] text-brand-400">{badge}</span>}
    </button>
  );
}

function SectionTitle({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-brand-400">{icon}</span>
      <h3 className="text-sm font-bold text-text-primary">{title}</h3>
    </div>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xl bg-bg-card p-5 ring-1 ring-bg-overlay">
      {children}
    </div>
  );
}

function StatusItem({ icon, label, status }: { icon: React.ReactNode; label: string; status: "ok" | "warn" | "pending" }) {
  const styles = {
    ok: "bg-success-500/10 text-success-400 ring-success-500/20",
    warn: "bg-warning-500/10 text-warning-400 ring-warning-500/20",
    pending: "bg-brand-500/10 text-brand-400 ring-brand-500/20",
  };
  return (
    <div className={`flex items-center gap-2 rounded-lg px-3 py-2 ring-1 ${styles[status]}`}>
      {icon}
      <span className="text-[11px] font-medium">{label}</span>
      {status === "ok" && <Check className="ml-auto h-3 w-3" />}
      {status === "warn" && <AlertCircle className="ml-auto h-3 w-3" />}
      {status === "pending" && <Loader2 className="ml-auto h-3 w-3 animate-spin" />}
    </div>
  );
}
