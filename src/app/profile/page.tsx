"use client";

import { useAuth } from "@/context/AuthContext";
import { LogOut, ShieldCheck, Flame, Bookmark } from "lucide-react";

export default function ProfilePage() {
  const { user, loading, loginWithGoogle, logout } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center p-6 text-sm text-slate-500">
        Loading your profile...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-[75vh] flex-col items-center justify-center px-6 text-center">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
          <ShieldCheck className="h-8 w-8" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Welcome to CampusPulse</h1>
        <p className="mt-2 max-w-xs text-sm text-slate-500">
          Sign in with Google to save your study streaks, bookmark notes, and join the campus community.
        </p>

        <button
          onClick={loginWithGoogle}
          className="mt-7 flex w-full max-w-xs items-center justify-center gap-3 rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition active:scale-[0.98] hover:bg-indigo-700"
        >
          Continue with Google
        </button>
      </div>
    );
  }

  return (
    <div className="p-5">
      <div className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-4">
        {user.photoURL ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={user.photoURL}
            alt={user.displayName || "Student"}
            referrerPolicy="no-referrer"
            className="h-14 w-14 rounded-full border-2 border-white shadow-sm"
          />
        ) : (
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-600 text-lg font-bold text-white">
            {user.displayName?.[0] || "S"}
          </div>
        )}
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-lg font-bold text-slate-900">
            {user.displayName || "Campus Student"}
          </h1>
          <p className="truncate text-xs text-slate-500">{user.email}</p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2 text-orange-500">
            <Flame className="h-4 w-4" />
            <span className="text-xs font-medium text-slate-500">Study Streak</span>
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">1 Day</p>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2 text-indigo-600">
            <Bookmark className="h-4 w-4" />
            <span className="text-xs font-medium text-slate-500">Saved Notes</span>
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">0</p>
        </div>
      </div>

      <button
        onClick={logout}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-100"
      >
        <LogOut className="h-4 w-4" />
        Sign Out
      </button>
    </div>
  );
}