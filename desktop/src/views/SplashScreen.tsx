import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Palette,
  Wand2,
  Puzzle,
  Sparkles,
  ArrowRight,
  Globe,
} from "lucide-react";
import { useThemeState } from "../hooks/useThemeStyle";

interface SplashScreenProps {
  onEnter: (view: "design" | "search" | "replace" | "ai-design" | "resource-nav" | "creative") => void;
}

const TAGLINES = [
  "让语义驱动设计",
  "自然语言即代码",
  "AI 时代的设计系统",
  "从意图到界面",
  "设计意图翻译器",
];

const ENTRY_CARDS = [
  { icon: Palette, title: "设计向导", desc: "引导式配置，生成提示词", color: "brand" as const, view: "design" as const },
  { icon: Wand2, title: "AI设计", desc: "智能生成界面，支持多轮迭代", color: "brand" as const, view: "ai-design" as const },
  { icon: Search, title: "专业术语", desc: "最小颗粒度术语与动效", color: "brand" as const, view: "search" as const },
  { icon: Sparkles, title: "语义替换", desc: "自然语言驱动样式变更", color: "brand" as const, view: "replace" as const },
  { icon: Globe, title: "资源导航", desc: "前端UI设计资源一站式导航", color: "brand" as const, view: "resource-nav" as const },
  { icon: Puzzle, title: "组件库", desc: "一键复用小组件", color: "brand" as const, view: "creative" as const },
];

const CENTER_DURATION = 3; // 居中展示停留3秒

