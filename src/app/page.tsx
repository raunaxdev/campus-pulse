"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { ArrowBigUp, Bookmark, Flame, Sparkles, X, ChevronRight } from "lucide-react";
interface Post {
  id: number;
  code: "3BCA1" | "3BCA2" | "3BCA3" | "3BCA4" | "3BCA5";
  tag: string;
  title: string;
  author: string;
  votes: number;
  content: string[];
}

const posts: Post[] = [
  {
    id: 1,
    code: "3BCA1",
    tag: "Web Designing",
    title: "3BCA1 — Complete Units I–V Quick Cheat Sheet",
    author: "CampusPulse",
    votes: 42,
    content: [
      "Unit I: HTTP (stateless request/response), HTML tags, Lists (ul/ol/dl), Links (relative, absolute, mailto), Image Maps (<map>+<area>), Tables (rowspan/colspan), Framesets.",
      "Unit II: Inline/Internal/External CSS, #id vs .class, JS var/let/const, == vs ===, Event Model, try...catch, Date object & call() method.",
      "Unit III: WYSIWYG editors (Dreamweaver, Expression Web, Amaya, CoffeeCup), Image optimization (GIF 256 colors, PNG alpha, JPG 60–80%).",
      "Unit IV: Accessible tables (<caption>, <thead>, <th scope='col|row'>), CSS border-collapse & zebra striping, frame targets (_blank, _self, _parent, _top).",
      "Unit V: Domain & DNS ('Internet ki Phonebook'), Hosting (Shared, VPS, Dedicated, Cloud), FTP (Port 21 control / 20 data, ls, get, put, FileZilla).",
    ],
  },
  {
    id: 2,
    code: "3BCA2",
    tag: "Operating Systems",
    title: "3BCA2 — CPU Scheduling, Deadlocks & Paging Sheet",
    author: "CampusPulse",
    votes: 35,
    content: [
      "Unit I: Batch, Multiprogramming, Time-Sharing, Real-Time OS, System Calls & Kernel vs User mode.",
      "Unit II: Process State Diagram, PCB, Scheduling (FCFS, SJF, Priority, Round Robin). Turnaround = CT - AT | Waiting = TAT - BT.",
      "Unit III: Critical Section, Semaphores (wait/signal), 4 Deadlock Conditions (Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait), Banker's Algorithm.",
      "Unit IV: Logical vs Physical Address, Paging, Segmentation, Virtual Memory, Demand Paging, Page Replacement (FIFO, LRU, Optimal).",
      "Unit V: Disk Scheduling (FCFS, SSTF, SCAN, C-SCAN, LOOK), Directory structures & File protection.",
    ],
  },
  {
    id: 3,
    code: "3BCA3",
    tag: "Linux Server Admin",
    title: "3BCA3(A) — Admin, Networking & Servers Quick Sheet",
    author: "CampusPulse",
    votes: 28,
    content: [
      "Unit I: Linux standard directories (/etc, /var, /home, /bin), file commands (cd, ls, cp, mv, rm, cmp, comm, df -h).",
      "Unit II: Pipes (|), redirection (> >> <), nice, cron, at, ps, kill, wc, cut, dd, vi/vim, grep, egrep, sed.",
      "Unit III: Shell scripting basics, installation, hard drive partitioning, boot/startup & shutdown logs.",
      "Unit IV: useradd, userdel, passwd, chmod, chown, groupadd, su, mount, ifconfig, netstat, TCP/IP & DNS basics.",
      "Unit V: Configuring Mail server, DNS (BIND), Remote access (SSH), FTP (vsftpd), Apache Web Server, VNC Server.",
    ],
  },
  {
    id: 4,
    code: "3BCA4",
    tag: "RDBMS (MySQL)",
    title: "3BCA4 — MySQL Queries, Logs, Backup & Replication",
    author: "CampusPulse",
    votes: 31,
    content: [
      "Unit I: DML/DDL/TCL queries, Joins (INNER, LEFT, RIGHT), UNION, MySQL logs (Error, Query, Slow Query, Binlog, Relay Log).",
      "Unit II: Client/Server architecture, mysqladmin, MySQL Workbench, Table-level vs Row-level locking, Deadlocks.",
      "Unit III: Table maintenance (ANALYZE, CHECK, OPTIMIZE, REPAIR), Information/Performance Schema, mysqldump, LOAD DATA INFILE.",
      "Unit IV: Master-Slave & Master-Master Replication, CREATE/DROP USER, GRANT/REVOKE privileges, Routines & Triggers.",
      "Unit V: Memory allocation, Securing MySQL (OS, file, network), Query optimization using EXPLAIN & SHOW WARNINGS.",
    ],
  },
  {
    id: 5,
    code: "3BCA5",
    tag: "Linux & Shell",
    title: "3BCA5(A) — Bash Scripting & Regex Filters Sheet",
    author: "CampusPulse",
    votes: 26,
    content: [
      "Unit I: Unix/Linux architecture (Hardware -> Kernel -> Shell -> Utilities), flavors, directories & core file commands.",
      "Unit II: cat, cmp, comm, df, du, pipes, I/O redirection, background (&) vs foreground processes.",
      "Unit III: nice, at, cron, kill, ps, who, sleep, lp/lpr, touch, wc, cut, dd, bc & expr math commands.",
      "Unit IV: vi/vim modes (Normal, Insert, Command), Bash scripting (read, if-else, for, while, case, $1 $2 $@ $# variables).",
      "Unit V: Simple filters (pr, head, tail, cut, paste, sort, uniq, tr) & Regex filters (grep, egrep, awk, sed).",
    ],
  },
];

