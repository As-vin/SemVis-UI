import { useEffect, useState } from "react";
import { dbQuery } from "./services/desktop-api";
import {
  Home,
  Search,
  Sparkles,
  Palette,
  Wand2,
  Puzzle,
  Plug,
  Settings,
  Globe,
} from "lucide-react";
import SplashScreen from "./views/SplashScreen";
import TermSearch from "./views/TermSearch";
import DesignWizard from "./views/DesignWizard";
import SemanticReplace from "./views/SemanticReplace";
import TemplateGallery from "./views/TemplateGallery";
import ResourceNav from "./views/ResourceNav";
import CreativeWorkshop from "./views/CreativeWorkshop";
import AIDesign from "./views/AIDesign";
import AIDesignLibrary from "./views/AIDesignLibrary";
import PluginMarket from "./views/PluginMarket";
import SettingsPanel from "./components/SettingsPanel";
import { DialogProvider } from "./components/DialogProvider";
import { initTheme } from "./hooks/useThemeStyle";

type View =
  | "splash"
  | "search"
  | "design"
  | "replace"
  | "creative"
  | "template"
  | "resource-nav"
  | "ai-design"
  | "ai-design-library"
  | "plugin";

const NAV_ITEMS: {
  id: View;
  label: string;
  icon: React.ReactNode;
  section?: "main" | "secondary";
}[] = [
  { id: "splash", label: "首页", icon: <Home />, section: "main" },
  { id: "design", label: "设计向导", icon: <Palette />, section: "main" },
  { id: "ai-design", label: "AI设计", icon: <Wand2 />, section: "main" },
  { id: "search", label: "专业术语", icon: <Search />, section: "main" },
  { id: "replace", label: "语义替换", icon: <Sparkles />, section: "main" },
  { id: "resource-nav", label: "资源导航", icon: <Globe />, section: "secondary" },
  { id: "creative", label: "组件库", icon: <Puzzle />, section: "secondary" },
  { id: "plugin", label: "插件", icon: <Plug />, section: "secondary" },
];