export default function SplashScreen({ onEnter }: SplashScreenProps) {
  const { personality } = useThemeState();
  const [phase, setPhase] = useState<"centering" | "transitioning" | "settled">("centering");
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Phase transition: centering (3s) -> transitioning (1.2s) -> settled
  useEffect(() => {
    const t1 = setTimeout(() => setPhase("transitioning"), CENTER_DURATION * 1000);
    const t2 = setTimeout(() => setPhase("settled"), (CENTER_DURATION + 1.2) * 1000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  // Typewriter effect
  useEffect(() => {
    const current = TAGLINES[taglineIndex];
    const speed = isDeleting ? 40 : 100;

    if (!isDeleting && displayText === current) {
      const pause = setTimeout(() => setIsDeleting(true), 1800);
      return () => clearTimeout(pause);
    }

    if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setTaglineIndex((i) => (i + 1) % TAGLINES.length);
      return;
    }

    const timer = setTimeout(() => {
      setDisplayText((prev) =>
        isDeleting ? prev.slice(0, -1) : current.slice(0, prev.length + 1)
      );
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, taglineIndex]);

  const isCentering = phase === "centering";
  const isTransitioning = phase === "transitioning";
  const isSettled = phase === "settled";

  return (
    <div className="flex h-full flex-col items-center bg-bg-deepest overflow-hidden">
      {/* Hero Area - animates from center to upper area */}
      <motion.div
        className="flex flex-col items-center"
        initial={{ y: 0, scale: 1 }}
        animate={{
          y: isCentering ? 0 : -40,
          scale: isCentering ? 1 : 0.9,
        }}
        transition={{
          duration: isTransitioning ? 1.2 : 0,
          ease: [0.25, 0.46, 0.45, 0.94],
        }}
        style={{
          marginTop: isCentering ? "22vh" : "140px",
          transition: `margin-top ${isTransitioning ? 1.2 : 0}s cubic-bezier(0.25, 0.46, 0.45, 0.94)`,
        }}
      >
        {/* Logo */}
        <motion.div
          className="flex items-center justify-center"
          animate={{
            width: isCentering ? 150 : 80,
            height: isCentering ? 150 : 80,
          }}
          transition={{
            duration: isTransitioning ? 1.2 : 0,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
        >
          <motion.div
            animate={{ scale: isCentering ? 2.0 : 1 }}
            transition={{
              duration: isTransitioning ? 1.2 : 0,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
          >
            <Palette className="h-8 w-8 text-brand-500" />
          </motion.div>
        </motion.div>

        {/* Title */}
        {["deep-space-blue", "twilight-purple"].includes(personality) ? (
          <motion.div
            className="mt-2"
            animate={{ scale: isCentering ? 1.5 : 1 }}
            transition={{
              duration: isTransitioning ? 1.2 : 0,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
          >
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold tracking-tight text-text-primary">语义</span>
              <span className="flex text-5xl font-black tracking-tight text-brand-500">
                <motion.span
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  视
                </motion.span>
                <motion.span
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                >
                  觉
                </motion.span>
              </span>
              <span className="text-3xl font-bold tracking-tight text-text-primary">UI</span>
            </div>
          </motion.div>
        ) : (
          <motion.img
            src="/语义视觉UI-深.png"
            alt="语义视觉UI"
            className="mt-2 object-contain"
            animate={{
              width: isCentering ? 500 : 280,
              height: isCentering ? 120 : 70,
            }}
            transition={{
              duration: isTransitioning ? 1.2 : 0,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
          />
        )}

        {/* Typewriter */}
        <div className="mt-3 h-8">
          <span className="text-lg text-brand-400">
            {displayText}
            <span className="ml-0.5 inline-block h-5 w-0.5 animate-pulse bg-brand-400 align-middle" />
          </span>
        </div>
      </motion.div>

      {/* Entry Cards - slide up with hero */}
      <motion.div
        className="grid w-full max-w-3xl grid-cols-3 gap-5 px-6"
        initial={{ opacity: 0, y: 40 }}
        animate={{
          opacity: isSettled || isTransitioning ? 1 : 0,
          y: isSettled || isTransitioning ? 0 : 40,
        }}
        transition={{
          duration: isTransitioning ? 1.0 : 0.5,
          ease: [0.25, 0.46, 0.45, 0.94],
          delay: isTransitioning ? 0.3 : 0,
        }}
      >
        {ENTRY_CARDS.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: isSettled ? 1 : isTransitioning ? 0.6 : 0,
              y: isSettled ? 0 : isTransitioning ? 10 : 20,
            }}
            transition={{
              duration: 0.5,
              delay: isTransitioning ? 0.5 + i * 0.08 : 0,
              ease: "easeOut",
            }}
          >
            <EntryCard
              icon={<card.icon className="h-6 w-6" />}
              title={card.title}
              desc={card.desc}
              color={card.color}
              onClick={() => card.view && onEnter(card.view)}
              disabled={!card.view}
              data-splash-card
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Footer hint */}
      <motion.div
        className="mt-auto mb-6 text-center text-xs text-text-tertiary"
        initial={{ opacity: 0, y: 10 }}
        animate={{
          opacity: isSettled ? 1 : 0,
          y: isSettled ? 0 : 10,
        }}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        <p className="mt-1">让设计更简单，让目标实现更轻松</p>
      </motion.div>
    </div>
  );
}

function EntryCard({
  icon,
  title,
  desc,
  color,
  onClick,
  disabled = false,
  "data-splash-card": dataSplashCard,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  color: "brand" | "success" | "warning" | "info";
  onClick: () => void;
  disabled?: boolean;
  "data-splash-card"?: boolean;
}) {
  const colorMap = {
    brand: "hover:bg-brand-500/10 hover:ring-brand-500/30 hover:text-brand-400",
    success:
      "hover:bg-success-500/10 hover:ring-success-500/30 hover:text-success-400",
    warning:
      "hover:bg-warning-500/10 hover:ring-warning-500/30 hover:text-warning-400",
    info: "hover:bg-info-500/10 hover:ring-info-500/30 hover:text-info-400",
  };

  const iconMap = {
    brand: "text-brand-500",
    success: "text-success-500",
    warning: "text-warning-500",
    info: "text-info-500",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      data-splash-card={dataSplashCard ? "true" : undefined}
      className={`group flex h-[120px] w-[180px] flex-col items-center justify-center gap-2 rounded-xl bg-bg-card p-3 ring-1 ring-bg-overlay transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${colorMap[color]} ${disabled ? "cursor-not-allowed hover:translate-y-0" : ""}`}
    >
      <div className={`${iconMap[color]} transition-transform duration-300 group-hover:scale-110`}>
        {icon}
      </div>
      <div className="text-center">
        <div className="flex h-5 items-center justify-center gap-1 text-sm font-semibold text-text-primary">
          {title}
          <ArrowRight className={`h-3.5 w-3.5 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100 ${disabled ? "hidden" : ""}`} />
        </div>
        <div className="mt-0.5 h-4 text-[11px] text-text-tertiary leading-relaxed">{desc}</div>
      </div>
    </button>
  );
}
