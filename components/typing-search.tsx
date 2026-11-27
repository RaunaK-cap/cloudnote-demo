"use client";

// Types a search query letter by letter, shows results, then moves to the next query.

import { useEffect, useState } from "react";

const searches = [
  { query: "launch", results: ["Q3 launch plan", "Launch checklist", "Launch retro — 2024"], ms: 38 },
  { query: "pricing", results: ["Pricing research", "Pricing page copy", "Competitor pricing"], ms: 41 },
  { query: "maya", results: ["1:1 with Maya", "Maya — onboarding notes", "Design crit (Maya)"], ms: 35 },
];

export function TypingSearch() {
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState(0);

  const search = searches[index];
  const done = typed >= search.query.length;

  useEffect(() => {
    // Type one letter every 110ms; when done, wait 2.2s and start the next query.
    const delay = done ? 2200 : 110;
    const timer = setTimeout(() => {
      if (done) {
        setIndex((index + 1) % searches.length);
        setTyped(0);
      } else {
        setTyped(typed + 1);
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [typed, done, index]);

  return (
    <div className="w-full max-w-[240px] rounded-[8px] border border-line-2 bg-card text-[11px] shadow-sm">
      <div className="flex items-center gap-2 border-b border-line px-3 py-2">
        <span className="text-ink-3">⌕</span>
        <span>{search.query.slice(0, typed)}</span>
        <span className="anim-caret -ml-1.5 h-3.5 w-px bg-ink" />
        <span className={`ml-auto text-[10px] text-ink-3 tabular transition-opacity ${done ? "opacity-100" : "opacity-0"}`}>
          {search.ms}ms
        </span>
      </div>
      <div className="h-[78px]">
        {done &&
          search.results.map((result, i) => (
            <div
              key={search.query + result}
              className={`anim-rise px-3 py-1.5 ${i === 0 ? "bg-paper" : ""}`}
              style={{ animationDelay: `${i * 90}ms`, animationDuration: "2.4s", animationIterationCount: 1 }}
            >
              {result}
            </div>
          ))}
      </div>
    </div>
  );
}
