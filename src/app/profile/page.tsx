"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { LogOut, Flame, Bookmark, CheckCircle2, Circle, Plus, Trash2, Trophy } from "lucide-react";

interface Goal {
  id: number;
  label: string;
  done: boolean;
}

const defaultGoals: Goal[] = [
  { id: 1, label: "Revise 3BCA1 Web Designing Unit I", done: true },
  { id: 2, label: "Complete 1 Pomodoro focus session", done: false },
  { id: 3, label: "Practice 5 MySQL queries", done: false },
];

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const [savedCount] = useState<number>(() => {
    if (typeof window === "undefined") return 0;
    const saved = localStorage.getItem("cp_saved_ids");
    return saved ? JSON.parse(saved).length : 0;
  });
  const [goals, setGoals] = useState<Goal[]>(() => {
    if (typeof window === "undefined") return defaultGoals;
    const stored = localStorage.getItem("cp_goals");
    return stored ? JSON.parse(stored) : defaultGoals;
  });
  const [newGoal, setNewGoal] = useState("");

  const saveGoals = (updated: Goal[]) => {
    setGoals(updated);
    localStorage.setItem("cp_goals", JSON.stringify(updated));
  };

  const toggleGoal = (id: number) => {
    saveGoals(goals.map((g) => (g.id === id ? { ...g, done: !g.done } : g)));
  };

  const addGoal = () => {
    if (!newGoal.trim()) return;
    saveGoals([...goals, { id: Date.now(), label: newGoal.trim(), done: false }]);
    setNewGoal("");
  };

  const removeGoal = (id: number) => {
    saveGoals(goals.filter((g) => g.id !== id));
  };

  const completedCount = goals.filter((g) => g.done).length;
  const progress = goals.length ? Math.round((completedCount / goals.length) * 100) : 0;
  const xp = completedCount * 50 + savedCount * 20;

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
          <div className="flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-bold">
            <Trophy className="h-3.5 w-3.5" /> {xp} XP
          </div>
        </div>

        <div className="mt-4">
          <div className="flex justify-between text-[11px] font-medium text-indigo-100">
            <span>Daily Study Progress</span>
            <span>{progress}%</span>
          </div>
          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/20">
            <div
              className="h-full rounded-full bg-white transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-xs transition hover:-translate-y-0.5">
          <div className="flex items-center gap-2 text-orange-500">
            <Flame className="h-4 w-4" />
            <span className="text-xs font-medium text-slate-500">Study Streak</span>
          </div>
          <p className="mt-1.5 text-2xl font-extrabold text-slate-900">1 Day</p>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-xs transition hover:-translate-y-0.5">
          <div className="flex items-center gap-2 text-indigo-600">
            <Bookmark className="h-4 w-4" />
            <span className="text-xs font-medium text-slate-500">Saved Sheets</span>
          </div>
          <p className="mt-1.5 text-2xl font-extrabold text-slate-900">{savedCount}</p>
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-xs">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Today&apos;s Study Goals
        </h2>

        <div className="mt-3 flex gap-2">
          <input
            value={newGoal}
            onChange={(e) => setNewGoal(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addGoal()}
            placeholder="Add a custom study goal..."
            className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:outline-none"
          />
          <button
            onClick={addGoal}
            className="flex items-center justify-center rounded-xl bg-indigo-600 px-3 text-white transition active:scale-95"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-3 space-y-2">
          {goals.map((goal) => (
            <div
              key={goal.id}
              className="flex items-center gap-2.5 rounded-xl bg-slate-50 p-3 transition"
            >
              <button onClick={() => toggleGoal(goal.id)} className="shrink-0">
                {goal.done ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                ) : (
                  <Circle className="h-5 w-5 text-slate-300" />
                )}
              </button>
              <span
                className={`flex-1 text-xs font-medium ${
                  goal.done ? "text-slate-400 line-through" : "text-slate-800"
                }`}
              >
                {goal.label}
              </span>
              <button onClick={() => removeGoal(goal.id)} className="text-slate-300 hover:text-red-500">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={logout}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-100 active:scale-[0.99]"
      >
        <LogOut className="h-4 w-4" />
        Sign Out
      </button>
    </div>
  );
}