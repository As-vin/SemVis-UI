import { Term } from "./types";
import { pinyin } from "pinyin-pro";

export interface SearchResult {
  term: Term;
  score: number;
  matchedField: string;
}

function extractPinyinTokens(nameCn: string): string[] {
  const result: string[] = [];
  try {
    const full = pinyin(nameCn, { toneType: "none", type: "string", separator: "" });
    result.push(full);
    const arr = pinyin(nameCn, { toneType: "none", type: "array" });
    const initials = arr.map((s) => s[0]).join("");
    result.push(initials);
    arr.forEach((s) => result.push(s));
  } catch {}
  return result;
}

/** 获取术语的搜索关键词列表（显式设置优先，否则自动生成） */
function getSearchKeywords(term: Term): string[] {
  if (term.searchKeywords && term.searchKeywords.length > 0) {
    return term.searchKeywords;
  }
  // 自动生成回退关键词
  const keywords = new Set<string>();
  const cn = term.nameCn;
  for (let i = 0; i < cn.length; i++) {
    keywords.add(cn[i]);
    if (i < cn.length - 1) keywords.add(cn.slice(i, i + 2));
  }
  [...term.aliases, ...term.tags, ...term.hints].forEach((s) => {
    keywords.add(s);
    const zhWords = s.match(/[\u4e00-\u9fa5]{1,4}/g);
    if (zhWords) zhWords.forEach((w) => keywords.add(w));
  });
  const desc = term.definition + " " + term.usage;
  for (let i = 0; i < desc.length - 1; i++) {
    const ch1 = desc[i];
    const ch2 = desc[i + 1];
    if (/[\u4e00-\u9fa5]/.test(ch1) && /[\u4e00-\u9fa5]/.test(ch2)) {
      keywords.add(desc.slice(i, i + 2));
      if (i < desc.length - 2 && /[\u4e00-\u9fa5]/.test(desc[i + 2])) {
        keywords.add(desc.slice(i, i + 3));
      }
    }
  }
  return Array.from(keywords);
}

function calcMatchScore(term: Term, q: string): { score: number; matchedField: string } {
  const ql = q.toLowerCase();
  let rawScore = 0;
  let matchedField = "keyword";

  const cn = term.nameCn.toLowerCase();
  const en = term.nameEn.toLowerCase();

  // 1. 名称精确匹配
  if (cn === ql || en === ql) {
    return { score: 1.0, matchedField: "name_exact" };
  }

  // 2. 名称包含
  if (cn.includes(ql) || en.includes(ql)) {
    rawScore += 100;
    matchedField = "name";
  }

  // 3. 拼音匹配（仅英文 query）
  if (/^[a-z]+$/.test(ql)) {
    const pinyinTokens = extractPinyinTokens(term.nameCn);
    for (const p of pinyinTokens) {
      if (p === ql) {
        rawScore = Math.max(rawScore, 95);
        matchedField = "pinyin_exact";
        break;
      }
      if (p.includes(ql)) {
        rawScore = Math.max(rawScore, 70);
        matchedField = "pinyin";
      }
    }
  }

  // 4. 别名匹配
  for (const a of term.aliases) {
    const al = a.toLowerCase();
    if (al === ql) {
      rawScore = Math.max(rawScore, 90);
      matchedField = "alias_exact";
    } else if (al.includes(ql)) {
      rawScore = Math.max(rawScore, 60);
      if (rawScore < 80) matchedField = "alias";
    }
  }

  // 5. 标签匹配
  for (const t of term.tags) {
    const tl = t.toLowerCase();
    if (tl === ql) {
      rawScore = Math.max(rawScore, 80);
      matchedField = "tag_exact";
    } else if (tl.includes(ql)) {
      rawScore = Math.max(rawScore, 50);
      if (rawScore < 70) matchedField = "tag";
    }
  }

  // 6. 联想关键词匹配（核心逻辑）：命中越多分数越高
  const keywords = getSearchKeywords(term);
  let hitCount = 0;
  for (const kw of keywords) {
    const kwl = kw.toLowerCase();
    if (kwl === ql || kwl.includes(ql) || ql.includes(kwl)) {
      hitCount++;
    }
  }
  if (hitCount > 0) {
    rawScore += 15 + hitCount * 20;
    if (rawScore < 40) matchedField = "keyword";
  }

  // 7. 定义/用法匹配
  const desc = (term.definition + " " + term.usage).toLowerCase();
  if (desc.includes(ql)) {
    rawScore += 10;
    if (rawScore < 30) matchedField = "description";
  }

  const score = rawScore > 0 ? Math.min(rawScore / 200, 0.99) : 0;
  return { score, matchedField };
}

export function semanticSearch(terms: Term[], query: string): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const results: SearchResult[] = [];
  for (const term of terms) {
    const { score, matchedField } = calcMatchScore(term, q);
    if (score > 0) {
      results.push({ term, score, matchedField });
    }
  }

  results.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.term.nameCn.localeCompare(b.term.nameCn, "zh-CN");
  });

  return results;
}

export function clearSearchIndex() {
  // 兼容旧接口，新实现无全局索引
}
