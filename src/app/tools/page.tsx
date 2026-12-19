"use client";

import { useState, useEffect } from "react";
import { Timer, Play, Pause, RotateCcw, Calculator, CalendarDays, StickyNote, Plus, Trash2 } from "lucide-react";

type ToolTab = "pomodoro" | "cgpa" | "countdown" | "notes";

export default function ToolsPage() {
  const [activeTab, setActiveTab] = useState<ToolTab>("pomodoro");
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 25 * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [isRunning]);

  const [subjects, setSubjects] = useState([
    { name: "3BCA1 Web", credits: 4, grade: 9 },
    { name: "3BCA2 OS", credits: 5, grade: 8 },
  ]);
  const totalCredits = subjects.reduce((sum, s) => sum + Number(s.credits || 0), 0);
  const sgpa = totalCredits
    ? (subjects.reduce((sum, s) => sum + Number(s.credits || 0) * Number(s.grade || 0), 0) / totalCredits).toFixed(2)
    : "0.00";

  const [examTitle, setExamTitle] = useState<string>(() => {
    if (typeof window === "undefined") return "BCA 3rd Sem Exams";
    return localStorage.getItem("cp_exam_title") || "BCA 3rd Sem Exams";
  });
  const [examDate, setExamDate] = useState<string>(() => {
    if (typeof window === "undefined") return "";
    return localStorage.getItem("cp_exam_date") || "";
  });
  const [now] = useState<number>(() => Date.now());
  const daysLeft = examDate
    ? Math.max(0, Math.ceil((new Date(examDate).getTime() - now) / (1000 * 60 * 60 * 24)))
    : null;

  const [noteText, setNoteText] = useState<string>(() => {
    if (typeof window === "undefined") return "";
    return localStorage.getItem("cp_scratchpad") || "";
  });

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  return (
    <div className="min-h-screen bg-slate-50/50 p-4">
      <header className="mb-4">
        <h1 className="text-xl font-extrabold text-slate-900">Productivity Suite</h1>
        <p className="text-xs text-slate-500">All interactive student tools unlocked</p>
      </header>

      <div className="mb-4 grid grid-cols-4 gap-1.5 rounded-2xl bg-slate-100 p-1">
        {[
          { id: "pomodoro", label: "Timer", icon: Timer },
          { id: "cgpa", label: "CGPA", icon: Calculator },
          { id: "countdown", label: "Exam", icon: CalendarDays },
          { id: "notes", label: "Notes", icon: StickyNote },
        ].map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as ToolTab)}
              className={`flex flex-col items-center gap-1 rounded-xl py-2 text-[11px] font-semibold transition active:scale-95 ${
                active ? "bg-white text-indigo-600 shadow-xs" : "text-slate-500"
              }`}
            >
              <Icon className="h-4 w-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {activeTab === "pomodoro" && (
        <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-xs">
          <div className="flex justify-center gap-2">
            {[25, 15, 5].map((m) => (
              <button
                key={m}
                onClick={() => {
                  setIsRunning(false);
                  setSecondsLeft(m * 60);
                }}
                className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-indigo-50 hover:text-indigo-600"
              >
                {m}m
              </button>
            ))}
          </div>
          <div className="my-6 text-center font-mono text-5xl font-extrabold text-slate-900">
            {mins}:{secs}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setIsRunning((p) => !p)}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white transition active:scale-[0.98]"
            >
              {isRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {isRunning ? "Pause" : "Start Focus"}
            </button>
            <button
              onClick={() => {
                setIsRunning(false);
                setSecondsLeft(25 * 60);
              }}
              className="rounded-xl border border-slate-200 bg-slate-50 px-4 text-slate-700"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </section>
      )}

      {activeTab === "cgpa" && (
        <section className="space-y-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-xs">
          <div className="rounded-xl bg-indigo-50 p-4 text-center">
            <p className="text-xs font-medium text-indigo-600">Estimated SGPA</p>
            <p className="mt-1 text-3xl font-extrabold text-indigo-700">{sgpa}</p>
          </div>
          {subjects.map((sub, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <input
                value={sub.name}
                onChange={(e) => {
                  const copy = [...subjects];
                  copy[idx].name = e.target.value;
                  setSubjects(copy);
                }}
                placeholder="Subject"
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-900 placeholder:text-slate-400"
              />
              <input
                type="number"
                value={sub.credits}
                onChange={(e) => {
                  const copy = [...subjects];
                  copy[idx].credits = Number(e.target.value);
                  setSubjects(copy);
                }}
                className="w-16 rounded-lg border border-slate-300 bg-white px-2 py-2 text-xs text-slate-900"
              />
              <input
                type="number"
                min={0}
                max={10}
                value={sub.grade}
                onChange={(e) => {
                  const copy = [...subjects];
                  copy[idx].grade = Number(e.target.value);
                  setSubjects(copy);
                }}
                className="w-16 rounded-lg border border-slate-300 bg-white px-2 py-2 text-xs text-slate-900"
              />
              <button
                onClick={() => setSubjects(subjects.filter((_, i) => i !== idx))}
                className="p-2 text-red-500"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
          <button
            onClick={() => setSubjects([...subjects, { name: "", credits: 4, grade: 8 }])}
            className="flex w-full items-center justify-center gap-1 rounded-xl border border-dashed border-indigo-300 py-2.5 text-xs font-semibold text-indigo-600"
          >
            <Plus className="h-3.5 w-3.5" /> Add Subject
          </button>
        </section>
      )}

      {activeTab === "countdown" && (
        <section className="space-y-3 rounded-2xl border border-slate-100 bg-white p-5 shadow-xs">
          <input
            value={examTitle}
            onChange={(e) => {
              setExamTitle(e.target.value);
              localStorage.setItem("cp_exam_title", e.target.value);
            }}
            placeholder="Exam name"
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none"
          />
          <input
            type="date"
            value={examDate}
            onChange={(e) => {
              setExamDate(e.target.value);
              localStorage.setItem("cp_exam_date", e.target.value);
            }}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-900 focus:border-indigo-500 focus:outline-none"
          />
          <div className="rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 p-5 text-center text-white">
            <p className="text-xs font-medium text-indigo-100">{examTitle}</p>
            <p className="mt-1 text-4xl font-extrabold">{daysLeft !== null ? `${daysLeft}d` : "--"}</p>
            <p className="mt-1 text-[11px] text-indigo-100">
              {daysLeft !== null ? "days remaining" : "Pick your exam date above"}
            </p>
          </div>
        </section>
      )}

      {activeTab === "notes" && (
        <section className="rounded-2xl border border-slate-100 bg-white p-4 shadow-xs">
          <textarea
            value={noteText}
            onChange={(e) => {
              setNoteText(e.target.value);
              localStorage.setItem("cp_scratchpad", e.target.value);
            }}
            rows={9}
            placeholder="Write quick formulas, revision points, or tasks... (Auto-saved)"
            className="w-full resize-none rounded-xl border border-slate-300 bg-white p-3 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none"
          />
          <p className="mt-2 text-right text-[11px] text-slate-400">Saved automatically on your device</p>
        </section>
      )}
    </div>
  );
}