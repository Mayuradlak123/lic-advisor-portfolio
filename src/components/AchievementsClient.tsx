"use client";

import { useState } from "react";
import { Award } from "lucide-react";
import { awardsLedger, type AwardCategory } from "@/data/advisor";

const categories: AwardCategory[] = [
  "All",
  "Club Honors",
  "MDRT & Global",
  "Persistency & Branch",
];

export function AchievementsClient() {
  const [selected, setSelected] = useState<AwardCategory>("All");

  const filtered =
    selected === "All"
      ? awardsLedger
      : awardsLedger.filter((item) => item.category === selected);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone pb-5">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter awards by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selected === cat}
              onClick={() => setSelected(cat)}
              className={`rounded-sm px-4 py-2 text-sm font-medium border transition-colors ${
                selected === cat
                  ? "bg-navy-900 text-ivory border-navy-900"
                  : "bg-paper text-ink-secondary border-stone hover:border-gold-300 hover:text-navy-950"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <span className="text-sm text-ink-muted tabular-nums">
          {filtered.length} recorded honours
        </span>
      </div>

      {/* Editorial Ledger Table */}
      <div className="heritage-card rounded-sm overflow-hidden">
        <div className="divide-y divide-stone">
          {filtered.map((award) => (
            <div
              key={`${award.year}-${award.title}`}
              className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 px-6 py-5 items-center hover:bg-cream/55 transition-colors"
            >
              <div className="md:col-span-2 flex items-center gap-2.5">
                <Award className="h-4.5 w-4.5 text-gold-600 shrink-0" strokeWidth={1.75} />
                <span className="font-serif text-xl font-semibold text-navy-950 tabular-nums">
                  {award.year}
                </span>
              </div>
              <div className="md:col-span-5">
                <h3 className="font-serif text-lg font-semibold text-navy-950 leading-snug">
                  {award.title}
                </h3>
                <p className="mt-0.5 text-xs text-ink-muted">{award.body}</p>
              </div>
              <div className="md:col-span-3 text-sm text-ink-secondary">
                {award.highlight}
              </div>
              <div className="md:col-span-2 md:text-right">
                <span className="inline-block rounded-sm bg-gold-100 border border-gold-300/60 px-2.5 py-1 text-[11px] font-semibold text-gold-700 uppercase tracking-wider">
                  {award.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
