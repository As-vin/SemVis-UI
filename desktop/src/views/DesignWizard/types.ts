export interface DesignConfig {
  platform: string;          // web | mobile | desktop
  contentType: string;       // page | form | modal | component | list | layout | dashboard | menu | landing | blog | ...
  style: string;             // UIStyle id
  cornerType: "round" | "square";
  cornerRadius: number;      // 0 - 32
  layout: string;            // centered | left-aligned | right-aligned | full-width | sidebar | grid
  components: string[];      // button | title | input | select | checkbox | radio | switch | table | card | tabs | steps | ...
  effects: string[];         // hover-glow | entrance-fade | loading-skeleton | hover-lift | ripple | shimmer | neon-pulse
  palette: string;           // ColorPalette id
  font: string;              // FontPairing id
  spacing: "compact" | "normal" | "loose";
}

export const DEFAULT_CONFIG: DesignConfig = {
  platform: "web",
  contentType: "page",
  style: "default",
  cornerType: "round",
  cornerRadius: 8,
  layout: "centered",
  components: ["button", "title", "input"],
  effects: ["hover-glow"],
  palette: "saas",
  font: "modern-professional",
  spacing: "normal",
};
