"use client";

import { useState, useMemo, useCallback, useRef, useEffect } from "react";
import glossaryData from "@/data/glossary.json";
import { GlossaryTerm, SourceFilter } from "@/lib/types";
import { getFirstChosung, isChosungOnly, matchChosung } from "@/lib/chosung";
import SearchBar from "@/components/SearchBar";
import ChosungFilter from "@/components/ChosungFilter";
import TermCard from "@/components/TermCard";

const PAGE_SIZE = 30;

const data = glossaryData as GlossaryTerm[];

export default function Home() {
  const [query, setQuery] = useState("");
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>("all");
  const [chosungFilter, setChosungFilter] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const loaderRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    let result = data;

    if (sourceFilter !== "all") {
      result = result.filter((t) => t.sources.includes(sourceFilter));
    }

    if (chosungFilter === "ENG") {
      result = result.filter((t) => /^[a-zA-Z]/.test(t.term));
    } else if (chosungFilter === "NUM") {
      result = result.filter((t) => /^[0-9]/.test(t.term));
    } else if (chosungFilter) {
      result = result.filter((t) => {
        const fc = getFirstChosung(t.term);
        if (chosungFilter === "ㄱ") return fc === "ㄱ" || fc === "ㄲ";
        if (chosungFilter === "ㄷ") return fc === "ㄷ" || fc === "ㄸ";
        if (chosungFilter === "ㅂ") return fc === "ㅂ" || fc === "ㅃ";
        if (chosungFilter === "ㅅ") return fc === "ㅅ" || fc === "ㅆ";
        if (chosungFilter === "ㅈ") return fc === "ㅈ" || fc === "ㅉ";
        return fc === chosungFilter;
      });
    }

    if (query.trim()) {
      const q = query.trim().toLowerCase();
      if (isChosungOnly(q)) {
        result = result.filter((t) => matchChosung(t.term, q));
      } else {
        result = result.filter(
          (t) =>
            t.term.toLowerCase().includes(q) ||
            t.english.toLowerCase().includes(q) ||
            t.hanja.includes(q) ||
            (t.definitions.khoa || "").toLowerCase().includes(q) ||
            (t.definitions.portcals || "").toLowerCase().includes(q)
        );
      }
    }

    return result;
  }, [query, sourceFilter, chosungFilter]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [query, sourceFilter, chosungFilter]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && visibleCount < filtered.length) {
          setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, filtered.length));
        }
      },
      { threshold: 0.1 }
    );

    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [visibleCount, filtered.length]);

  const handleQueryChange = useCallback((q: string) => {
    setQuery(q);
    if (q) setChosungFilter("");
  }, []);

  const visible = filtered.slice(0, visibleCount);

  return (
    <main className="max-w-3xl mx-auto px-4 pb-20">
      <header className="pt-8 pb-4">
        <h1 className="text-3xl font-bold text-foreground">
          <span className="text-primary">해양</span>·<span className="text-accent">항만</span> 용어사전
        </h1>
        <p className="text-sm text-muted mt-1">
          국립해양조사원 + 항만용어사전(해양수산부) 통합 — {data.length.toLocaleString()}개 전문용어
        </p>
      </header>

      <SearchBar
        query={query}
        onQueryChange={handleQueryChange}
        sourceFilter={sourceFilter}
        onSourceChange={setSourceFilter}
        totalCount={data.length}
        filteredCount={filtered.length}
      />

      <ChosungFilter selected={chosungFilter} onSelect={setChosungFilter} />

      <div className="space-y-3">
        {visible.map((term, idx) => (
          <TermCard key={`${term.term}-${idx}`} term={term} highlight={query} />
        ))}
      </div>

      {visibleCount < filtered.length && (
        <div ref={loaderRef} className="py-8 text-center text-muted text-sm">
          더 불러오는 중...
        </div>
      )}

      {filtered.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-xl text-muted">검색 결과가 없습니다</p>
          <p className="text-sm text-muted mt-2">다른 검색어를 시도해 보세요</p>
        </div>
      )}

      <footer className="mt-12 pt-6 border-t border-border text-center text-xs text-muted">
        <p>출처: 국립해양조사원 · 항만용어사전(해양수산부)</p>
      </footer>
    </main>
  );
}
