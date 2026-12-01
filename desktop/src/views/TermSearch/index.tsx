import { useEffect, useRef, useState, useCallback } from "react";
import { Search, X, BookOpen, Clock } from "lucide-react";
import { Term, CATEGORIES, PAGE_SIZE } from "./types";
import { TERMS } from "./terms/data";
import { semanticSearch } from "./search";
import { TermCard } from "./components/TermCard";
import { DetailDrawer } from "./components/DetailDrawer";
import { HighlightText } from "./components/HighlightText";

export default function TermSearch() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("全部");
  const [terms, setTerms] = useState<Term[]>([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<Term | null>(null);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [activeSuggestion, setActiveSuggestion] = useState(-1);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [didYouMean, setDidYouMean] = useState<string | null>(null);
  const [recommended, setRecommended] = useState<Term[]>([]);
  const [categoryOrder, setCategoryOrder] = useState<string[]>([]);
  const viewMode = "grid" as const;
  const scrollRef = useRef<HTMLDivElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const loadMoreFnRef = useRef<() => void>(() => {});
  const catScrollRef = useRef<HTMLDivElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const recentSearchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dragItemRef = useRef<number>(-1);
  const [draggingIdx, setDraggingIdx] = useState<number>(-1);
  const [dragOverIdx, setDragOverIdx] = useState<number>(-1);
  const allTermsRef = useRef<Term[]>(TERMS);

  // Smooth horizontal scroll for category tabs via mouse wheel
  useEffect(() => {
    const el = catScrollRef.current;
    if (!el) return;
    let targetScrollLeft = el.scrollLeft;
    let animating = false;

    const animate = () => {
      const current = el!.scrollLeft;
      const diff = targetScrollLeft - current;
      if (Math.abs(diff) < 0.5) {
        el!.scrollLeft = targetScrollLeft;
        animating = false;
        return;
      }
      el!.scrollLeft = current + diff * 0.12;
      requestAnimationFrame(animate);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.deltaY !== 0) {
        e.preventDefault();
        const maxScroll = el!.scrollWidth - el!.clientWidth;
        targetScrollLeft = Math.max(0, Math.min(targetScrollLeft + e.deltaY * 1.2, maxScroll));
        if (!animating) {
          animating = true;
          requestAnimationFrame(animate);
        }
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  // Load recent searches and category order from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("semvis_recent_searches");
      if (saved) setRecentSearches(JSON.parse(saved));
    } catch {}
    try {
      const savedOrder = localStorage.getItem("semvis_category_order");
      if (savedOrder) {
        const order = JSON.parse(savedOrder) as string[];
        const valid = order.filter((c) => CATEGORIES.includes(c as any));
        const missing = CATEGORIES.filter((c) => !valid.includes(c));
        setCategoryOrder([...valid, ...missing]);
      } else {
        setCategoryOrder([...CATEGORIES]);
      }
    } catch {
      setCategoryOrder([...CATEGORIES]);
    }
  }, []);

  // Generate daily recommendations
  useEffect(() => {
    const picked = generateRecommendations(allTermsRef.current);
    setRecommended(picked);
    doSearchInternal("", 1, "全部");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const levenshteinDistance = (a: string, b: string): number => {
    const m = a.length, n = b.length;
    if (m === 0) return n;
    if (n === 0) return m;
    const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      }
    }
    return dp[m][n];
  };

  const findClosestTerm = (q: string): string | null => {
    if (!q.trim() || allTermsRef.current.length === 0) return null;
    const query = q.trim().toLowerCase();
    let best: string | null = null;
    let bestScore = Infinity;
    for (const term of allTermsRef.current) {
      const names = [term.nameCn.toLowerCase(), term.nameEn.toLowerCase()];
      for (const name of names) {
        const dist = levenshteinDistance(query, name);
        const normalized = dist / Math.max(query.length, name.length);
        if (normalized < bestScore && normalized <= 0.5) {
          bestScore = normalized;
          best = term.nameCn;
        }
      }
    }
    return best;
  };

  const generateRecommendations = useCallback((all: Term[]) => {
    const seenKey = "semvis_recommended_ids";
    let seen: string[] = [];
    try {
      seen = JSON.parse(localStorage.getItem(seenKey) || "[]");
    } catch {}
    let pool = all.filter((t) => !seen.includes(t.id));
    if (pool.length < 5) {
      pool = all;
      seen = [];
    }
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const picked = shuffled.slice(0, 5);
    const newSeen = [...seen, ...picked.map((t) => t.id)];
    localStorage.setItem(seenKey, JSON.stringify(newSeen));
    return picked;
  }, []);

  const doSearchInternal = useCallback((q: string, p: number, cat: string) => {
    setQuery(q);
    setPage(p);
    setLoading(true);
    setDidYouMean(null);

    const all = allTermsRef.current;
    let filtered: Term[] = [];

    if (q.trim()) {
      const results = semanticSearch(all, q);
      filtered = results.map((r) => r.term);
      if (filtered.length === 0 && p === 1) {
        const closest = findClosestTerm(q);
        setDidYouMean(closest);
      }
    } else {
      filtered = all;
    }

    if (cat === "__favorites__") {
      const favList = JSON.parse(localStorage.getItem("semvis_favorites") || "[]") as string[];
      filtered = filtered.filter((t) => favList.includes(t.id));
    } else if (cat !== "全部") {
      filtered = filtered.filter((t) => t.category === cat);
    }

    const offset = (p - 1) * PAGE_SIZE;
    const pageTerms = filtered.slice(offset, offset + PAGE_SIZE);
    const more = filtered.length > offset + PAGE_SIZE;

    setTerms((prev) => (p === 1 ? pageTerms : [...prev, ...pageTerms]));
    setHasMore(more);
    setLoading(false);
  }, []);

  const doSearch = (q: string, p: number) => {
    doSearchInternal(q, p, category);
  };

  const loadMore = () => {
    if (!loading && hasMore) {
      doSearchInternal(query, page + 1, category);
    }
  };
  loadMoreFnRef.current = loadMore;

  // Lazy load with IntersectionObserver
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || !hasMore || loading) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadMoreFnRef.current();
        }
      },
      { root: scrollRef.current, threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, loading]);

  // Debounced recent search saving
  useEffect(() => {
    if (!query.trim()) return;
    if (recentSearchTimerRef.current) clearTimeout(recentSearchTimerRef.current);
    recentSearchTimerRef.current = setTimeout(() => {
      setRecentSearches((prev) => {
        const next = [query.trim(), ...prev.filter((s) => s !== query.trim())].slice(0, 10);
        localStorage.setItem("semvis_recent_searches", JSON.stringify(next));
        return next;
      });
    }, 1500);
    return () => {
      if (recentSearchTimerRef.current) clearTimeout(recentSearchTimerRef.current);
    };
  }, [query]);

  // Category change
  useEffect(() => {
    if (allTermsRef.current.length > 0) {
      doSearchInternal(query, 1, category);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category]);

  const handleCategoryChange = (c: string) => {
    if (c === category) return;
    setCategory(c);
    setTerms([]);
    setPage(1);
    setHasMore(false);
  };

  // Compute search suggestions
  useEffect(() => {
    if (!query.trim()) {
      setSuggestions([]);
      setShowSuggestions(false);
      setActiveSuggestion(-1);
      return;
    }
    const results = semanticSearch(allTermsRef.current, query);
    const names = results.slice(0, 8).map((r) => r.term.nameCn);
    setSuggestions(names);
    setShowSuggestions(names.length > 0);
    setActiveSuggestion(-1);
  }, [query]);

  // Close suggestions on click outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        suggestionsRef.current?.contains(target) ||
        searchInputRef.current?.contains(target)
      ) {
        return;
      }
      setShowSuggestions(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const clearSearch = () => {
    setQuery("");
    setTerms([]);
    setPage(1);
    setHasMore(false);
    setShowSuggestions(false);
    doSearchInternal("", 1, category);
  };

  return (
    <div className="relative flex h-full flex-col">
      {/* Search header */}
      <div className="border-b border-bg-overlay px-6 py-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-tertiary" />
          <input
            ref={searchInputRef}
            type="text"
            value={query}
            onChange={(e) => doSearch(e.target.value, 1)}
            onKeyDown={(e) => {
              if (!showSuggestions || suggestions.length === 0) return;
              if (e.key === "ArrowDown") {
                e.preventDefault();
                const next = (activeSuggestion + 1) % suggestions.length;
                setActiveSuggestion(next);
                // Auto-scroll active suggestion into view
                setTimeout(() => {
                  const container = suggestionsRef.current;
                  const activeEl = container?.children[next] as HTMLElement | undefined;
                  if (container && activeEl) {
                    activeEl.scrollIntoView({ block: "nearest", behavior: "smooth" });
                  }
                }, 0);
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                const next = (activeSuggestion - 1 + suggestions.length) % suggestions.length;
                setActiveSuggestion(next);
                setTimeout(() => {
                  const container = suggestionsRef.current;
                  const activeEl = container?.children[next] as HTMLElement | undefined;
                  if (container && activeEl) {
                    activeEl.scrollIntoView({ block: "nearest", behavior: "smooth" });
                  }
                }, 0);
              } else if (e.key === "Enter") {
                e.preventDefault();
                setShowSuggestions(false);
                if (activeSuggestion >= 0) {
                  const name = suggestions[activeSuggestion];
                  doSearch(name, 1);
                } else {
                  doSearch(query, 1);
                }
              } else if (e.key === "Escape") {
                setShowSuggestions(false);
              }
            }}
            onFocus={() => {
              if (suggestions.length > 0) setShowSuggestions(true);
            }}
            placeholder="专业用语联想查询、描述关键字..."
            className="w-full rounded-lg bg-bg-card py-2.5 pl-10 pr-10 text-sm text-text-primary outline-none ring-1 ring-bg-overlay transition-all placeholder:text-text-tertiary focus:ring-brand-500/50"
          />
          {query && (
            <button
              onClick={clearSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-text-tertiary hover:text-text-primary"
            >
              <X className="h-4 w-4" />
            </button>
          )}

          {/* Search suggestions dropdown */}
          {showSuggestions && suggestions.length > 0 && (
            <div
              ref={suggestionsRef}
              className="absolute z-20 mt-1 w-full overflow-hidden rounded-lg bg-bg-primary/95 shadow-lg ring-1 ring-bg-overlay backdrop-blur-sm"
            >
              {suggestions.map((name, i) => (
                <button
                  key={name}
                  onClick={() => {
                    setShowSuggestions(false);
                    doSearch(name, 1);
                  }}
                  className={`flex w-full items-center px-3 py-2 text-left text-sm transition-colors ${
                    i === activeSuggestion
                      ? "bg-brand-500/10 text-brand-400"
                      : "text-text-secondary hover:bg-bg-hover/60 hover:text-text-primary"
                  }`}
                >
                  <Search className="mr-2 h-3.5 w-3.5 text-text-tertiary" />
                  <HighlightText text={name} query={query} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Category filters */}
        <div className="mt-3 flex items-center gap-2">
          <button
            onClick={() => handleCategoryChange("全部")}
            className={`shrink-0 rounded-full px-3 py-1 text-xs transition-colors ${
              category === "全部"
                ? "bg-brand-500/20 text-brand-400 ring-1 ring-brand-500/30"
                : "bg-bg-card text-text-tertiary hover:bg-bg-hover hover:text-text-secondary"
            }`}
          >
            全部
          </button>
          <button
            onClick={() => handleCategoryChange("__favorites__")}
            className={`shrink-0 rounded-full px-3 py-1 text-xs transition-colors ${
              category === "__favorites__"
                ? "bg-brand-500/20 text-brand-400 ring-1 ring-brand-500/30"
                : "bg-bg-card text-text-tertiary hover:bg-bg-hover hover:text-text-secondary"
            }`}
          >
            我的收藏
          </button>
          <div className="h-4 w-px shrink-0 bg-bg-overlay" />
          <div ref={catScrollRef} className="flex-1 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="flex items-center gap-2">
              {(categoryOrder.length > 0 ? categoryOrder : CATEGORIES)
                .filter((c) => c !== "全部")
                .map((c, idx) => (
                  <div key={c} className="relative flex items-center">
                    {/* Drop indicator line */}
                    {draggingIdx >= 0 && dragOverIdx === idx && draggingIdx !== idx && (
                      <span className="absolute -left-1.5 top-1/2 z-10 h-4 w-0.5 -translate-y-1/2 rounded-full bg-brand-400" />
                    )}
                    <button
                      draggable
                      onClick={() => handleCategoryChange(c)}
                      onDragStart={() => {
                        dragItemRef.current = idx;
                        setDraggingIdx(idx);
                      }}
                      onDragEnd={() => {
                        setDraggingIdx(-1);
                        setDragOverIdx(-1);
                        dragItemRef.current = -1;
                      }}
                      onDragOver={(e) => {
                        e.preventDefault();
                        if (draggingIdx >= 0 && draggingIdx !== idx) {
                          setDragOverIdx(idx);
                        }
                      }}
                      onDrop={(e) => {
                        e.preventDefault();
                        const from = dragItemRef.current;
                        const to = idx;
                        if (from === to || from < 0) return;
                        const list = (categoryOrder.length > 0 ? categoryOrder : CATEGORIES).filter((c) => c !== "全部");
                        const [moved] = list.splice(from, 1);
                        list.splice(to, 0, moved);
                        const next = ["全部", ...list];
                        setCategoryOrder(next);
                        localStorage.setItem("semvis_category_order", JSON.stringify(next));
                        setDraggingIdx(-1);
                        setDragOverIdx(-1);
                        dragItemRef.current = -1;
                      }}
                      title="可拖动排序"
                      className={`shrink-0 select-none rounded-full px-3 py-1 text-xs transition-all ${
                        draggingIdx === idx
                          ? "cursor-grabbing opacity-40"
                          : "cursor-grab"
                      } ${
                        category === c
                          ? "bg-brand-500/20 text-brand-400 ring-1 ring-brand-500/30"
                          : "bg-bg-card text-text-tertiary hover:bg-bg-hover hover:text-text-secondary"
                      }`}
                    >
                      {c}
                    </button>
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* Recommended terms */}
        {recommended.length > 0 && !query && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-xs text-brand-400">推荐</span>
            {recommended.map((t) => (
              <button
                key={t.id}
                onClick={() => doSearch(t.nameCn, 1)}
                className="rounded-full bg-brand-500/10 px-2.5 py-0.5 text-xs text-brand-400 hover:bg-brand-500/20"
              >
                {t.nameCn}
              </button>
            ))}
          </div>
        )}

        {/* Recent searches */}
        {recentSearches.length > 0 && !query && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Clock className="h-3 w-3 text-text-tertiary" />
            {recentSearches.map((s) => (
              <span
                key={s}
                onClick={() => doSearch(s, 1)}
                className="cursor-pointer text-xs text-text-tertiary transition-colors hover:text-brand-400"
              >
                {s}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Results */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4">
        {/* Results count */}
        {terms.length > 0 && (
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs text-text-tertiary">
              共 {terms.length} 个术语
            </span>
          </div>
        )}

        {loading && terms.length === 0 ? (
          <div className="flex h-32 items-center justify-center">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
          </div>
        ) : terms.length === 0 ? (
          <div className="flex h-64 flex-col items-center justify-center text-text-tertiary">
            <BookOpen className="mb-2 h-8 w-8 opacity-40" />
            <p className="text-sm">
              {query ? `未找到与 "${query}" 相关的术语` : category === "__favorites__" ? "暂无收藏" : category !== "全部" ? `分类 "${category}" 暂无术语` : "输入关键词或选择分类开始搜索"}
            </p>
            {didYouMean && (
              <button
                onClick={() => doSearch(didYouMean, 1)}
                className="mt-2 text-sm text-brand-400 hover:text-brand-300"
              >
                您是不是要找：「{didYouMean}」
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {terms.map((term, idx) => (
                <TermCard
                  key={term.id || `term-${idx}`}
                  term={term}
                  query={query}
                  onClick={() => setSelected(term)}
                  variant={viewMode}
                />
              ))}
            </div>
            {hasMore && (
              <div ref={sentinelRef} className="mt-4 flex h-10 items-center justify-center">
                {loading ? (
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
                ) : (
                  <span className="text-xs text-text-tertiary">向下滚动加载更多</span>
                )}
              </div>
            )}
          </>
        )}
      </div>

      {/* Detail drawer */}
      {selected && (
        <DetailDrawer
          term={selected}
          onClose={() => setSelected(null)}
          onNavigate={(id) => {
            const target = allTermsRef.current.find((t) => t.id === id);
            if (target) setSelected(target);
          }}
          allTerms={allTermsRef.current}
        />
      )}
    </div>
  );
}
