"use client";

import { ReactNode } from "react";
import { useAuth } from "@/context/AuthContext";
import { ShieldCheck, Sparkles, BookOpen, Wrench } from "lucide-react";

export default function AuthGate({ children }: { children: ReactNode }) {
  const { user, loading, loginWithGoogle } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 p-6">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />
        <p className="mt-4 text-sm font-medium text-slate-600">Loading CampusPulse...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto flex min-h-screen max-w-md flex-col justify-between bg-white px-6 py-10">
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-cyan-500 text-white shadow-md">
            <ShieldCheck className="h-8 w-8" />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            CampusPulse
          </h1>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-500">
            Your complete student hub for exam cheat sheets, study tools, and daily productivity.
          </p>

          <div className="mt-8 w-full space-y-2.5 text-left">
            <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3">
              <BookOpen className="h-5 w-5 text-indigo-600" />
              <span className="text-xs font-semibold text-slate-700">Interactive Notes &amp; Master PDF Guide</span>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3">
              <Wrench className="h-5 w-5 text-cyan-600" />
              <span className="text-xs font-semibold text-slate-700">Pomodoro, CGPA Calc, Countdown &amp; Scratchpad</span>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3">
              <Sparkles className="h-5 w-5 text-amber-500" />
              <span className="text-xs font-semibold text-slate-700">Personal Streaks &amp; Saved Bookmarks</span>
            </div>
          </div>
        </div>

        <div>
          <button
            onClick={loginWithGoogle}
            className="flex w-full items-center justify-center gap-3 rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition active:scale-[0.98] hover:bg-indigo-700"
          >
            Continue with Google
          </button>
          <p className="mt-3 text-center text-[11px] text-slate-400">
            Sign in required to access CampusPulse workspace
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}