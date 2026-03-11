"use client";

import { SourceFilter } from "@/lib/types";

interface SearchBarProps {
  query: string;
  onQueryChange: (q: string) => void;
  sourceFilter: SourceFilter;
  onSourceChange: (s: SourceFilter) => void;
  totalCount: number;
  filteredCount: number;
}

export default function SearchBar({
  query,
  onQueryChange,
  sourceFilter,
  onSourceChange,
  totalCount,
  filteredCount,
}: SearchBarProps) {
  return (
    <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-border pb-4 pt-4">
      <div className="relative">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="용어 검색 (한글, 영문, 한자, 초성)"
          className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-card text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all text-lg"
        />
        {query && (
          <button
            onClick={() => onQueryChange("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-foreground"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      <div className="flex items-center justify-between mt-3">
        <div className="flex gap-2">
          {(["all", "khoa", "portcals"] as SourceFilter[]).map((src) => (
            <button
              key={src}
              onClick={() => onSourceChange(src)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
                sourceFilter === src
                  ? "bg-primary text-white"
                  : "bg-card border border-border text-muted hover:text-foreground"
              }`}
            >
              {src === "all" ? "전체" : src === "khoa" ? "국립해양조사원" : "항만용어사전"}
            </button>
          ))}
        </div>
        <span className="text-sm text-muted">
          {filteredCount.toLocaleString()} / {totalCount.toLocaleString()}
        </span>
      </div>
    </div>
  );
}
