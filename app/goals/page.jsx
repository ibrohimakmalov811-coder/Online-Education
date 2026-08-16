"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { defaultGoals } from "@/lib/data";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import GoalModal from "@/components/GoalModal";
import Confetti from "@/components/Confetti";

export default function GoalsPage() {
  const { t } = useI18n();
  const [goals, setGoals] = useLocalStorage("lumi-goals", defaultGoals);
  const [modalOpen, setModalOpen] = useState(false);
  const [confettiTrigger, setConfettiTrigger] = useState(0);

  const toggleNode = (goalId, nodeIndex) => {
    setGoals((prev) => {
      return prev.map((goal) => {
        if (goal.id !== goalId) return goal;
        const newRoadmap = [...goal.roadmap];
        const node = newRoadmap[nodeIndex];

        if (node.completed) {
          node.completed = false;
          node.current = true;
        } else if (node.current) {
          node.completed = true;
          node.current = false;
          if (nodeIndex + 1 < newRoadmap.length) {
            newRoadmap[nodeIndex + 1].current = true;
          }
        } else {
          if (nodeIndex === 0 || newRoadmap[nodeIndex - 1].completed) {
            newRoadmap.forEach((n) => (n.current = false));
            node.current = true;
          }
        }

        const completed = newRoadmap.filter((n) => n.completed).length;
        const progress = Math.round((completed / newRoadmap.length) * 100);

        if (progress === 100 && goal.progress < 100) {
          setConfettiTrigger((c) => c + 1);
        }

        return { ...goal, roadmap: newRoadmap, progress };
      });
    });
  };

  const deleteGoal = (id) => {
    if (confirm("Are you sure you want to delete this goal?")) {
      setGoals((prev) => prev.filter((g) => g.id !== id));
    }
  };

  const addGoal = (goal) => {
    setGoals((prev) => [...prev, goal]);
  };

  return (
    <div className="py-12 px-4 max-w-5xl mx-auto">
      <Confetti trigger={confettiTrigger} />
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{t("goals.title")}</h1>
        <p className="text-secondary text-lg max-w-2xl mx-auto">{t("goals.subtitle")}</p>
      </div>

      <div className="flex justify-center mb-10">
        <button onClick={() => setModalOpen(true)} className="btn-primary flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          {t("goals.new_goal")}
        </button>
      </div>

      <div className="space-y-8">
        {goals.map((goal) => (
          <div key={goal.id} className="glass-card rounded-2xl p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
              <div>
                <h3 className="text-xl font-bold">{goal.title}</h3>
                <p className="text-sm text-muted">{goal.desc}</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="text-2xl font-bold text-electric">{goal.progress}%</div>
                  <div className="text-xs text-muted">{goal.deadline || "No deadline"}</div>
                </div>
                <button
                  onClick={() => deleteGoal(goal.id)}
                  className="p-2 hover:bg-red-50 rounded-lg text-red-400 hover:text-red-600 transition"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="skill-bar mb-6">
              <div className="skill-bar-fill" style={{ width: `${goal.progress}%` }} />
            </div>
            <div className="flex flex-col items-center">
              {goal.roadmap.map((node, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div
                    onClick={() => toggleNode(goal.id, i)}
                    className={`roadmap-node w-48 md:w-64 glass-card rounded-xl p-4 text-center border-2 cursor-pointer ${
                      node.completed
                        ? "roadmap-completed bg-green-50"
                        : node.current
                        ? "roadmap-current bg-blue-50"
                        : "bg-white/60 border-gray-200 opacity-60"
                    }`}
                  >
                    <div className="text-lg font-bold mb-1">
                      {node.completed ? "✓" : node.current ? "▶" : "○"}
                    </div>
                    <div className="font-semibold text-sm">{node.name}</div>
                  </div>
                  {i < goal.roadmap.length - 1 && (
                    <div
                      className="w-[3px] h-8 mx-auto"
                      style={{
                        background: "linear-gradient(to bottom, #3B82F6, #8B5CF6)",
                        opacity: node.completed ? 1 : 0.3,
                      }}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <GoalModal isOpen={modalOpen} onClose={() => setModalOpen(false)} onCreate={addGoal} />
    </div>
  );
}
