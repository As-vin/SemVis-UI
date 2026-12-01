import { useCallback, useSyncExternalStore } from "react";

export type PersonalityTheme =
  | "minimalism"
  | "mint-green"
  | "warm-paper"
  | "parallax-narrative"
  | "memphis"
  | "millennial"
  | "deep-space-blue"
  | "twilight-purple"
  | "official-gray"
  | "mountain-cyan"
  | "official-green"
  | "standard-red";

export interface ThemeState {
  personality: PersonalityTheme;
}

const PERSONALITY_KEY = "semvis_personality";
const DEFAULT_PERSONALITY: PersonalityTheme = "minimalism";

let _cachedSnapshot: ThemeState = { personality: DEFAULT_PERSONALITY };

function getSnapshot(): ThemeState {
  let raw = document.documentElement.getAttribute("data-personality") || DEFAULT_PERSONALITY;
  // Migrate old theme names
  if (raw === "y2k-millennial") raw = "millennial";
  if (raw === "eye-care") raw = "mint-green";
  if (raw === "spatial-ui") raw = "deep-space-blue";
  if (raw === "vaporwave") raw = "twilight-purple";
  const personality = raw as PersonalityTheme;
  if (_cachedSnapshot.personality !== personality) {
    _cachedSnapshot = { personality };
  }
  return _cachedSnapshot;
}

function getServerSnapshot(): ThemeState {
  return { personality: DEFAULT_PERSONALITY };
}

function subscribe(callback: () => void) {
  const handler = (e: StorageEvent) => {
    if (e.key === PERSONALITY_KEY) {
      callback();
    }
  };
  window.addEventListener("storage", handler);
  return () => window.removeEventListener("storage", handler);
}

export function useThemeState(): ThemeState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function setPersonalityTheme(personality: PersonalityTheme) {
  document.documentElement.setAttribute("data-personality", personality);
  localStorage.setItem(PERSONALITY_KEY, personality);
  window.dispatchEvent(new StorageEvent("storage", { key: PERSONALITY_KEY }));
}

export function initTheme() {
  try {
    let saved = localStorage.getItem(PERSONALITY_KEY);
    // Migrate old theme names
    const migrationMap: Record<string, string> = {
      "y2k-millennial": "millennial",
      "eye-care": "mint-green",
      "spatial-ui": "deep-space-blue",
      "vaporwave": "twilight-purple",
    };
    if (saved && migrationMap[saved]) {
      saved = migrationMap[saved];
      localStorage.setItem(PERSONALITY_KEY, saved);
    }
    const personality = (saved as PersonalityTheme | null) || DEFAULT_PERSONALITY;
    document.documentElement.setAttribute("data-personality", personality);
  } catch {
    /* ignore */
  }

  // Restore font settings
  try {
    const savedFont = localStorage.getItem("semvis_font_settings");
    if (savedFont) {
      const parsed = JSON.parse(savedFont);
      if (parsed.fontSize) {
        document.documentElement.style.setProperty("--app-font-size", `${parsed.fontSize}px`);
      }
      if (parsed.fontFamily) {
        const familyMap: Record<string, string> = {
          system: "system-ui, -apple-system, sans-serif",
          inter: "'Inter', system-ui, sans-serif",
          jetbrains: "'JetBrains Mono', monospace",
          "noto-serif": "'Noto Serif SC', 'Songti SC', serif",
          lxgwwenkai: "'LXGW WenKai', serif",
          ysbth: "'优设标题黑', sans-serif",
          alipuhui: "'Alibaba PuHuiTi', sans-serif",
          cascadia: "'Cascadia Code', monospace",
          "noto-sans": "'Noto Sans SC', sans-serif",
          zkgdh: "'站酷高端黑', sans-serif",
          qxs: "'秋石楷书', 'LXGW WenKai', serif",
          jbdx: "'经典等线', 'PingFang SC', sans-serif",
          dysj: "'得意黑', 'Smiley Sans', 'PingFang SC', sans-serif",
          xzzyt: "'小篆字体', 'Noto Serif SC', serif",
          jysy: "'惊艳手写体', 'Ma Shan Zheng', cursive",
          "jf-open": "'JFOpen粉圆', 'Nunito', 'PingFang SC', sans-serif",
          "rx-bb": "'锐字真言体', 'Noto Sans SC', sans-serif",
          sxst: "'尚贤书体', 'ZCOOL XiaoWei', serif",
          "ys-han": "'演示汉仪楷体', 'KaiTi', serif",
          zkwy: "'站酷文艺体', 'ZCOOL QingKe HuangYou', sans-serif",
        };
        const familyValue = familyMap[parsed.fontFamily] || familyMap.system;
        document.documentElement.style.setProperty("--app-font-family", familyValue);
      }
      if (parsed.fontWeight) {
        document.documentElement.style.setProperty("--app-font-weight", parsed.fontWeight);
      }
      if (parsed.fontStyle) {
        document.documentElement.style.setProperty("--app-font-style", parsed.fontStyle);
      }
      if (parsed.textEffect) {
        const effectMap: Record<string, { weight: number; style: string; stroke: string }> = {
          normal: { weight: 400, style: "normal", stroke: "none" },
          bold: { weight: 700, style: "normal", stroke: "none" },
          light: { weight: 300, style: "normal", stroke: "none" },
          italic: { weight: 400, style: "italic", stroke: "none" },
          "bold-italic": { weight: 700, style: "italic", stroke: "none" },
        };
        const cfg = effectMap[parsed.textEffect] || effectMap.normal;
        document.documentElement.style.setProperty("--app-font-weight", String(cfg.weight));
        document.documentElement.style.setProperty("--app-font-style", cfg.style);
        if (cfg.stroke !== "none") {
          document.documentElement.style.setProperty("--app-text-stroke", `${cfg.stroke} var(--color-text-primary)`);
        } else {
          document.documentElement.style.removeProperty("--app-text-stroke");
        }
      }
    }
  } catch {
    /* ignore */
  }
}

