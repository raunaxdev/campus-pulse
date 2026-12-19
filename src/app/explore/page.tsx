"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  SYLLABUS_GUIDES,
  type GuideItem,
  type SubjectGuides,
} from "@/data/syllabusGuides";

type CategoryFilter = "ALL" | "CHEAT" | "NOTES" | "QA" | "CODE";

interface ActiveGuideState {
  subjectCode: string;
  subjectTitle: string;
  item: GuideItem;
}

const STORAGE_KEY = "campuspulse:last-guide:v1";
const LAST_GUIDE_EVENT = "campuspulse:last-guide";

let cachedRawStorage: string | null | undefined;
let cachedLastGuide: ActiveGuideState | null = null;

function subscribeToLastGuide(callback: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      callback();
    }
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(LAST_GUIDE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(LAST_GUIDE_EVENT, callback);
  };
}

function getLastGuideSnapshot(): ActiveGuideState | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRawStorage) {
      return cachedLastGuide;
    }
    cachedRawStorage = raw;
    if (!raw) {
      cachedLastGuide = null;
      return null;
    }
    const parsed = JSON.parse(raw) as Partial<ActiveGuideState>;
    if (
      parsed &&
      typeof parsed.subjectCode === "string" &&
      typeof parsed.subjectTitle === "string" &&
      parsed.item &&
      typeof parsed.item.file === "string" &&
      typeof parsed.item.label === "string"
    ) {
      cachedLastGuide = parsed as ActiveGuideState;
      return cachedLastGuide;
    }
    cachedLastGuide = null;
    return null;
  } catch {
    return cachedLastGuide;
  }
}

function getServerLastGuideSnapshot(): ActiveGuideState | null {
  return null;
}

function classifyItem(label: string): Exclude<CategoryFilter, "ALL"> {
  const lower = label.toLowerCase();
  if (lower.includes("cheat")) return "CHEAT";
  if (lower.includes("q&a") || lower.includes("question")) return "QA";
  if (
    lower.includes("diff") ||
    lower.includes("snippet") ||
    lower.includes("code")
  ) {
    return "CODE";
  }
  return "NOTES";
}

