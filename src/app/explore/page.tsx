"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { SYLLABUS_GUIDES, type GuideItem, type SubjectGuides } from "@/data/syllabusGuides";

export default function ExplorePage() {
  const [selectedSubject, setSelectedSubject] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeGuide, setActiveGuide] = useState<{
    subjectCode: string;
    subjectTitle: string;
    item: GuideItem;
  } | null>(null);

  const safeGuides = Array.isArray(SYLLABUS_GUIDES) ? SYLLABUS_GUIDES : [];

  const filteredSubjects = useMemo<SubjectGuides[]>(() => {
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
  }, [safeGuides, selectedSubject, searchQuery]);

  const totalReady = safeGuides.reduce(
    (sum, s) => sum + (Array.isArray(s.items) ? s.items.filter((i) => i.ready).length : 0),
    0
  );
  const totalItems = safeGuides.reduce(
    (sum, s) => sum + (Array.isArray(s.items) ? s.items.length : 0),
    0
  );

  return (
    <main className="min-h-screen w-full bg-slate-950 text-slate-100 pb-24">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white">
              BCA 3rd Semester Syllabus Guides
            </h1>
            <p className="text-sm text-slate-400">
              Cheat sheets, Unit I–V notes, and Q&amp;A PDFs ({totalReady}/{totalItems} ready)
            </p>
          </div>
          <Link
            href="/"
            className="rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-sm font-medium text-slate-100 hover:bg-slate-800"
          >
            Back to Home
          </Link>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search subject, unit, or Q&A..."
            className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-sm text-white placeholder:text-slate-400 outline-none focus:border-indigo-500 sm:max-w-sm"
          />

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedSubject("ALL")}
              className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition ${
                selectedSubject === "ALL"
                  ? "border-indigo-500 bg-indigo-600 text-white"
                  : "border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800"
              }`}
            >
              All Subjects
            </button>
            {safeGuides.map((subject) => (
              <button
                key={subject.code}
                type="button"
                onClick={() => setSelectedSubject(subject.code)}
                className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition ${
                  selectedSubject === subject.code
                    ? "border-indigo-500 bg-indigo-600 text-white"
                    : "border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800"
                }`}
              >
                {subject.code}
              </button>
            ))}
          </div>
        </div>

        {activeGuide && (
          <section className="space-y-3 rounded-xl border border-indigo-500/40 bg-slate-900 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-semibold text-white">
                  {activeGuide.subjectCode} — {activeGuide.item.label}
                </h2>
                <p className="text-xs text-slate-400">{activeGuide.subjectTitle}</p>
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
                  Close Reader
                </button>
              </div>
            </div>

            <iframe
              src={activeGuide.item.file}
              title={`${activeGuide.subjectCode} ${activeGuide.item.label}`}
              className="h-[75vh] w-full rounded-lg border border-slate-800 bg-white"
            />
          </section>
        )}

        {filteredSubjects.length === 0 ? (
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-8 text-center text-sm text-slate-400">
            No guides matched your filter. Check <code className="text-slate-200">src/data/syllabusGuides.ts</code>.
          </div>
        ) : (
          <div className="space-y-5">
            {filteredSubjects.map((subject) => {
              const readyCount = subject.items.filter((i) => i.ready).length;
              return (
                <section
                  key={subject.code}
                  className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/90 p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-lg font-semibold text-white">
                      {subject.code} — {subject.title}
                    </h2>
                    <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-xs text-slate-300">
                      {readyCount}/{subject.items.length} Ready
                    </span>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {subject.items.map((item) => (
                      <div
                        key={`${subject.code}-${item.file}`}
                        className="flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-950/70 px-3.5 py-2.5 text-sm"
                      >
                        <span className="font-medium text-slate-100">{item.label}</span>
                        {item.ready ? (
                          <div className="flex shrink-0 items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                setActiveGuide({
                                  subjectCode: subject.code,
                                  subjectTitle: subject.title,
                                  item,
                                })
                              }
                              className="rounded-md bg-indigo-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-indigo-500"
                            >
                              Read
                            </button>
                            <a
                              href={item.file}
                              target="_blank"
                              rel="noreferrer"
                              className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-medium text-slate-200 hover:bg-slate-800"
                            >
                              PDF
                            </a>
                          </div>
                        ) : (
                          <span className="text-xs text-slate-500">Coming Soon</span>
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