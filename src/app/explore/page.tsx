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

  const filteredSubjects = useMemo<SubjectGuides[]>(() => {
    const q = searchQuery.trim().toLowerCase();

    return SYLLABUS_GUIDES.filter((subject) => {
      if (selectedSubject !== "ALL" && subject.code !== selectedSubject) {
        return false;
      }
      if (!q) return true;

      const matchesSubject =
        subject.code.toLowerCase().includes(q) ||
        subject.title.toLowerCase().includes(q);
      const matchesItem = subject.items.some((item) =>
        item.label.toLowerCase().includes(q)
      );
      return matchesSubject || matchesItem;
    }).map((subject) => {
      if (!q) return subject;
      const matchesSubject =
        subject.code.toLowerCase().includes(q) ||
        subject.title.toLowerCase().includes(q);
      if (matchesSubject) return subject;

      return {
        ...subject,
        items: subject.items.filter((item) => item.label.toLowerCase().includes(q)),
      };
    });
  }, [selectedSubject, searchQuery]);

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            BCA 3rd Semester Syllabus Guides
          </h1>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Cheat sheets, Unit I–V notes, and important Q&amp;A PDFs for CampusPulse.
          </p>
        </div>
        <Link
          href="/"
          className="rounded-md border px-3 py-1.5 text-sm font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800"
        >
          Back to Home
        </Link>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search subject, unit, or Q&A..."
          className="w-full max-w-sm rounded-md border px-3 py-2 text-sm outline-none focus:ring-2"
        />

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedSubject("ALL")}
            className={`rounded-md border px-3 py-1.5 text-sm ${
              selectedSubject === "ALL" ? "bg-black text-white dark:bg-white dark:text-black" : ""
            }`}
          >
            All Subjects
          </button>
          {SYLLABUS_GUIDES.map((subject) => (
            <button
              key={subject.code}
              type="button"
              onClick={() => setSelectedSubject(subject.code)}
              className={`rounded-md border px-3 py-1.5 text-sm ${
                selectedSubject === subject.code
                  ? "bg-black text-white dark:bg-white dark:text-black"
                  : ""
              }`}
            >
              {subject.code}
            </button>
          ))}
        </div>
      </div>

      {activeGuide && (
        <section className="space-y-3 rounded-xl border p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold">
                {activeGuide.subjectCode} — {activeGuide.item.label}
              </h2>
              <p className="text-xs text-neutral-500">{activeGuide.subjectTitle}</p>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={activeGuide.item.file}
                target="_blank"
                rel="noreferrer"
                className="rounded-md border px-3 py-1 text-xs font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800"
              >
                Open in New Tab
              </a>
              <button
                type="button"
                onClick={() => setActiveGuide(null)}
                className="rounded-md border px-3 py-1 text-xs font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800"
              >
                Close Reader
              </button>
            </div>
          </div>

          <iframe
            src={activeGuide.item.file}
            title={`${activeGuide.subjectCode} ${activeGuide.item.label}`}
            className="h-[75vh] w-full rounded-lg border"
          />
        </section>
      )}

      <div className="space-y-6">
        {filteredSubjects.map((subject) => (
          <section key={subject.code} className="space-y-3 rounded-xl border p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">
                {subject.code} — {subject.title}
              </h2>
              <span className="text-xs text-neutral-500">
                {subject.items.filter((i) => i.ready).length}/{subject.items.length} Ready
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {subject.items.map((item) => (
                <div
                  key={item.file}
                  className="flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-sm"
                >
                  <span className="font-medium">{item.label}</span>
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
                        className="rounded border px-2 py-1 text-xs hover:bg-neutral-100 dark:hover:bg-neutral-800"
                      >
                        Read
                      </button>
                      <a
                        href={item.file}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded border px-2 py-1 text-xs hover:bg-neutral-100 dark:hover:bg-neutral-800"
                      >
                        PDF
                      </a>
                    </div>
                  ) : (
                    <span className="text-xs text-neutral-500">Coming Soon</span>
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}