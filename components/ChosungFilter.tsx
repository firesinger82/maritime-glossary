"use client";

import { DISPLAY_CHOSUNG } from "@/lib/chosung";

interface ChosungFilterProps {
  selected: string;
  onSelect: (c: string) => void;
}

export default function ChosungFilter({ selected, onSelect }: ChosungFilterProps) {
  return (
    <div className="flex flex-wrap gap-1.5 py-3">
      <button
        onClick={() => onSelect("")}
        className={`w-9 h-9 rounded-lg text-sm font-medium transition-all ${
          selected === ""
            ? "bg-primary text-white"
            : "bg-card border border-border text-muted hover:text-foreground hover:border-primary/40"
        }`}
      >
        All
      </button>
      {DISPLAY_CHOSUNG.map((c) => (
        <button
          key={c}
          onClick={() => onSelect(c)}
          className={`w-9 h-9 rounded-lg text-sm font-medium transition-all ${
            selected === c
              ? "bg-primary text-white"
              : "bg-card border border-border text-muted hover:text-foreground hover:border-primary/40"
          }`}
        >
          {c}
        </button>
      ))}
      <button
        onClick={() => onSelect("ENG")}
        className={`px-3 h-9 rounded-lg text-sm font-medium transition-all ${
          selected === "ENG"
            ? "bg-primary text-white"
            : "bg-card border border-border text-muted hover:text-foreground hover:border-primary/40"
        }`}
      >
        A-Z
      </button>
      <button
        onClick={() => onSelect("NUM")}
        className={`px-3 h-9 rounded-lg text-sm font-medium transition-all ${
          selected === "NUM"
            ? "bg-primary text-white"
            : "bg-card border border-border text-muted hover:text-foreground hover:border-primary/40"
        }`}
      >
        0-9
      </button>
    </div>
  );
}
