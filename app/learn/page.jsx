"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { defaultSkills } from "@/lib/data";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import LessonModal from "@/components/LessonModal";

const categories = [
  { key: "all", labelKey: "learn.filter_all" },
  { key: "tech", labelKey: "learn.filter_tech" },
  { key: "languages", labelKey: "learn.filter_lang" },
  { key: "science", labelKey: "learn.filter_science" },
  { key: "soft", labelKey: "learn.filter_soft" },
];

export default function LearnPage() {
  const { t } = useI18n();
  const [skills] = useLocalStorage("lumi-skills", defaultSkills);
  const [filter, setFilter] = useState("all");
  const [selectedSkill, setSelectedSkill] = useState(null);

  const filtered = filter === "all" ? skills : skills.filter((s) => s.category === filter);

  return (
    <div className="py-12 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4"><span suppressHydrationWarning>{t("learn.title")}</span></h1>
        <p className="text-secondary text-lg max-w-2xl mx-auto"><span suppressHydrationWarning>{t("learn.subtitle")}</span></p>
      </div>

      <div className="flex flex-wrap gap-3 justify-center mb-10">
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setFilter(cat.key)}
            className={`filter-btn ${filter === cat.key ? "filter-btn-active" : ""}`}
          >
            <span suppressHydrationWarning>{t(cat.labelKey)}</span>
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((skill) => (
          <button
            key={skill.id}
            onClick={() => setSelectedSkill(skill)}
            className="glass-card rounded-2xl p-6 hover:glass-card-hover text-left w-full"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-electric/10 to-violet/10 flex items-center justify-center text-2xl">
                {skill.icon}
              </div>
              <span className="text-sm font-bold text-electric">{skill.progress}%</span>
            </div>
            <h3 className="text-lg font-bold mb-1">{skill.name}</h3>
            <p className="text-sm text-muted mb-4">{skill.desc}</p>
            <div className="skill-bar">
              <div className="skill-bar-fill" style={{ width: `${skill.progress}%` }} />
            </div>
          </button>
        ))}
      </div>

      {selectedSkill && (
        <LessonModal skill={selectedSkill} onClose={() => setSelectedSkill(null)} />
      )}
    </div>
  );
}