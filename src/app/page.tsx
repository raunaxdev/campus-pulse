"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { ArrowBigUp, Bookmark, Flame, Sparkles, X, ChevronRight } from "lucide-react";

interface Post {
  id: number;
  tag: "OS" | "Linux" | "RDBMS" | "Web";
  title: string;
  author: string;
  time: string;
  votes: number;
  content: string[];
}

const posts: Post[] = [
  {
    id: 1,
    tag: "OS",
    title: "Operating Systems — Process Scheduling Quick Sheet",
    author: "Raunak Jha",
    time: "Updated",
    votes: 14,
    content: [
      "FCFS: Runs in arrival order. Simple, but suffers from convoy effect.",
      "SJF: Minimum average waiting time. Risk of starvation for long processes.",
      "Round Robin: Preemptive with fixed time quantum. Best for time-sharing.",
      "Formulas: Turnaround = Completion - Arrival | Waiting = Turnaround - Burst.",
    ],
  },
  {
    id: 2,
    tag: "Linux",
    title: "Top Shell Programming Commands for Exams",
    author: "CampusPulse",
    time: "Updated",
    votes: 22,
    content: [
      "ls -la : List all files including hidden with permissions.",
      "chmod 755 file.sh : Set rwx for owner, rx for group & others.",
      "grep -i 'pattern' file : Case-insensitive text search.",
      "ps aux | grep name : Check active running processes.",
      "tar -czvf archive.tar.gz folder/ : Compress directory.",
    ],
  },
  {
    id: 3,
    tag: "RDBMS",
    title: "SQL Joins & Normalization Explained",
    author: "CampusPulse",
    time: "Updated",
    votes: 31,
    content: [
      "1NF: Atomic values only, no repeating groups.",
      "2NF: In 1NF + no partial dependency on composite key.",
      "3NF: In 2NF + no transitive dependency (non-key -> non-key).",
      "INNER JOIN returns matching rows; LEFT JOIN keeps all left rows.",
      "ACID: Atomicity, Consistency, Isolation, Durability.",
    ],
  },
  {
    id: 4,
    tag: "Web",
    title: "HTML5 Semantics & CSS3 Box Model Essentials",
    author: "CampusPulse",
    time: "Updated",
    votes: 18,
    content: [
      "Use semantic tags: <header>, <nav>, <main>, <article>, <footer>.",
      "Box Model order: Content -> Padding -> Border -> Margin.",
      "Flexbox is 1D (row or column); Grid is 2D (rows and columns).",
    ],
  },
];

const tags = ["All", "OS", "Linux", "RDBMS", "Web"] as const;

export default function HomePage() {
  const { user } = useAuth();
  const [selectedTag, setSelectedTag] = useState<(typeof tags)[number]>("All");
  const [likedIds, setLikedIds] = useState<number[]>(() => {
    if (typeof window === "undefined") return [];
    const saved = localStorage.getItem("cp_liked_ids");
    return saved ? JSON.parse(saved) : [];
  });
  const [savedIds, setSavedIds] = useState<number[]>(() => {
    if (typeof window === "undefined") return [];
    const saved = localStorage.getItem("cp_saved_ids");
    return saved ? JSON.parse(saved) : [];
  });
  const [activePost, setActivePost] = useState<Post | null>(null);

  const toggleLike = (id: number) => {
    const updated = likedIds.includes(id) ? likedIds.filter((i) => i !== id) : [...likedIds, id];
    setLikedIds(updated);
    localStorage.setItem("cp_liked_ids", JSON.stringify(updated));
  };

  const toggleSave = (id: number) => {
    const updated = savedIds.includes(id) ? savedIds.filter((i) => i !== id) : [...savedIds, id];
    setSavedIds(updated);
    localStorage.setItem("cp_saved_ids", JSON.stringify(updated));
  };

  const filteredPosts = selectedTag === "All" ? posts : posts.filter((p) => p.tag === selectedTag);

  return (
    <div className="min-h-screen bg-slate-50/50">
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-slate-100 bg-white/95 px-4 py-3 backdrop-blur-md">
        <div>
          <h1 className="text-lg font-extrabold tracking-tight text-indigo-600">CampusPulse</h1>
          <p className="text-[11px] text-slate-500">
            Welcome back, {user?.displayName?.split(" ")[0] || "Student"}
          </p>
        </div>
        <div className="flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-orange-600">
          <Flame className="h-3.5 w-3.5" /> 1d
        </div>
      </header>

      <div className="space-y-4 p-4">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                selectedTag === tag
                  ? "bg-indigo-600 text-white"
                  : "border border-slate-200 bg-white text-slate-600"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filteredPosts.map((post) => {
            const isLiked = likedIds.includes(post.id);
            const isSaved = savedIds.includes(post.id);

            return (
              <article
                key={post.id}
                className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"
              >
                <div onClick={() => setActivePost(post)} className="cursor-pointer">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-600">
                      {post.tag}
                    </span>
                    <span className="flex items-center gap-0.5 text-[11px] font-medium text-indigo-600">
                      Read <ChevronRight className="h-3 w-3" />
                    </span>
                  </div>
                  <h2 className="mt-2 text-sm font-bold leading-snug text-slate-900">{post.title}</h2>
                  <p className="mt-1 text-xs text-slate-500">by {post.author} • {post.time}</p>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-slate-50 pt-3">
                  <button
                    onClick={() => toggleLike(post.id)}
                    className={`flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                      isLiked ? "bg-indigo-50 text-indigo-600" : "text-slate-500 hover:bg-slate-50"
                    }`}
                  >
                    <ArrowBigUp className={`h-4 w-4 ${isLiked ? "fill-indigo-600" : ""}`} />
                    {post.votes + (isLiked ? 1 : 0)}
                  </button>

                  <button
                    onClick={() => toggleSave(post.id)}
                    className={`rounded-lg p-1.5 transition ${
                      isSaved ? "bg-amber-50 text-amber-600" : "text-slate-400 hover:bg-slate-50"
                    }`}
                    aria-label="Save note"
                  >
                    <Bookmark className={`h-4 w-4 ${isSaved ? "fill-amber-600" : ""}`} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {activePost && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-t-3xl bg-white p-5 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-600">
                  <Sparkles className="h-3 w-3" /> {activePost.tag} Cheat Sheet
                </span>
                <h3 className="mt-2 text-base font-extrabold text-slate-900">{activePost.title}</h3>
              </div>
              <button
                onClick={() => setActivePost(null)}
                className="rounded-full bg-slate-100 p-1.5 text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
              {activePost.content.map((line, i) => (
                <li key={i} className="rounded-xl bg-slate-50 p-3 text-xs leading-relaxed">
                  {line}
                </li>
              ))}
            </ul>
            <button
              onClick={() => setActivePost(null)}
              className="mt-5 w-full rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white"
            >
              Done Reading
            </button>
          </div>
        </div>
      )}
    </div>
  );
}