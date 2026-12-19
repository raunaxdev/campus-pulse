"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  SYLLABUS_GUIDES,
  type GuideItem,
  type SubjectGuides,
} from "@/data/syllabusGuides";

export default function ExplorePage() {
  const [selectedSubject, setSelectedSubject] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeGuide, setActiveGuide] = useState<{
    subjectCode: string;
    subjectTitle: string;
    item: GuideItem;
  } | null>(null);

  const subjectCodes = useMemo(() => {
    const safeGuides = Array.isArray(SYLLABUS_GUIDES) ? SYLLABUS_GUIDES : [];
    return safeGuides.map((subject) => ({
      code: subject.code,
      title: subject.title,
    }));
  }, []);

  const { totalReady, totalItems } = useMemo(() => {
    const safeGuides = Array.isArray(SYLLABUS_GUIDES) ? SYLLABUS_GUIDES : [];
    let ready = 0;
    let total = 0;

    for (const subject of safeGuides) {
      const items = Array.isArray(subject.items) ? subject.items : [];
      total += items.length;
      ready += items.filter((item) => item.ready).length;
    }

    return { totalReady: ready, totalItems: total };
  }, []);

  const filteredSubjects = useMemo<SubjectGuides[]>(() => {
    const safeGuides = Array.isArray(SYLLABUS_GUIDES) ? SYLLABUS_GUIDES : [];
    const q = searchQuery.trim().toLowerCase();

    return safeGuides
      .filter((subject) => {
        if (selectedSubject !== "ALL" && subject.code !== selectedSubject) {
          return false;
        }
        const items = Array.isArray(subject.items) ? subject.items : [];
        if (!q) return true;

        const matchesSubject =
          subject.code.toLowerCase().includes(q) ||
          subject.title.toLowerCase().includes(q);
        const matchesItem = items.some((item) =>
          item.label.toLowerCase().includes(q)
        );
        return matchesSubject || matchesItem;
      })
      .map((subject) => {
        const items = Array.isArray(subject.items) ? subject.items : [];
        if (!q) return { ...subject, items };

        const matchesSubject =
          subject.code.toLowerCase().includes(q) ||
          subject.title.toLowerCase().includes(q);
        if (matchesSubject) return { ...subject, items };

        return {
          ...subject,
          items: items.filter((item) => item.label.toLowerCase().includes(q)),
        };
      });
  }, [selectedSubject, searchQuery]);

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#070913] pb-28 text-slate-100">
      <div className="mx-auto w-full max-w-5xl space-y-6 px-4 py-6 sm:px-6">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/90 pb-4">
          <div className="min-w-0">
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              BCA 3rd Semester Syllabus Guides
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Cheat sheets, Unit I–V notes, and Q&amp;A PDFs ({totalReady}/{totalItems} ready)
            </p>
          </div>
          <Link
            href="/"
            className="shrink-0 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-sm font-medium text-slate-100 transition hover:bg-slate-800"
          >
            Back to Home
          </Link>
        </header>

        <section className="space-y-3">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search subject, unit, or Q&A..."
            className="w-full rounded-xl border border-slate-800 bg-slate-900/90 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 outline-none focus:border-indigo-500"
          />

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedSubject("ALL")}
              className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
                selectedSubject === "ALL"
                  ? "border-indigo-500 bg-indigo-600 text-white"
                  : "border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800"
              }`}
            >
              All Subjects
            </button>
            {subjectCodes.map((subject) => (
              <button
                key={subject.code}
                type="button"
                onClick={() => setSelectedSubject(subject.code)}
                className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  selectedSubject === subject.code
                    ? "border-indigo-500 bg-indigo-600 text-white"
                    : "border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800"
                }`}
              >
                {subject.code}
              </button>
            ))}
          </div>
        </section>

        {activeGuide && (
          <section className="space-y-3 rounded-2xl border border-indigo-500/40 bg-slate-900 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <h2 className="truncate text-base font-semibold text-white">
                  {activeGuide.subjectCode} — {activeGuide.item.label}
                </h2>
                <p className="truncate text-xs text-slate-400">
                  {activeGuide.subjectTitle}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={activeGuide.item.file}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-700"
                >
                  Open in New Tab
                </a>
                <button
                  type="button"
                  onClick={() => setActiveGuide(null)}
                  className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-700"
                >
                  Close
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
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-8 text-center text-sm text-slate-400">
            No guides matched your filter.
          </div>
        ) : (
          <div className="space-y-5">
            {filteredSubjects.map((subject) => {
              const readyCount = subject.items.filter((i) => i.ready).length;
              return (
                <section
                  key={subject.code}
                  className="space-y-4 rounded-2xl border border-slate-800/90 bg-[#0d1122] p-4 sm:p-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="text-base font-semibold text-white sm:text-lg">
                      {subject.code} — {subject.title}
                    </h2>
                    <span className="shrink-0 rounded-full border border-slate-700 bg-slate-800/90 px-3 py-1 text-xs font-medium text-slate-200">
                      {readyCount}/{subject.items.length} Ready
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {subject.items.map((item) => (
                      <div
                        key={`${subject.code}-${item.file}`}
                        className="flex min-w-0 flex-col justify-between gap-3 rounded-xl border border-slate-800 bg-[#080b16] p-3.5"
                      >
                        <span className="line-clamp-2 text-sm font-medium text-slate-100">
                          {item.label}
                        </span>

                        {item.ready ? (
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                setActiveGuide({
                                  subjectCode: subject.code,
                                  subjectTitle: subject.title,
                                  item,
                                })
                              }
                              className="flex-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-center text-xs font-semibold text-white transition hover:bg-indigo-500"
                            >
                              Read
                            </button>
                            <a
                              href={item.file}
                              target="_blank"
                              rel="noreferrer"
                              className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:bg-slate-800"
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