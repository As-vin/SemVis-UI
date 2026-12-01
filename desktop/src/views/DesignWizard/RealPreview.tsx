import { DesignConfig } from "./types";
import { UIStyle, COLOR_PALETTES, FONT_PAIRINGS } from "../../services/design-specs";

interface RealPreviewProps {
  config: DesignConfig;
  style?: UIStyle;
}

function getContentCategory(contentType: string): string {
  const formKeys = ["form", "single-form", "multi-form", "step-form", "chat-form", "conditional-form", "upload-form"];
  const listKeys = ["list", "card-list", "media-list", "compact-list", "tree-list", "timeline-list", "waterfall"];
  const tableKeys = ["table", "tree-table", "virtual-table"];
  const modalKeys = ["modal", "alert-modal", "drawer", "bottom-sheet"];
  const navKeys = ["top-nav", "side-nav", "breadcrumb", "tabs", "steps", "pagination", "dropdown-menu"];
  if (formKeys.includes(contentType)) return "form";
  if (listKeys.includes(contentType)) return "list";
  if (tableKeys.includes(contentType)) return "table";
  if (modalKeys.includes(contentType)) return "modal";
  if (navKeys.includes(contentType)) return "nav";
  return "other";
}

function getFormTitle(contentType: string): string {
  const map: Record<string, string> = {
    form: "表单填写", login: "用户登录", register: "用户注册", "reset-password": "找回密码",
    profile: "个人资料", settings: "系统设置", messages: "发送消息", notifications: "通知设置",
    "search-page": "高级搜索", "single-form": "单列表单", "multi-form": "多列表单",
    "step-form": "分步表单", "chat-form": "对话表单", "conditional-form": "条件表单", "upload-form": "文件上传",
  };
  return map[contentType] || "表单";
}

function getFormDesc(contentType: string): string {
  const map: Record<string, string> = {
    form: "请填写以下信息", login: "请输入账号密码", register: "请填写以下信息完成账号注册",
    "reset-password": "验证身份后重置密码", profile: "编辑您的个人资料", settings: "配置系统偏好",
  };
  return map[contentType] || "请填写以下信息";
}

