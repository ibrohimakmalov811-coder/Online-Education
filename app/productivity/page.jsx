"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { defaultTasks, defaultGoals } from "@/lib/data";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import TaskModal from "@/components/TaskModal";
import Confetti from "@/components/Confetti";

const filters = [
  { key: "all", labelKey: "prod.filter_all" },
  { key: "todo", labelKey: "prod.filter_todo" },
  { key: "progress", labelKey: "prod.filter_progress" },
  { key: "done", labelKey: "prod.filter_done" },
];

export default function ProductivityPage() {
  const { t } = useI18n();
  const [tasks, setTasks] = useLocalStorage("lumi-tasks", defaultTasks);
  const [filter, setFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [confettiTrigger, setConfettiTrigger] = useState(0);

  const filtered = filter === "all" ? tasks : tasks.filter((t) => t.status === filter);
  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === "done").length;
  const rate = total > 0 ? Math.round((completed / total) * 100) : 0;

  const toggleTask = (id) => {
    setTasks((prev) => {
      return prev.map((task) => {
        if (task.id !== id) return task;
        let newStatus = task.status;
        if (task.status === "done") newStatus = "todo";
        else if (task.status === "todo") newStatus = "progress";
        else {
          newStatus = "done";
          setConfettiTrigger((c) => c + 1);
        }
        return { ...task, status: newStatus };
      });
    });
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const addTask = (task) => {
    setTasks((prev) => [...prev, task]);
  };

  return (
    <div className="py-12 px-4 max-w-6xl mx-auto">
      <Confetti trigger={confettiTrigger} />
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{t("prod.title")}</h1>
        <p className="text-secondary text-lg max-w-2xl mx-auto">{t("prod.subtitle")}</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-10">
        <div className="glass-card rounded-2xl p-6 text-center">
          <div className="text-3xl font-bold text-electric">{total}</div>
          <div className="text-sm text-muted">{t("prod.total")}</div>
        </div>
        <div className="glass-card rounded-2xl p-6 text-center">
          <div className="text-3xl font-bold text-violet">{completed}</div>
          <div className="text-sm text-muted">{t("prod.completed")}</div>
        </div>
        <div className="glass-card rounded-2xl p-6 text-center">
          <div className="text-3xl font-bold text-cyan">{rate}%</div>
          <div className="text-sm text-muted">{t("prod.rate")}</div>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 justify-center mb-8">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`filter-btn ${filter === f.key ? "filter-btn-active" : ""}`}
          >
            {t(f.labelKey)}
          </button>
        ))}
      </div>

      <div className="flex justify-center mb-8">
        <button onClick={() => setModalOpen(true)} className="btn-primary flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          {t("prod.new_task")}
        </button>
      </div>

      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="text-center py-12 text-muted">No tasks found</div>
        ) : (
          filtered.map((task) => (
            <div
              key={task.id}
              className={`glass-card rounded-xl p-4 flex items-center gap-4 transition-all duration-300 ${
                task.status === "done" ? "opacity-60" : "opacity-100"
              }`}
            >
              <input
                type="checkbox"
                className="task-checkbox"
                checked={task.status === "done"}
                onChange={() => toggleTask(task.id)}
                aria-label="Complete task"
              />
              <div className="flex-1 min-w-0">
                <div className={`font-semibold text-sm truncate ${task.status === "done" ? "line-through text-muted" : ""}`}>
                  {task.title}
                </div>
                <div className="text-xs text-muted truncate">
                  {task.desc || ""} {task.relatedGoal ? "· " + task.relatedGoal : ""}
                </div>
              </div>
              <span className={`text-xs font-medium px-2 py-1 rounded-full priority-${task.priority}`}>
                {task.priority}
              </span>
              <span className={`text-xs font-medium status-${task.status}`}>{task.status}</span>
              {task.deadline && <span className="text-xs text-muted">{task.deadline}</span>}
              <button
                onClick={() => deleteTask(task.id)}
                className="p-1 hover:bg-red-50 rounded text-red-400 hover:text-red-600 transition"
                aria-label="Delete task"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          ))
        )}
      </div>

      <TaskModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onCreate={addTask}
        goals={defaultGoals}
      />
    </div>
  );
}
