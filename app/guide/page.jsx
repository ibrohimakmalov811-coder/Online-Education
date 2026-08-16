"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { guideData } from "@/lib/data";

const categories = [
  { key: "all", labelKey: "guide.filter_all" },
  { key: "getting-started", labelKey: "guide.filter_start" },
  { key: "techniques", labelKey: "guide.filter_tech" },
  { key: "focus", labelKey: "guide.filter_focus" },
  { key: "breaks", labelKey: "guide.filter_breaks" },
  { key: "problems", labelKey: "guide.filter_problems" },
];

export default function GuidePage() {
  const { lang, t } = useI18n();
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const getTitle = (g) => {
    if (lang === "ru" && g.title_ru) return g.title_ru;
    if (lang === "uz" && g.title_uz) return g.title_uz;
    if (lang === "zh" && g.title_zh) return g.title_zh;
    if (lang === "fr" && g.title_fr) return g.title_fr;
    return g.title;
  };

  const filtered = guideData
    .filter((g) => (filter === "all" ? true : g.category === filter))
    .filter((g) => {
      if (!search) return true;
      const q = search.toLowerCase();
      return (
        getTitle(g).toLowerCase().includes(q) ||
        g.desc.toLowerCase().includes(q)
      );
    });

  return (
    <div className="py-12 px-4 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{t("guide.title")}</h1>
        <p className="text-secondary text-lg max-w-2xl mx-auto">{t("guide.subtitle")}</p>
      </div>

      <div className="max-w-xl mx-auto mb-10">
        <div className="relative">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("guide.search")}
            className="w-full px-5 py-3 pl-12 glass-card rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-electric/50"
          />
          <svg className="w-5 h-5 text-muted absolute left-4 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 justify-center mb-10">
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setFilter(cat.key)}
            className={`filter-btn ${filter === cat.key ? "filter-btn-active" : ""}`}
          >
            {t(cat.labelKey)}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {filtered.map((g) => (
          <div key={g.id} className="glass-card rounded-2xl p-6 hover:glass-card-hover">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-electric/10 to-violet/10 flex items-center justify-center text-2xl flex-shrink-0">
                {g.icon}
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">{getTitle(g)}</h3>
                <p className="text-sm text-secondary leading-relaxed">{g.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