export default function RealPreview({ config, style }: RealPreviewProps) {
  const radius = config.cornerType === "square" ? 0 : config.cornerRadius;
  const spacingMap = { compact: 8, normal: 16, loose: 24 };
  const sp = spacingMap[config.spacing] || 16;
  const accent = style?.previewAccent || "#6366f1";

  const fontPairing = FONT_PAIRINGS.find((f) => f.id === config.font);
  const fontFamily = fontPairing
    ? `"${fontPairing.headingFont}", "${fontPairing.bodyFont}", sans-serif`
    : "system-ui, -apple-system, sans-serif";

  const palette = COLOR_PALETTES.find((p) => p.id === config.palette);
  const tc = palette
    ? {
        text: palette.foreground,
        muted: palette.mutedForeground,
        border: palette.border,
        bg: palette.background,
      }
    : { text: "#1f2937", muted: "#4b5563", border: "#d1d5db", bg: "#f9fafb" };

  const isDark = config.palette === "gaming" || config.style === "pure-black" || config.style === "cyberpunk";
  const textColor = isDark ? "#f3f4f6" : tc.text;
  const mutedColor = isDark ? "#9ca3af" : tc.muted;
  const borderColor = isDark ? "#374151" : tc.border;
  const bgColor = isDark ? "#111827" : tc.bg;

  const containerStyle: React.CSSProperties = {
    fontFamily,
    borderRadius: radius,
    background: bgColor,
    color: textColor,
    border: config.style === "brutalism" ? "3px solid " + textColor : `1px solid ${borderColor}`,
    boxShadow: config.style === "neumorphism"
      ? "8px 8px 16px #d1d9e6, -8px -8px 16px #ffffff"
      : config.style === "brutalism"
      ? "4px 4px 0 " + textColor
      : config.effects.includes("hover-glow")
      ? `0 0 20px ${accent}20`
      : "0 2px 8px rgba(0,0,0,0.06)",
    overflow: "hidden",
    height: "100%",
    minHeight: 280,
    display: "flex",
    flexDirection: "column",
  };

  const cardStyle: React.CSSProperties = {
    borderRadius: Math.max(0, radius - 2),
    background: isDark ? "#1f2937" : "#ffffff",
    border: `1px solid ${borderColor}`,
    padding: sp,
    color: textColor,
  };

  const btnPrimary: React.CSSProperties = {
    borderRadius: Math.max(0, radius - 2),
    background: accent,
    color: "#fff",
    padding: "6px 14px",
    fontSize: 12,
    fontWeight: 600,
    border: "none",
    cursor: "pointer",
    fontFamily,
  };

  const btnSecondary: React.CSSProperties = {
    borderRadius: Math.max(0, radius - 2),
    background: "transparent",
    color: mutedColor,
    padding: "6px 14px",
    fontSize: 12,
    border: `1px solid ${borderColor}`,
    cursor: "pointer",
    fontFamily,
  };

  const inputStyle: React.CSSProperties = {
    borderRadius: Math.max(0, radius - 4),
    border: `1px solid ${borderColor}`,
    background: isDark ? "#111827" : "#ffffff",
    color: textColor,
    padding: "6px 10px",
    fontSize: 12,
    outline: "none",
    width: "100%",
    fontFamily,
  };

  const labelStyle: React.CSSProperties = {
    fontSize: 11,
    fontWeight: 600,
    color: mutedColor,
    marginBottom: 4,
    fontFamily,
  };

  const titleStyle: React.CSSProperties = {
    fontSize: fontPairing?.category?.includes("窄体") || fontPairing?.category?.includes("手写") ? 20 : 16,
    fontWeight: 700,
    color: textColor,
    marginBottom: 4,
    fontFamily,
  };

  const hasComp = (k: string) => config.components.includes(k);

  const renderNav = () => (
    <div style={{ display: "flex", alignItems: "center", gap: sp / 2, padding: `${sp / 2}px ${sp}px`, borderBottom: `1px solid ${borderColor}` }}>
      <div style={{ width: 20, height: 20, borderRadius: radius / 2, background: accent, opacity: 0.8 }} />
      <div style={{ fontSize: 12, fontWeight: 700, flex: 1, fontFamily }}>Brand</div>
      {hasComp("tabs") && (
        <div style={{ display: "flex", gap: 8 }}>
          {["首页", "产品", "关于"].map((t) => (
            <span key={t} style={{ fontSize: 11, color: mutedColor, fontFamily }}>{t}</span>
          ))}
        </div>
      )}
    </div>
  );

  const renderSidebar = () => (
    <div style={{ width: 120, borderRight: `1px solid ${borderColor}`, padding: sp, display: "flex", flexDirection: "column", gap: sp / 2 }}>
      {["仪表盘", "用户管理", "设置"].map((t) => (
        <div key={t} style={{ fontSize: 11, color: mutedColor, padding: "4px 8px", borderRadius: Math.max(0, radius - 4), fontFamily }}>{t}</div>
      ))}
    </div>
  );

  const renderForm = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: sp }}>
      {hasComp("title") && (
        <div>
          <div style={titleStyle}>{getFormTitle(config.contentType)}</div>
          <div style={{ fontSize: 11, color: mutedColor, fontFamily }}>{getFormDesc(config.contentType)}</div>
        </div>
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: sp * 0.75 }}>
        {hasComp("input") && (
          <>
            <div><div style={labelStyle}>用户名 *</div><input style={inputStyle} placeholder="请输入" readOnly /></div>
            <div><div style={labelStyle}>邮箱 *</div><input style={inputStyle} placeholder="example@mail.com" readOnly /></div>
          </>
        )}
        {hasComp("select") && (
          <div><div style={labelStyle}>角色</div>
            <div style={{ ...inputStyle, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span>管理员</span><span style={{ fontSize: 10 }}>▼</span>
            </div>
          </div>
        )}
        {hasComp("checkbox") && (
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: mutedColor, fontFamily }}>
            <div style={{ width: 14, height: 14, borderRadius: 3, border: `1px solid ${accent}`, background: accent }} />
            同意服务条款
          </div>
        )}
        {hasComp("radio") && (
          <div style={{ display: "flex", gap: 12, fontSize: 11, color: mutedColor, fontFamily }}>
            {["男", "女"].map((g) => (
              <div key={g} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <div style={{ width: 12, height: 12, borderRadius: 6, border: `2px solid ${accent}` }} />{g}
              </div>
            ))}
          </div>
        )}
        {hasComp("switch") && (
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, color: mutedColor, fontFamily }}>
            <div style={{ width: 28, height: 16, borderRadius: 8, background: accent, position: "relative" }}>
              <div style={{ position: "absolute", right: 2, top: 2, width: 12, height: 12, borderRadius: 6, background: "#fff" }} />
            </div>
            启用通知
          </div>
        )}
      </div>
      {hasComp("button") && (
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: sp / 2 }}>
          <button style={btnSecondary}>取消</button>
          <button style={btnPrimary}>确认</button>
        </div>
      )}
    </div>
  );

  const renderList = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: sp * 0.75 }}>
      {hasComp("title") && <div style={titleStyle}>数据列表</div>}
      {[1, 2, 3].map((i) => (
        <div key={i} style={{ ...cardStyle, display: "flex", alignItems: "center", gap: sp / 2, padding: sp * 0.75 }}>
          {hasComp("avatar") && <div style={{ width: 28, height: 28, borderRadius: "50%", background: `${accent}30`, flexShrink: 0 }} />}
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: textColor, fontFamily }}>项目 {i}</div>
            <div style={{ fontSize: 10, color: mutedColor, fontFamily }}>描述文本...</div>
          </div>
          {hasComp("badge") && <span style={{ fontSize: 10, padding: "2px 6px", borderRadius: Math.max(0, radius - 4), background: `${accent}18`, color: accent, fontWeight: 600 }}>进行中</span>}
          {hasComp("button") && <button style={{ ...btnPrimary, padding: "4px 10px", fontSize: 11 }}>查看</button>}
        </div>
      ))}
    </div>
  );

  const renderTable = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: sp * 0.75 }}>
      {hasComp("title") && <div style={titleStyle}>数据表格</div>}
      <div style={{ border: `1px solid ${borderColor}`, borderRadius: Math.max(0, radius - 2), overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 80px", background: isDark ? "#1f2937" : "#f3f4f6", fontSize: 11, fontWeight: 600, color: mutedColor, padding: `${sp * 0.5}px ${sp}px`, fontFamily }}>
          <span>名称</span><span>状态</span><span>操作</span>
        </div>
        {[1, 2, 3].map((i) => (
          <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 1fr 80px", alignItems: "center", padding: `${sp * 0.5}px ${sp}px`, borderTop: `1px solid ${borderColor}`, fontSize: 11, color: textColor, fontFamily }}>
            <span>条目 {i}</span>
            <span style={{ color: accent }}>正常</span>
            {hasComp("button") && <button style={{ ...btnPrimary, padding: "3px 8px", fontSize: 10 }}>编辑</button>}
          </div>
        ))}
      </div>
    </div>
  );

  const renderDashboard = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: sp }}>
      {hasComp("title") && <div style={titleStyle}>数据仪表盘</div>}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: sp }}>
        {["用户数", "订单量", "转化率"].map((t, i) => (
          <div key={t} style={{ ...cardStyle, textAlign: "center" }}>
            <div style={{ fontSize: 10, color: mutedColor, marginBottom: 4, fontFamily }}>{t}</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: accent, fontFamily }}>{[1240, 856, "12.5%"][i]}</div>
          </div>
        ))}
      </div>
      {hasComp("card") && (
        <div style={cardStyle}>
          <div style={{ fontSize: 12, fontWeight: 600, marginBottom: sp / 2, fontFamily }}>趋势概览</div>
          <div style={{ height: 60, background: `${accent}10`, borderRadius: Math.max(0, radius - 4), display: "flex", alignItems: "flex-end", gap: 4, padding: 8 }}>
            {[40, 60, 35, 70, 50, 80, 65].map((h, i) => (
              <div key={i} style={{ flex: 1, height: `${h}%`, background: accent, borderRadius: 2, opacity: 0.7 }} />
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderModal = () => (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flex: 1, padding: sp }}>
      <div style={{ ...cardStyle, width: "100%", maxWidth: 320, boxShadow: `0 20px 40px rgba(0,0,0,${isDark ? 0.4 : 0.15})` }}>
        {hasComp("title") && <div style={{ ...titleStyle, textAlign: "center" }}>确认操作</div>}
        <div style={{ fontSize: 12, color: mutedColor, textAlign: "center", marginBottom: sp, fontFamily }}>您确定要执行此操作吗？此操作不可撤销。</div>
        {hasComp("button") && (
          <div style={{ display: "flex", gap: sp / 2, justifyContent: "center" }}>
            <button style={btnSecondary}>取消</button>
            <button style={btnPrimary}>确认</button>
          </div>
        )}
      </div>
    </div>
  );

  const renderCard = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: sp }}>
      {hasComp("title") && <div style={titleStyle}>卡片展示</div>}
      <div style={{ display: "grid", gridTemplateColumns: config.layout === "grid" ? "repeat(2, 1fr)" : "1fr", gap: sp }}>
        {[1, 2].map((i) => (
          <div key={i} style={cardStyle}>
            <div style={{ height: 60, background: `${accent}15`, borderRadius: Math.max(0, radius - 4), marginBottom: sp / 2 }} />
            <div style={{ fontSize: 13, fontWeight: 600, color: textColor, marginBottom: 4, fontFamily }}>卡片标题 {i}</div>
            <div style={{ fontSize: 11, color: mutedColor, marginBottom: sp / 2, fontFamily }}>这是一段卡片描述文本...</div>
            {hasComp("button") && <button style={{ ...btnPrimary, width: "100%" }}>查看详情</button>}
          </div>
        ))}
      </div>
    </div>
  );

  const renderSteps = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: sp }}>
      {hasComp("title") && <div style={titleStyle}>流程步骤</div>}
      {hasComp("steps") && (
        <div style={{ display: "flex", alignItems: "center", gap: sp / 2 }}>
          {["填写信息", "验证", "完成"].map((s, i) => (
            <div key={s} style={{ display: "flex", alignItems: "center", gap: sp / 3 }}>
              <div style={{ width: 22, height: 22, borderRadius: "50%", background: i === 0 ? accent : borderColor, color: "#fff", fontSize: 10, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontFamily }}>{i + 1}</div>
              <span style={{ fontSize: 10, color: i === 0 ? textColor : mutedColor, fontFamily }}>{s}</span>
              {i < 2 && <div style={{ width: 16, height: 1, background: borderColor }} />}
            </div>
          ))}
        </div>
      )}
      <div style={cardStyle}>{renderForm()}</div>
    </div>
  );

  const renderLanding = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: sp, alignItems: "center", textAlign: "center", padding: sp * 2 }}>
      {hasComp("title") && <div style={{ ...titleStyle, fontSize: 20 }}>产品名称</div>}
      <div style={{ fontSize: 12, color: mutedColor, maxWidth: 280, fontFamily }}>简洁有力的产品描述，让用户快速理解核心价值。</div>
      {hasComp("button") && <button style={{ ...btnPrimary, padding: "10px 28px", fontSize: 13 }}>立即开始</button>}
      {hasComp("card") && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: sp, width: "100%", marginTop: sp }}>
          {["功能一", "功能二", "功能三"].map((f) => (
            <div key={f} style={cardStyle}>
              <div style={{ fontSize: 12, fontWeight: 600, fontFamily }}>{f}</div>
              <div style={{ fontSize: 10, color: mutedColor, fontFamily }}>功能描述</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderAuth = () => (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flex: 1, padding: sp }}>
      <div style={{ ...cardStyle, width: "100%", maxWidth: 280 }}>
        {hasComp("title") && <div style={{ ...titleStyle, textAlign: "center" }}>{config.contentType === "login" ? "欢迎回来" : config.contentType === "register" ? "创建账号" : "找回密码"}</div>}
        <div style={{ display: "flex", flexDirection: "column", gap: sp * 0.75, marginTop: sp / 2 }}>
          {(config.contentType === "register" || config.contentType === "login") && hasComp("input") && (
            <><div><div style={labelStyle}>邮箱</div><input style={inputStyle} placeholder="you@example.com" readOnly /></div></>
          )}
          {hasComp("input") && (
            <><div><div style={labelStyle}>密码</div><input style={inputStyle} type="password" value="••••••••" readOnly /></div></>
          )}
          {config.contentType === "reset-password" && hasComp("input") && (
            <><div><div style={labelStyle}>新密码</div><input style={inputStyle} type="password" value="••••••••" readOnly /></div></>
          )}
          {hasComp("button") && <button style={{ ...btnPrimary, width: "100%", marginTop: 4 }}>{config.contentType === "login" ? "登录" : config.contentType === "register" ? "注册" : "重置密码"}</button>}
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    const cat = getContentCategory(config.contentType);
    if (cat === "form" || config.contentType === "profile" || config.contentType === "settings") return renderForm();
    if (cat === "list") return renderList();
    if (cat === "table") return renderTable();
    if (config.contentType === "dashboard") return renderDashboard();
    if (cat === "modal" || config.contentType === "drawer" || config.contentType === "bottom-sheet") return renderModal();
    if (config.contentType === "card-list" || config.contentType === "component") return renderCard();
    if (config.contentType === "steps" || config.contentType === "step-form") return renderSteps();
    if (config.contentType === "landing") return renderLanding();
    if (config.contentType === "login" || config.contentType === "register" || config.contentType === "reset-password") return renderAuth();
    // default page
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: sp }}>
        {renderNav()}
        <div style={{ padding: sp }}>
          {hasComp("title") && <div style={titleStyle}>页面标题</div>}
          {hasComp("card") && renderCard()}
          {hasComp("table") && renderTable()}
          {hasComp("button") && (
            <div style={{ display: "flex", gap: 8, marginTop: sp / 2 }}>
              <button style={btnPrimary}>主要操作</button>
              <button style={btnSecondary}>次要操作</button>
            </div>
          )}
        </div>
      </div>
    );
  };

  const isSidebarLayout = config.layout === "sidebar";

  return (
    <div style={containerStyle}>
      {!isSidebarLayout && (config.contentType === "page" || config.contentType === "landing" || getContentCategory(config.contentType) === "nav") && renderNav()}
      <div style={{ display: "flex", flex: 1, overflow: "auto" }}>
        {isSidebarLayout && renderSidebar()}
        <div style={{ flex: 1, padding: sp, overflow: "auto" }}>
          {renderContent()}
        </div>
      </div>
    </div>
  );
}
