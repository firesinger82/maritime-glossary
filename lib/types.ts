export interface GlossaryTerm {
  term: string;
  hanja: string;
  english: string;
  synonym: string;
  antonym: string;
  definitions: {
    khoa?: string;
    portcals?: string;
  };
  sources: string[];
}

export type SourceFilter = "all" | "khoa" | "portcals";
