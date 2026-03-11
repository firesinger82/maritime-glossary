"use client";

import { useState } from "react";
import { GlossaryTerm } from "@/lib/types";

interface TermCardProps {
  term: GlossaryTerm;
  highlight?: string;
}

function highlightText(text: string, query: string) {
  if (!query || query.length < 2) return text;
  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
  const parts = text.split(regex);
  return parts.map((part, i) =>
    regex.test(part) ? (
      <mark key={i} className="bg-yellow-200 dark:bg-yellow-800 rounded px-0.5">
        {part}
      </mark>
    ) : (
      part
    )
  );
}

export default function TermCard({ term, highlight }: TermCardProps) {
  const [expanded, setExpanded] = useState(false);
  const hasBoth = term.definitions.khoa && term.definitions.portcals;

  return (
    <div
      className="bg-card border border-border rounded-xl p-4 hover:border-primary/40 transition-all cursor-pointer"
      onClick={() => setExpanded(!expanded)}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-foreground">
            {highlightText(term.term, highlight || "")}
          </h3>
          <div className="flex flex-wrap items-center gap-2 mt-1">
            {term.hanja && (
              <span className="text-sm text-muted">{term.hanja}</span>
            )}
            {term.english && (
              <span className="text-sm text-primary font-medium">
                {highlightText(term.english, highlight || "")}
              </span>
            )}
          </div>
        </div>
        <div className="flex gap-1 shrink-0">
          {term.sources.includes("khoa") && (
            <span className="px-2 py-0.5 text-xs rounded-full bg-sky-100 text-sky-700 dark:bg-sky-900 dark:text-sky-300">
              해양조사원
            </span>
          )}
          {term.sources.includes("portcals") && (
            <span className="px-2 py-0.5 text-xs rounded-full bg-teal-100 text-teal-700 dark:bg-teal-900 dark:text-teal-300">
              항만용어
            </span>
          )}
        </div>
      </div>

      {/* Definitions */}
      <div className="mt-3 space-y-2">
        {hasBoth ? (
          <>
            <div className="pl-3 border-l-2 border-sky-400">
              <span className="text-xs font-medium text-sky-600 dark:text-sky-400">국립해양조사원</span>
              <p className={`text-sm text-foreground/80 mt-0.5 ${!expanded ? "line-clamp-2" : ""} whitespace-pre-line`}>
                {term.definitions.khoa}
              </p>
            </div>
            <div className="pl-3 border-l-2 border-teal-400">
              <span className="text-xs font-medium text-teal-600 dark:text-teal-400">항만용어사전(해양수산부)</span>
              <p className={`text-sm text-foreground/80 mt-0.5 ${!expanded ? "line-clamp-2" : ""} whitespace-pre-line`}>
                {term.definitions.portcals}
              </p>
            </div>
          </>
        ) : (
          <p className={`text-sm text-foreground/80 ${!expanded ? "line-clamp-3" : ""} whitespace-pre-line`}>
            {term.definitions.khoa || term.definitions.portcals || ""}
          </p>
        )}
      </div>

      {/* Tags */}
      {expanded && (term.synonym || term.antonym) && (
        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          {term.synonym && (
            <span className="px-2 py-1 rounded-md bg-green-50 text-green-700 dark:bg-green-900 dark:text-green-300">
              동의어: {term.synonym}
            </span>
          )}
          {term.antonym && (
            <span className="px-2 py-1 rounded-md bg-red-50 text-red-700 dark:bg-red-900 dark:text-red-300">
              반대어: {term.antonym}
            </span>
          )}
        </div>
      )}

      {/* Expand indicator */}
      {(hasBoth || (term.definitions.khoa || term.definitions.portcals || "").length > 100) && (
        <div className="mt-2 text-center">
          <span className="text-xs text-muted">
            {expanded ? "접기" : "더보기"}
          </span>
        </div>
      )}
    </div>
  );
}
