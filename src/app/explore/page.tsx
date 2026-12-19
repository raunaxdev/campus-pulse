"use client";

import { useState } from "react";
import { FileDown, BookOpen, Cpu, Server, Database, Terminal, ChevronDown, ChevronUp } from "lucide-react";

const subjects = [
  {
    code: "3BCA1",
    title: "Web Designing",
    meta: "80 Theory + 20 Internal",
    icon: BookOpen,
    pdfs: [
      { label: "Complete Cheat Sheet (Units I–V)", file: "/guides/web-cheat-sheet.pdf" },
      { label: "Unit I — HTML, Tables & Frames", file: "/guides/web-unit-1.pdf" },
      { label: "Unit II — CSS & JavaScript", file: "/guides/web-unit-2.pdf" },
      { label: "Unit III — WYSIWYG & Images", file: "/guides/web-unit-3.pdf" },
      { label: "Unit IV — Accessible Tables & Frames", file: "/guides/web-unit-4.pdf" },
      { label: "Unit V — Web Hosting & FTP", file: "/guides/web-unit-5.pdf" },
      { label: "Important Exam Q&A Bank", file: "/guides/web-important-qa.pdf" },
      { label: "Differences & Code Snippets", file: "/guides/web-diff-code.pdf" },
    ],
  },
  {
    code: "3BCA2",
    title: "Operating Systems",
    meta: "80 Theory + 20 Internal",
    icon: Cpu,
    pdfs: [
      { label: "Units I–V Master Syllabus Summary", file: "/guides/os-cheat-sheet.pdf" },
    ],
  },
  {
    code: "3BCA3(A)",
    title: "Linux Server Admin",
    meta: "80 Theory + 20 Internal",
    icon: Server,
    pdfs: [
      { label: "Units I–V Master Syllabus Summary", file: "/guides/linux-admin-cheat-sheet.pdf" },
    ],
  },
  {
    code: "3BCA4",
    title: "RDBMS using MySQL",
    meta: "40 Theory + 10 Internal",
    icon: Database,
    pdfs: [
      { label: "Units I–V Master Syllabus Summary", file: "/guides/mysql-cheat-sheet.pdf" },
    ],
  },
  {
    code: "3BCA5(A)",
    title: "Linux & Shell Programming",
    meta: "40 Theory + 10 Internal",
    icon: Terminal,
    pdfs: [
      { label: "Units I–V Master Syllabus Summary", file: "/guides/linux-shell-cheat-sheet.pdf" },
    ],
  },
];

export default function ExplorePage() {
  const [openCode, setOpenCode] = useState<string>("3BCA1");

  return (
    <div className="min-h-screen bg-slate-50/50 p-4">
      <header className="mb-4">
        <h1 className="text-xl font-extrabold text-slate-900">Study Vault</h1>
        <p className="text-xs text-slate-500">MCU BCA 3rd Sem • Separate Subject PDF Library</p>
      </header>

      <div className="space-y-3">
        {subjects.map((sub) => {
          const Icon = sub.icon;
          const isOpen = openCode === sub.code;
          return (
            <div
              key={sub.code}
              className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-xs transition-all"
            >
              <button
                onClick={() => setOpenCode(isOpen ? "" : sub.code)}
                className="flex w-full items-center gap-3.5 p-4 text-left transition active:bg-slate-50"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
                    {sub.code}
                  </span>
                  <h2 className="truncate text-sm font-bold text-slate-900">{sub.title}</h2>
                  <p className="text-[11px] text-slate-500">{sub.meta}</p>
                </div>
                {isOpen ? (
                  <ChevronUp className="h-4 w-4 text-slate-400" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-slate-400" />
                )}
              </button>

              {isOpen && (
                <div className="space-y-2 border-t border-slate-100 bg-slate-50/60 p-3">
                  {sub.pdfs.map((pdf) => (
                    <a
                      key={pdf.label}
                      href={pdf.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-800 transition hover:border-indigo-300 hover:text-indigo-600 active:scale-[0.99]"
                    >
                      <span className="truncate">{pdf.label}</span>
                      <FileDown className="h-4 w-4 shrink-0 text-indigo-600" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}