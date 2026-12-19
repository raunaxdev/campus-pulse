"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { ArrowBigUp, Bookmark, Flame, Sparkles, ExternalLink } from "lucide-react";

const initialPosts = [
  {
    id: 1,
    tag: "Notes",
    title: "Operating Systems — Process Scheduling Quick Sheet",
    author: "Raunak Jha",
    time: "2h ago",
    votes: 14,
  },
  {
    id: 2,
    tag: "Linux",
    title: "Top 15 Shell Programming Commands for Exams",
    author: "CampusPulse Team",
    time: "5h ago",
    votes: 22,
  },
  {
    id: 3,
    tag: "RDBMS",
    title: "SQL Joins & Normalization Explained in 2 Minutes",
    author: "Priya Verma",
    time: "1d ago",
    votes: 31,
  },
];

export default function HomePage() {
  const { user } = useAuth();
  const [likedIds, setLikedIds] = useState<number[]>([]);
  const [savedIds, setSavedIds] = useState<number[]>([]);

  const toggleLike = (id: number) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleSave = (id: number) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-slate-50/50">
      {/* Top App Bar */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-slate-100 bg-white/95 px-4 py-3 backdrop-blur-md">
        <div>
          <h1 className="text-lg font-extrabold tracking-tight text-indigo-600">
            CampusPulse
          </h1>
          <p className="text-[11px] text-slate-500">
            {user ? `Hi, ${user.displayName?.split(" ")[0]}` : "Guest Preview"}
          </p>
        </div>

        <a
          href="https://ciitm.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-600"
        >
          CIITM <ExternalLink className="h-3 w-3" />
        </a>
      </header>

      <div className="space-y-4 p-4">
        {/* Daily Streak Banner */}
        <div className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 p-4 text-white shadow-sm">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-medium text-indigo-100">
              <Sparkles className="h-3.5 w-3.5" />
              Daily Pulse
            </div>
            <h2 className="mt-1 text-base font-bold">Keep your study streak alive!</h2>
          </div>
          <div className="flex flex-col items-center rounded-xl bg-white/15 px-3 py-2 backdrop-blur-sm">
            <Flame className="h-5 w-5 text-amber-300" />
            <span className="text-xs font-bold">1d</span>
          </div>
        </div>

        {/* Feed Section */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Campus Feed
          </h3>

          {initialPosts.map((post) => {
            const isLiked = likedIds.includes(post.id);
            const isSaved = savedIds.includes(post.id);

            return (
              <article
                key={post.id}
                className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-600">
                    {post.tag}
                  </span>
                  <span className="text-[11px] text-slate-400">{post.time}</span>
                </div>

                <h4 className="mt-2.5 text-sm font-bold leading-snug text-slate-900">
                  {post.title}
                </h4>
                <p className="mt-1 text-xs text-slate-500">by {post.author}</p>

                <div className="mt-3 flex items-center justify-between border-t border-slate-50 pt-3">
                  <button
                    onClick={() => toggleLike(post.id)}
                    className={`flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                      isLiked
                        ? "bg-indigo-50 text-indigo-600"
                        : "text-slate-500 hover:bg-slate-50"
                    }`}
                  >
                    <ArrowBigUp className={`h-4 w-4 ${isLiked ? "fill-indigo-600" : ""}`} />
                    {post.votes + (isLiked ? 1 : 0)}
                  </button>

                  <button
                    onClick={() => toggleSave(post.id)}
                    className={`rounded-lg p-1.5 transition ${
                      isSaved
                        ? "bg-amber-50 text-amber-600"
                        : "text-slate-400 hover:bg-slate-50"
                    }`}
                    aria-label="Save post"
                  >
                    <Bookmark className={`h-4 w-4 ${isSaved ? "fill-amber-600" : ""}`} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}