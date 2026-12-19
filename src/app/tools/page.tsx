"use client";

import { useState, useEffect } from "react";
import { Timer, Play, Pause, RotateCcw, Sparkles, Lock } from "lucide-react";

const upcomingDrops = [
  { day: "Day 2", title: "CGPA & SGPA Calculator", desc: "Instant semester grade calculation" },
  { day: "Day 3", title: "Exam Countdown", desc: "Track days left for BCA exams" },
  { day: "Day 4", title: "Quick Markdown Notes", desc: "Fast offline-ready scratchpad" },
];

export default function ToolsPage() {
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 25 * 60;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  const resetTimer = () => {
    setIsRunning(false);
    setSecondsLeft(25 * 60);
  };

  return (
    <div className="min-h-screen bg-slate-50/50 p-4">
      <header className="mb-4">
        <h1 className="text-xl font-extrabold text-slate-900">Daily Tools</h1>
        <p className="text-xs text-slate-500">New student mini-feature added every day</p>
      </header>

      {/* Day 1 Live Tool: Pomodoro Focus Timer */}
      <section className="rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-indigo-600">
            <Timer className="h-5 w-5" />
            <h2 className="text-sm font-bold">Pomodoro Focus Timer</h2>
          </div>
          <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-600">
            DAY 1 LIVE
          </span>
        </div>

        <div className="my-6 text-center">
          <div className="font-mono text-5xl font-extrabold tracking-tight text-slate-900">
            {formattedTime}
          </div>
          <p className="mt-1 text-xs text-slate-400">25 min deep study session</p>
        </div>

        <div className="flex items-center justify-center gap-3">
          <button
            onClick={() => setIsRunning((prev) => !prev)}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition active:scale-[0.98] hover:bg-indigo-700"
          >
            {isRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {isRunning ? "Pause" : "Start Focus"}
          </button>
          <button
            onClick={resetTimer}
            className="flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-3 text-slate-600 transition hover:bg-slate-100"
            aria-label="Reset timer"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* Upcoming Daily Drops */}
      <section className="mt-6 space-y-3">
        <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
          <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
          Upcoming Drops
        </div>

        {upcomingDrops.map((drop) => (
          <div
            key={drop.day}
            className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-4 opacity-80"
          >
            <div>
              <span className="text-[10px] font-bold text-indigo-600">{drop.day}</span>
              <h3 className="text-sm font-bold text-slate-800">{drop.title}</h3>
              <p className="text-xs text-slate-500">{drop.desc}</p>
            </div>
            <Lock className="h-4 w-4 text-slate-300" />
          </div>
        ))}
      </section>
    </div>
  );
}