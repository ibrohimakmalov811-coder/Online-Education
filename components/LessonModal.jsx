// components/LessonModal.jsx
"use client";

import { useEffect, useState } from "react";
import { generateLessons } from "@/lib/lessons";
import CodeBlock from "./CodeBlock";

export default function LessonModal({ skill, onClose }) {
  const [lessons, setLessons] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (skill) {
      setLessons(generateLessons(skill));
      setActiveIndex(0);
    }
  }, [skill]);

  useEffect(() => {
    const handleEsc = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  if (!skill) return null;

  const activeLesson = lessons[activeIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="glass-card rounded-2xl w-full max-w-3xl max-h-[85vh] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-electric/10 to-violet/10 flex items-center justify-center text-xl">
              {skill.icon}
            </div>
            <div>
              <h2 className="text-lg font-bold">{skill.name}</h2>
              <p className="text-xs text-muted">{skill.desc}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors text-lg"
            aria-label="Yopish"
          >
            ✕
          </button>
        </div>

        {/* Lesson tabs */}
        <div className="flex gap-2 px-6 pt-4 flex-wrap">
          {lessons.map((lesson, idx) => (
            <button
              key={lesson.id}
              onClick={() => setActiveIndex(idx)}
              className={`filter-btn text-sm ${idx === activeIndex ? "filter-btn-active" : ""}`}
            >
              {idx + 1}. {lesson.title.replace(`${skill.name}: `, "").replace(`Kirish: `, "Kirish ")}
              <span className="opacity-60 ml-1">· {lesson.duration}</span>
            </button>
          ))}
        </div>

        {/* Lesson content */}
        <div className="p-6 overflow-y-auto flex-1">
          {activeLesson && (
            <div>
              <h3 className="text-2xl font-bold mb-6">{activeLesson.title}</h3>
              {activeLesson.sections.map((section, i) => (
                <div key={i} className="mb-6">
                  <h4 className="text-base font-semibold mb-2 text-electric">
                    {section.heading}
                  </h4>
                  {section.paragraphs?.map((p, pi) => (
                    <p key={pi} className="text-sm text-secondary leading-relaxed mb-2">
                      {p}
                    </p>
                  ))}
                  {section.list && (
                    <ul className="list-disc list-inside space-y-1 text-sm text-secondary">
                      {section.list.map((item, li) => (
                        <li key={li}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {section.code && (
                    <CodeBlock code={section.code} lang={section.lang} />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer navigation */}
        <div className="flex items-center justify-between p-4 border-t border-white/10">
          <button
            disabled={activeIndex === 0}
            onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
            className="filter-btn text-sm disabled:opacity-30 disabled:cursor-not-allowed"
          >
            ← Oldingi
          </button>
          <span className="text-xs text-muted">
            {activeIndex + 1} / {lessons.length}
          </span>
          <button
            disabled={activeIndex === lessons.length - 1}
            onClick={() => setActiveIndex((i) => Math.min(lessons.length - 1, i + 1))}
            className="filter-btn text-sm disabled:opacity-30 disabled:cursor-not-allowed"
          >
            Keyingi →
          </button>
        </div>
      </div>
    </div>
  );
}