export default function ExplorePage() {
  const [selectedSubject, setSelectedSubject] = useState<string>("ALL");
  const [category, setCategory] = useState<CategoryFilter>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeGuide, setActiveGuide] = useState<ActiveGuideState | null>(null);

  const lastGuide = useSyncExternalStore(
    subscribeToLastGuide,
    getLastGuideSnapshot,
    getServerLastGuideSnapshot
  );

  useEffect(() => {
    if (!activeGuide) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveGuide(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeGuide]);

  const openGuide = (entry: ActiveGuideState) => {
    setActiveGuide(entry);
    try {
      const serialized = JSON.stringify(entry);
      cachedRawStorage = serialized;
      cachedLastGuide = entry;
      window.localStorage.setItem(STORAGE_KEY, serialized);
      window.dispatchEvent(new Event(LAST_GUIDE_EVENT));
    } catch {
      // Ignore storage errors in restricted contexts
    }
  };

  const subjectMeta = useMemo(() => {
    const guides = Array.isArray(SYLLABUS_GUIDES) ? SYLLABUS_GUIDES : [];
    return guides.map((s) => ({ code: s.code, title: s.title }));
  }, []);

  const { totalReady, totalItems } = useMemo(() => {
    const guides = Array.isArray(SYLLABUS_GUIDES) ? SYLLABUS_GUIDES : [];
    let ready = 0;
    let total = 0;
    for (const s of guides) {
      const items = Array.isArray(s.items) ? s.items : [];
      total += items.length;
      ready += items.filter((i) => i.ready).length;
    }
    return { totalReady: ready, totalItems: total };
  }, []);

  const filteredSubjects = useMemo<SubjectGuides[]>(() => {
    const guides = Array.isArray(SYLLABUS_GUIDES) ? SYLLABUS_GUIDES : [];
    const q = searchQuery.trim().toLowerCase();

    return guides
      .filter((s) => selectedSubject === "ALL" || s.code === selectedSubject)
      .map((s) => {
        const items = (Array.isArray(s.items) ? s.items : []).filter((item) => {
          const matchesCategory =
            category === "ALL" || classifyItem(item.label) === category;
          if (!matchesCategory) return false;
          if (!q) return true;
          return (
            item.label.toLowerCase().includes(q) ||
            s.code.toLowerCase().includes(q) ||
            s.title.toLowerCase().includes(q)
          );
        });
        return { ...s, items };
      })
      .filter((s) => s.items.length > 0);
  }, [selectedSubject, category, searchQuery]);

  const progressPct =
    totalItems > 0 ? Math.round((totalReady / totalItems) * 100) : 0;

  return (
    <main className="min-h-screen w-full bg-[#0c0f14] text-slate-100">
      <div className="mx-auto w-full max-w-5xl space-y-6 px-4 py-6 sm:px-6">
        <header className="cp-rise flex flex-col gap-4 rounded-2xl border border-slate-800/90 bg-[#131821] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-medium text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              BCA 3rd Sem Repository · {totalReady}/{totalItems} PDFs Ready ({progressPct}%)
            </div>
            <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Syllabus Guides &amp; Exam Pack
            </h1>
            <div className="h-1.5 w-56 overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-emerald-400 transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {lastGuide && (
              <button
                type="button"
                onClick={() => openGuide(lastGuide)}
                className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
              >
                Resume: {lastGuide.subjectCode}
              </button>
            )}
            <Link
              href="/"
              className="rounded-xl border border-slate-700/80 bg-[#1a212e] px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-slate-600"
            >
              Home
            </Link>
          </div>
        </header>

        <section className="cp-rise space-y-3 rounded-2xl border border-slate-800/80 bg-[#131821] p-4">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search unit, cheat sheet, SQL, Linux, frameset..."
            className="w-full rounded-xl border border-slate-800 bg-[#0c0f14] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-slate-500"
          />

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {(
                [
                  ["ALL", "All Formats"],
                  ["CHEAT", "Cheat Sheets"],
                  ["NOTES", "Unit Notes"],
                  ["QA", "Important Q&A"],
                  ["CODE", "Diff & Code"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setCategory(key)}
                  className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    category === key
                      ? "bg-slate-100 text-[#0c0f14]"
                      : "bg-[#0c0f14] text-slate-400 hover:text-slate-100"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex gap-1.5 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setSelectedSubject("ALL")}
                className={`shrink-0 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                  selectedSubject === "ALL"
                    ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-300"
                    : "border-slate-800 bg-[#0c0f14] text-slate-300 hover:border-slate-700"
                }`}
              >
                All Subjects
              </button>
              {subjectMeta.map((s) => (
                <button
                  key={s.code}
                  type="button"
                  onClick={() => setSelectedSubject(s.code)}
                  className={`shrink-0 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                    selectedSubject === s.code
                      ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-300"
                      : "border-slate-800 bg-[#0c0f14] text-slate-300 hover:border-slate-700"
                  }`}
                >
                  {s.code}
                </button>
              ))}
            </div>
          </div>
        </section>

        {activeGuide && (
          <section className="cp-rise space-y-3 rounded-2xl border border-slate-700 bg-[#131821] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-white">
                  {activeGuide.subjectCode} — {activeGuide.item.label}
                </h2>
                <p className="text-xs text-slate-400">
                  {activeGuide.subjectTitle}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={activeGuide.item.file}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-slate-700 bg-[#1a212e] px-3 py-1.5 text-xs font-medium text-slate-100 hover:border-slate-500"
                >
                  Open PDF
                </a>
                <button
                  type="button"
                  onClick={() => setActiveGuide(null)}
                  className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-[#0c0f14] hover:bg-white"
                >
                  Close (Esc)
                </button>
              </div>
            </div>
            <iframe
              src={activeGuide.item.file}
              title={`${activeGuide.subjectCode} ${activeGuide.item.label}`}
              className="h-[72vh] w-full rounded-xl border border-slate-800 bg-white"
            />
          </section>
        )}

        {filteredSubjects.length === 0 ? (
          <div className="rounded-2xl border border-slate-800 bg-[#131821] p-10 text-center text-sm text-slate-400">
            No matching PDFs for this filter. Reset format or subject to view all
            36 guides.
          </div>
        ) : (
          <div className="space-y-5">
            {filteredSubjects.map((subject, idx) => {
              const readyCount = subject.items.filter((i) => i.ready).length;
              return (
                <section
                  key={subject.code}
                  style={{ animationDelay: `${Math.min(idx * 45, 220)}ms` }}
                  className="cp-rise space-y-4 rounded-2xl border border-slate-800/90 bg-[#131821] p-4 sm:p-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h2 className="text-base font-semibold text-white sm:text-lg">
                        {subject.code} — {subject.title}
                      </h2>
                    </div>
                    <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                      {readyCount}/{subject.items.length} Ready
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {subject.items.map((item) => (
                      <div
                        key={`${subject.code}-${item.file}`}
                        className="group flex flex-col justify-between gap-3 rounded-xl border border-slate-800/90 bg-[#0c0f14] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-600"
                      >
                        <div className="space-y-1">
                          <span className="inline-block text-[11px] font-medium uppercase tracking-wider text-slate-500">
                            {classifyItem(item.label)}
                          </span>
                          <p className="text-sm font-medium text-slate-100">
                            {item.label}
                          </p>
                        </div>

                        {item.ready ? (
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                openGuide({
                                  subjectCode: subject.code,
                                  subjectTitle: subject.title,
                                  item,
                                })
                              }
                              className="flex-1 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-[#0c0f14] transition group-hover:bg-white"
                            >
                              Read
                            </button>
                            <a
                              href={item.file}
                              target="_blank"
                              rel="noreferrer"
                              className="rounded-lg border border-slate-700 bg-[#1a212e] px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-slate-500"
                            >
                              PDF
                            </a>
                          </div>
                        ) : (
                          <span className="text-xs text-slate-500">
                            Coming Soon
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}