const codes = ["All", "3BCA1", "3BCA2", "3BCA3", "3BCA4", "3BCA5"] as const;

export default function HomePage() {
  const { user } = useAuth();
  const [selectedCode, setSelectedCode] = useState<(typeof codes)[number]>("All");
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

  const filteredPosts = selectedCode === "All" ? posts : posts.filter((p) => p.code === selectedCode);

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
          {codes.map((code) => (
            <button
              key={code}
              onClick={() => setSelectedCode(code)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 active:scale-95 ${
                selectedCode === code
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-indigo-200"
              }`}
            >
              {code}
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
                className="rounded-2xl border border-slate-100 bg-white p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm"
              >
                <div onClick={() => setActivePost(post)} className="cursor-pointer">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-600">
                      {post.code} • {post.tag}
                    </span>
                    <span className="flex items-center gap-0.5 text-[11px] font-semibold text-indigo-600">
                      Open Sheet <ChevronRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <h2 className="mt-2 text-sm font-bold leading-snug text-slate-900">{post.title}</h2>
                  <p className="mt-1 text-xs text-slate-500">All 5 Units Wrapped • Ready for Exams</p>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-slate-50 pt-3">
                  <button
                    onClick={() => toggleLike(post.id)}
                    className={`flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition active:scale-95 ${
                      isLiked ? "bg-indigo-50 text-indigo-600" : "text-slate-500 hover:bg-slate-50"
                    }`}
                  >
                    <ArrowBigUp className={`h-4 w-4 ${isLiked ? "fill-indigo-600" : ""}`} />
                    {post.votes + (isLiked ? 1 : 0)}
                  </button>

                  <button
                    onClick={() => toggleSave(post.id)}
                    className={`rounded-lg p-1.5 transition active:scale-95 ${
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
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/45 backdrop-blur-xs"
          onClick={() => setActivePost(null)}
        >
          <div
            className="max-h-[82vh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-white p-5 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-600">
                  <Sparkles className="h-3 w-3" /> {activePost.code} Cheat Sheet
                </span>
                <h3 className="mt-2 text-base font-extrabold text-slate-900">{activePost.title}</h3>
              </div>
              <button
                onClick={() => setActivePost(null)}
                className="rounded-full bg-slate-100 p-1.5 text-slate-600 transition active:scale-90"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <ul className="mt-4 space-y-2.5">
              {activePost.content.map((line, i) => (
                <li key={i} className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs leading-relaxed text-slate-700">
                  {line}
                </li>
              ))}
            </ul>
            <button
              onClick={() => setActivePost(null)}
              className="mt-5 w-full rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white transition active:scale-[0.98]"
            >
              Done Reading
            </button>
          </div>
        </div>
      )}
    </div>
  );
}