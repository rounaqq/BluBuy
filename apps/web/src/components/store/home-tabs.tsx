"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface HomeTabItem {
  key: string;
  label: string;
  count: number;
  content: ReactNode;
}

export function HomeCategoryTabs({ tabs }: { tabs: HomeTabItem[] }) {
  const [active, setActive] = useState(tabs[0]?.key ?? "all");
  const current = tabs.find((t) => t.key === active) ?? tabs[0];

  if (!tabs.length) return null;

  return (
    <div>
      <div className="mb-6 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none" role="tablist" aria-label="Filter curated picks by category">
        {tabs.map((t) => {
          const selected = t.key === current?.key;
          return (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(t.key)}
              className={cn(
                "inline-flex h-9 shrink-0 items-center gap-2 rounded-full px-4 text-[13px] font-semibold transition-all",
                selected
                  ? "bg-brand-600 text-white shadow-xs"
                  : "border border-line bg-white text-ink-700 hover:border-brand-200 hover:bg-brand-50/60 hover:text-brand-800",
              )}
            >
              <span>{t.label}</span>
              <span className={cn("text-[11px] tabular-nums", selected ? "text-brand-100" : "text-ink-400")}>{t.count}</span>
            </button>
          );
        })}
      </div>
      <div role="tabpanel">{current?.content}</div>
    </div>
  );
}

