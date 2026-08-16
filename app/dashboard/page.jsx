"use client";

import { useState } from "react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { defaultGoals, defaultTasks, adviceList, checkInResponses } from "@/lib/data";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import Confetti from "@/components/Confetti";

export default function DashboardPage() {
  const { lang, t } = useI18n();
  const [goals] = useLocalStorage("lumi-goals", defaultGoals);
  const [tasks] = useLocalStorage("lumi-tasks", defaultTasks);
  const [streak, setStreak] = useLocalStorage("lumi-streak", 12);
  const [studyTime] = useLocalStorage("lumi-study-time", 102);
  const [lessonsCompleted] = useLocalStorage("lumi-lessons", 3);
  const [focus, setFocus] = useState(null);
  const [diff, setDiff] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [confettiTrigger, setConfettiTrigger] = useState(0);

  const hour = new Date().getHours();
  let greetingKey = "greeting.evening";
  if (hour < 12) greetingKey = "greeting.morning";
  else if (hour < 18) greetingKey = "greeting.afternoon";

  const completed = tasks.filter((t) => t.status === "done").length;
  const total = tasks.length;
  const activeGoal = goals[0];

  const randomAdvice = adviceList[Math.floor(Math.random() * adviceList.length)];

  const submitCheckIn = () => {
    if (!focus && !diff) {
      setFeedback("Please select at least one option.");
      return;
    }
    let messages = [];
    if (focus && checkInResponses.focus[focus]) {
      const responses = checkInResponses.focus[focus];
      messages.push(responses[Math.floor(Math.random() * responses.length)]);
    }
    if (diff && checkInResponses.diff[diff]) {
      const responses = checkInResponses.diff[diff];
      messages.push(responses[Math.floor(Math.random() * responses.length)]);
    }
    setFeedback(messages.map((m) => `💡 ${m}`).join("\n"));
    setStreak((s) => s + 1);
    setConfettiTrigger((c) => c + 1);
  };

  return (
    <div className="py-12 px-4 max-w-7xl mx-auto">
      <Confetti trigger={confettiTrigger} />
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">
          {t(greetingKey)} 👋
        </h1>
        <p className="text-secondary">{t("dash.subtitle")}</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-electric to-cyan flex items-center justify-center text-white">📚</div>
            <span className="text-xs font-medium text-green-500 bg-green-50 px-2 py-1 rounded-full">+2</span>
          </div>
          <div className="text-2xl font-bold">{lessonsCompleted}</div>
          <div className="text-sm text-muted">{t("dash.lessons")}</div>
        </div>

        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet to-purple flex items-center justify-center text-white">✅</div>
          </div>
          <div className="text-2xl font-bold">{completed}/{total}</div>
          <div className="text-sm text-muted">{t("dash.tasks")}</div>
        </div>

        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink to-violet flex items-center justify-center text-white">⏱️</div>
          </div>
          <div className="text-2xl font-bold">{Math.floor(studyTime / 60)}h {studyTime % 60}m</div>
          <div className="text-sm text-muted">{t("dash.time")}</div>
        </div>

        <div className="glass-card rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-gradient-to-br from-orange-400 to-red-400 rounded-full opacity-20" />
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-400 to-red-400 flex items-center justify-center text-white">🔥</div>
          </div>
          <div className="text-2xl font-bold">{streak}</div>
          <div className="text-sm text-muted">{t("dash.streak")}</div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 glass-card rounded-2xl p-6">
          <h3 className="text-lg font-bold mb-4">{t("dash.current_goal")}</h3>
          {activeGoal ? (
            <>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-electric to-violet flex items-center justify-center text-white text-2xl">🎯</div>
                <div>
                  <div className="font-bold text-lg">{activeGoal.title}</div>
                  <div className="text-sm text-muted">{activeGoal.deadline || "No deadline"}</div>
                </div>
              </div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-muted">{t("dash.progress")}</span>
                <span className="font-bold text-electric">{activeGoal.progress}%</span>
              </div>
              <div className="skill-bar">
                <div className="skill-bar-fill" style={{ width: `${activeGoal.progress}%` }} />
              </div>
            </>
          ) : (
            <p className="text-muted">No active goals</p>
          )}
        </div>

        <div className="glass-card rounded-2xl p-6">
          <h3 className="text-lg font-bold mb-4">{t("dash.advice")}</h3>
          <div className="p-4 rounded-xl bg-gradient-to-br from-electric/10 to-violet/10 border border-electric/20">
            <div className="text-2xl mb-2">💡</div>
            <p className="text-sm font-medium">{randomAdvice}</p>
          </div>
          <Link href="/guide" className="mt-4 text-sm text-electric font-medium hover:underline inline-block">
            {t("dash.more_advice")}
          </Link>
        </div>
      </div>

      <div className="glass-card rounded-2xl p-6 mb-8">
        <h3 className="text-lg font-bold mb-6">{t("dash.checkin")}</h3>

        <div className="mb-6">
          <p className="text-sm font-medium mb-3">{t("dash.checkin_focus")}</p>
          <div className="flex flex-wrap gap-3">
            {["low", "okay", "good", "excellent"].map((val) => (
              <button
                key={val}
                onClick={() => setFocus(val)}
                className={`check-in-option ${focus === val ? "check-in-selected" : ""}`}
              >
                {val === "low" && "😫"} {val === "okay" && "😐"} {val === "good" && "🙂"} {val === "excellent" && "🤩"} {val.charAt(0).toUpperCase() + val.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <p className="text-sm font-medium mb-3">{t("dash.checkin_diff")}</p>
          <div className="flex flex-wrap gap-3">
            {[
              { val: "focus", icon: "😵", label: "Couldn't focus" },
              { val: "time", icon: "⏰", label: "Not enough time" },
              { val: "understand", icon: "🤯", label: "Didn't understand" },
              { val: "motivation", icon: "😴", label: "Lacked motivation" },
              { val: "tasks", icon: "📋", label: "Too many tasks" },
            ].map((item) => (
              <button
                key={item.val}
                onClick={() => setDiff(item.val)}
                className={`check-in-option ${diff === item.val ? "check-in-selected" : ""}`}
              >
                {item.icon} {item.label}
              </button>
            ))}
          </div>
        </div>

        <button onClick={submitCheckIn} className="btn-primary">{t("dash.checkin_submit")}</button>
        {feedback && (
          <div className="mt-4 p-4 rounded-xl bg-gradient-to-r from-electric/10 to-violet/10 border border-electric/20 text-primary text-sm font-medium whitespace-pre-line">
            {feedback}
          </div>
        )}
      </div>

      <div className="glass-card rounded-2xl p-6">
        <h3 className="text-lg font-bold mb-4">{t("dash.recent")}</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-soft/50">
            <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center text-green-600 text-sm">✓</div>
            <div className="flex-1">
              <div className="text-sm font-medium">Completed "JavaScript Arrays" lesson</div>
              <div className="text-xs text-muted">2 hours ago</div>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-xl bg-soft/50">
            <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 text-sm">📝</div>
            <div className="flex-1">
              <div className="text-sm font-medium">Created new task: "Build Todo App"</div>
              <div className="text-xs text-muted">5 hours ago</div>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-xl bg-soft/50">
            <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center text-purple-600 text-sm">🎯</div>
            <div className="flex-1">
              <div className="text-sm font-medium">Updated Frontend Developer roadmap</div>
              <div className="text-xs text-muted">1 day ago</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