export type ThemeCategory = "light" | "dark";

export interface PersonalityOption {
  id: PersonalityTheme;
  name: string;
  description: string;
  category: ThemeCategory;
  preview: { bg: string; card: string; accent: string };
}

export const PERSONALITY_OPTIONS: PersonalityOption[] = [
  {
    id: "minimalism",
    name: "素白",
    description: "中性灰蓝主色、适度圆角、低饱和极简",
    category: "light",
    preview: { bg: "#FAFAFA", card: "#FFFFFF", accent: "#475569" },
  },
  {
    id: "mint-green",
    name: "薄荷",
    description: "极低饱和薄荷青基底、柔和无重阴影、低对比文字",
    category: "light",
    preview: { bg: "#F4FAF8", card: "#FFFFFF", accent: "#38A89D" },
  },
  {
    id: "warm-paper",
    name: "天青",
    description: "淡蓝灰基底、天青点缀、清雅通透",
    category: "light",
    preview: { bg: "#F7FAFD", card: "#FFFFFF", accent: "#2788D9" },
  },
  {
    id: "parallax-narrative",
    name: "纸墨",
    description: "暖石白基底、衬线体、复古砖红点缀",
    category: "light",
    preview: { bg: "#FAFAF9", card: "#FFFFFF", accent: "#B87A5C" },
  },
  {
    id: "millennial",
    name: "千禧",
    description: "淡紫白基底、紫罗兰点缀、柔和梦幻",
    category: "light",
    preview: { bg: "#FBF8FF", card: "#FFFFFF", accent: "#A855F7" },
  },
  {
    id: "memphis",
    name: "孟菲斯",
    description: "暖白基底、柔粉点缀、年轻化创意",
    category: "light",
    preview: { bg: "#FDFCFA", card: "#FFFFFF", accent: "#F472A8" },
  },
  {
    id: "deep-space-blue",
    name: "星夜",
    description: "深邃星空蓝基底、磨砂玻璃分层、柔和星空浅蓝",
    category: "dark",
    preview: { bg: "#0F1A2E", card: "#1E304F", accent: "#43A0F5" },
  },
  {
    id: "twilight-purple",
    name: "暮紫",
    description: "暮紫深靛基底、哑光磨砂玻璃、柔雾紫罗兰",
    category: "dark",
    preview: { bg: "#1E1A33", card: "#332D4E", accent: "#B278E0" },
  },
  {
    id: "official-gray",
    name: "雅灰",
    description: "极简中性灰官方风格，低视觉冲击",
    category: "light",
    preview: { bg: "#F7FAFC", card: "#FFFFFF", accent: "#4A5568" },
  },
  {
    id: "mountain-cyan",
    name: "青蓝",
    description: "青绿稳重风格，适合自然资源、水利工程",
    category: "light",
    preview: { bg: "#F6FAFB", card: "#FFFFFF", accent: "#007C85" },
  },
  {
    id: "official-green",
    name: "墨绿",
    description: "低饱和墨绿，生态安监政务系统常用",
    category: "light",
    preview: { bg: "#F7FAF8", card: "#FFFFFF", accent: "#2C5C48" },
  },
  {
    id: "standard-red",
    name: "砖红",
    description: "庄重暗调砖红色，党建国资行政审批专用",
    category: "light",
    preview: { bg: "#FCF7F7", card: "#FFFFFF", accent: "#9E2B2B" },
  },
];

export const CATEGORY_LABELS: Record<ThemeCategory, string> = {
  light: "浅色模式",
  dark: "深色模式",
};

export function useThemeStyle() {
  const state = useThemeState();

  const applyPersonality = useCallback((personality: PersonalityTheme) => {
    setPersonalityTheme(personality);
  }, []);

  return {
    ...state,
    applyPersonality,
    personalityOptions: PERSONALITY_OPTIONS,
  };
}
