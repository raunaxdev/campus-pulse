"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { LogOut, Flame, Bookmark, CheckCircle2, Circle } from "lucide-react";

const defaultGoals = [
  { id: 1, label: "Revise 1 OS topic", done: true },
  { id: 2, label: "Complete 1 Pomodoro session", done: false },
  { id: 3, label: "Practice 5 SQL queries", done: false },
];

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const [savedCount] = useState<number>(() => {
    if (typeof window === "undefined") return 0;
    const saved = localStorage.getItem("cp_saved_ids");
    return saved ? JSON.parse(saved).length : 0;
  });
  const [goals, setGoals] = useState<typeof defaultGoals>(() => {
    if (typeof window === "undefined") return defaultGoals;
    const storedGoals = localStorage.getItem("cp_goals");
    return storedGoals ? JSON.parse(storedGoals) : defaultGoals;
  });

  const toggleGoal = (id: number) => {
    const updated = goals.map((g) => (g.id === id ? { ...g, done: !g.done } : g));
    setGoals(updated);
    localStorage.setItem("cp_goals", JSON.stringify(updated));
  };

  const completedCount = goals.filter((g) => g.done).length;
  const progress = Math.round((completedCount / goals.length) * 100);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-50/50 p-4">
      <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-cyan-500 p-5 text-white shadow-sm">
        <div className="flex items-center gap-4">
          {user.photoURL ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={user.photoURL}
              alt={user.displayName || "Student"}
              referrerPolicy="no-referrer"
              className="h-14 w-14 rounded-full border-2 border-white/80 object-cover shadow-xs"
            />
          ) : (
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20 text-lg font-bold">
              {user.displayName?.[0] || "S"}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-lg font-extrabold">{user.displayName || "Campus Student"}</h1>
            <p className="truncate text-xs text-indigo-100">{user.email}</p>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex justify-between text-[11px] font-medium text-indigo-100">
            <span>Daily Study Progress</span>
            <span>{progress}%</span>
          </div>
          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/20">
            <div
              className="h-full rounded-full bg-white transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-xs">
          <div className="flex items-center gap-2 text-orange-500">
            <Flame className="h-4 w-4" />
            <span className="text-xs font-medium text-slate-500">Study Streak</span>
          </div>
          <p className="mt-1.5 text-2xl font-extrabold text-slate-900">1 Day</p>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-xs">
          <div className="flex items-center gap-2 text-indigo-600">
            <Bookmark className="h-4 w-4" />
            <span className="text-xs font-medium text-slate-500">Saved Notes</span>
          </div>
          <p className="mt-1.5 text-2xl font-extrabold text-slate-900">{savedCount}</p>
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-xs">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Today&apos;s Checklist
        </h2>
        <div className="mt-3 space-y-2.5">
          {goals.map((goal) => (
            <button
              key={goal.id}
              onClick={() => toggleGoal(goal.id)}
              className="flex w-full items-center gap-3 rounded-xl bg-slate-50 p-3 text-left transition active:scale-[0.99]"
            >
              {goal.done ? (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
              ) : (
                <Circle className="h-5 w-5 shrink-0 text-slate-300" />
              )}
              <span className={`text-xs font-medium ${goal.done ? "text-slate-400 line-through" : "text-slate-700"}`}>
                {goal.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={logout}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-100"
      >
        <LogOut className="h-4 w-4" />
        Sign Out
      </button>
    </div>
  );
}