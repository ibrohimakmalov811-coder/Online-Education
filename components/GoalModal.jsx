"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n";

export default function GoalModal({ isOpen, onClose, onCreate }) {
  const { t } = useI18n();
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [deadline, setDeadline] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const newGoal = {
      id: Date.now(),
      title: name,
      desc,
      deadline,
      progress: 0,
      roadmap: [
        { name: "Step 1", completed: false, current: true },
        { name: "Step 2", completed: false, current: false },
        { name: "Step 3", completed: false, current: false },
      ],
    };
    onCreate(newGoal);
    setName("");
    setDesc("");
    setDeadline("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 modal-overlay flex items-center justify-center p-4" onClick={onClose}>
      <div className="glass-card rounded-2xl p-6 w-full max-w-lg animate-scale-in" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold">{t("modal.goal_title")}</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">{t("modal.goal_name")}</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-electric/50"
              placeholder="e.g. Become a Frontend Developer"
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">{t("modal.goal_desc")}</label>
            <textarea
              rows={3}
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-electric/50"
              placeholder="Describe your goal..."
            />
          </div>
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">{t("modal.goal_deadline")}</label>
            <input
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-electric/50"
            />
          </div>
          <button type="submit" className="btn-primary w-full">{t("modal.create")}</button>
        </form>
      </div>
    </div>
  );
}