function App() {
  const [ready, setReady] = useState(false);
  const [currentView, setCurrentView] = useState<View>("splash");
  const [settingsOpen, setSettingsOpen] = useState(false);
  useEffect(() => {
    initTheme();
    dbQuery("SELECT name FROM sqlite_master WHERE type='table'")
      .then(() => setReady(true))
      .catch((err) => console.error("Database connection failed:", err));
  }, []);

  // Auto resize font when window is maximized/restored
  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    const handleResize = () => {
      clearTimeout(timeout);
      timeout = setTimeout(async () => {
        try {
          const saved = localStorage.getItem("semvis_font_settings");
          if (!saved) return;
          const parsed = JSON.parse(saved);
          if (!parsed.autoResizeFont) return;

          let isMax = false;
          try {
            const { getCurrentWindow } = await import("@tauri-apps/api/window");
            isMax = await getCurrentWindow().isMaximized();
          } catch {
            isMax = window.innerWidth >= screen.availWidth - 10 && window.innerHeight >= screen.availHeight - 10;
          }

          const targetSize = isMax
            ? (parsed.maximizedFontSize || 20)
            : (parsed.normalFontSize || 16);
          if (parsed.fontSize !== targetSize) {
            parsed.fontSize = targetSize;
            localStorage.setItem("semvis_font_settings", JSON.stringify(parsed));
            document.documentElement.style.setProperty("--app-font-size", `${targetSize}px`);
            window.dispatchEvent(new CustomEvent("semvis-font-changed", { detail: { fontSize: targetSize } }));
          }
        } catch {
          /* ignore */
        }
      }, 200);
    };

    window.addEventListener("resize", handleResize);
    handleResize();
    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(timeout);
    };
  }, []);

  // 监听设计向导传来的配置，自动切换到AI设计
  useEffect(() => {
    const handler = () => {
      setCurrentView("ai-design");
    };
    window.addEventListener("semvis-wizard-to-ai", handler);
    return () => window.removeEventListener("semvis-wizard-to-ai", handler);
  }, []);

  if (!ready) {
    return (
      <div className="flex h-screen items-center justify-center bg-bg-deepest">
        <div className="flex flex-col items-center gap-4">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
          <span className="text-text-secondary text-sm">正在初始化数据库...</span>
        </div>
      </div>
    );
  }

  const handleEnter = (view: Exclude<View, "splash">) => {
    setCurrentView(view);
  };

  const handleNav = (view: View) => {
    setCurrentView(view);
  };

  const renderContent = () => {
    switch (currentView) {
      case "splash":
        return <SplashScreen onEnter={handleEnter} />;
      case "search":
        return <TermSearch />;
      case "design":
        return <DesignWizard />;
      case "replace":
        return <SemanticReplace />;
      case "creative":
        return <CreativeWorkshop />;
      case "template":
        return <TemplateGallery onBack={() => setCurrentView("resource-nav")} />;
      case "resource-nav":
        return <ResourceNav onOpenTemplateGallery={() => setCurrentView("template")} onOpenAIDesignLibrary={() => setCurrentView("ai-design-library")} />;
      case "ai-design":
        return <AIDesign />;
      case "ai-design-library":
        return <AIDesignLibrary onBack={() => setCurrentView("resource-nav")} />;
      case "plugin":
        return <PluginMarket />;
      default:
        return <SplashScreen onEnter={handleEnter} />;
    }
  };

  const mainNav = NAV_ITEMS.filter((n) => n.section === "main" && n.id !== "splash");
  const secondaryNav = NAV_ITEMS.filter((n) => n.section === "secondary");

  return (
    <DialogProvider>
    <div className="flex h-screen flex-col bg-bg-deepest">
      <header className="flex h-[44px] items-center justify-between border-b border-bg-overlay px-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-brand-400" />
          <span className="art-font text-sm font-semibold tracking-tight">
            <span className="theme-title-prefix">语义</span>
            <span className="theme-title-accent">视觉</span>
            <span className="theme-title-prefix"> UI</span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSettingsOpen(true)}
            className="flex h-7 w-7 items-center justify-center rounded-md text-text-tertiary transition-colors hover:bg-bg-card hover:text-text-secondary"
            title="设置"
          >
            <Settings className="h-4 w-4" />
          </button>
          <span className="rounded-full bg-bg-card px-2.5 py-0.5 text-[11px] text-text-tertiary ring-1 ring-bg-overlay">
            v2.0.0
          </span>
        </div>
      </header>

      <main className="flex flex-1 overflow-hidden">
        <nav className="flex w-[72px] shrink-0 flex-col items-center gap-2 overflow-y-auto border-r border-bg-overlay bg-bg-primary py-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <MenuButton
            icon={<Home className="h-[18px] w-[18px]" />}
            label="首页"
            active={currentView === "splash"}
            onClick={() => handleNav("splash")}
          />

          <div className="my-1 h-px w-10 bg-bg-overlay" />

          {mainNav.map((item) => (
            <MenuButton
              key={item.id}
              icon={item.icon}
              label={item.label}
              active={currentView === item.id}
              onClick={() => handleNav(item.id)}
            />
          ))}

          <div className="my-1 h-px w-10 bg-bg-overlay" />

          {secondaryNav.map((item) => (
            <MenuButton
              key={item.id}
              icon={item.icon}
              label={item.label}
              active={currentView === item.id}
              onClick={() => handleNav(item.id)}
            />
          ))}
        </nav>

        <div className="flex flex-1 flex-col overflow-hidden">
          {renderContent()}
        </div>
      </main>

      <footer className="flex h-[28px] items-center justify-between border-t border-bg-overlay bg-bg-primary px-4 text-[11px] text-text-tertiary">
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-success-500" />
          SQLite 已连接
        </span>
        <span>桌面端模式</span>
      </footer>

      <SettingsPanel open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </div>
    </DialogProvider>
  );
}

function MenuButton({
  icon,
  label,
  active = false,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`group flex w-[60px] flex-col items-center gap-1 rounded-xl py-2.5 transition-all duration-200 ${
        active
          ? "bg-brand-500/15 text-brand-400 shadow-sm shadow-brand-500/10"
          : "text-text-tertiary hover:bg-bg-card hover:text-text-secondary"
      }`}
      title={label}
    >
      <div
        className={`transition-transform duration-200 group-hover:scale-110 ${
          active ? "scale-110" : ""
        }`}
        style={{ fontSize: "calc(var(--app-font-size, 15px) * 0.9)" }}
      >
        {icon}
      </div>
      <span
        className={`overflow-hidden text-ellipsis whitespace-nowrap leading-tight ${active ? "text-brand-400" : ""}`}
        style={{
          fontSize: "calc(var(--app-font-size, 15px) * 0.65)",
          fontFamily: "var(--app-font-family, inherit)",
          fontWeight: "var(--app-font-weight, 500)",
          maxWidth: "56px",
        }}
      >
        {label}
      </span>
      {active && (
        <span className="mt-0.5 h-0.5 w-3 rounded-full bg-brand-400" />
      )}
    </button>
  );
}

export default App;
