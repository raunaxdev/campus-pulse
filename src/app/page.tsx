"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { SYLLABUS_GUIDES, type GuideItem } from "@/data/syllabusGuides";
import { useAuth } from "@/context/AuthContext";

interface LastGuideState {
  subjectCode: string;
  subjectTitle: string;
  item: GuideItem;
}

interface SubjectSheet {
  code: string;
  title: string;
  examWindow: string;
  units: { unit: string; topics: string; highYield: string }[];
  ytAngle: string;
  ytTitle: string;
}

const STORAGE_KEY = "campuspulse:last-guide:v1";
const RATINGS_KEY = "campuspulse:subject-ratings:v1";
const LAST_GUIDE_EVENT = "campuspulse:last-guide";
const RATINGS_EVENT = "campuspulse:subject-ratings";

let cachedRaw: string | null | undefined;
let cachedParsed: LastGuideState | null = null;

let cachedRatingsRaw: string | null | undefined;
let cachedRatings: Record<string, number> = {};

function subscribeLastGuide(callback: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY || e.key === null) callback();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(LAST_GUIDE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(LAST_GUIDE_EVENT, callback);
  };
}

function getLastGuideSnapshot(): LastGuideState | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = null;
      return null;
    }
    const parsed = JSON.parse(raw) as Partial<LastGuideState>;
    if (
      parsed &&
      typeof parsed.subjectCode === "string" &&
      typeof parsed.subjectTitle === "string" &&
      parsed.item &&
      typeof parsed.item.file === "string" &&
      typeof parsed.item.label === "string"
    ) {
      cachedParsed = parsed as LastGuideState;
      return cachedParsed;
    }
    cachedParsed = null;
    return null;
  } catch {
    return cachedParsed;
  }
}

function getServerLastGuideSnapshot(): LastGuideState | null {
  return null;
}

function subscribeRatings(callback: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === RATINGS_KEY || e.key === null) callback();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(RATINGS_EVENT, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(RATINGS_EVENT, callback);
  };
}

function getRatingsSnapshot(): Record<string, number> {
  try {
    const raw = window.localStorage.getItem(RATINGS_KEY);
    if (raw === cachedRatingsRaw) return cachedRatings;
    cachedRatingsRaw = raw;
    if (!raw) {
      cachedRatings = {};
      return cachedRatings;
    }
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const clean: Record<string, number> = {};
    for (const [key, val] of Object.entries(parsed)) {
      if (typeof val === "number" && val >= 1 && val <= 5) {
        clean[key] = val;
      }
    }
    cachedRatings = clean;
    return cachedRatings;
  } catch {
    return cachedRatings;
  }
}

function getServerRatingsSnapshot(): Record<string, number> {
  return {};
}

const FULL_SHEETS: SubjectSheet[] = [
  {
    code: "3BCA1",
    title: "Web Designing",
    examWindow: "Dec 2026",
    ytAngle: "Live HTML/CSS/JS traps + frameset & image-map one-shot.",
    ytTitle: "Web Designing in 45 Mins: Frames, CSS & JS Exam Booster",
    units: [
      {
        unit: "Unit I",
        topics: "HTTP vs HTTPS, body attributes, lists, links, image maps, tables & spacers.",
        highYield: "rowspan/colspan + <map>/<area> coords",
      },
      {
        unit: "Unit II",
        topics: "Inline/Internal/External CSS, #id vs .class, hover nav, JS events, try/catch, call().",
        highYield: "== vs === & Date/Array methods",
      },
      {
        unit: "Unit III",
        topics: "WYSIWYG editors, site folder workflow, GIF vs PNG vs JPG compression.",
        highYield: "Save for Web transparency & alpha",
      },
      {
        unit: "Unit IV",
        topics: "Accessible tables (<caption>, <thead>, scope), CSS zebra rows, framesets & targets.",
        highYield: "_blank / _self / _parent / _top",
      },
      {
        unit: "Unit V",
        topics: "Domains, DNS resolution, Shared/VPS/Dedicated/Cloud hosting, FTP & FileZilla.",
        highYield: "Port 21 control / Port 20 data",
      },
    ],
  },
  {
    code: "3BCA2",
    title: "Operating Systems",
    examWindow: "Dec 2026",
    ytAngle: "CPU scheduling dry-runs + deadlock banker intuition.",
    ytTitle: "OS Exam Marathon: FCFS, SJF, Deadlocks & Paging",
    units: [
      {
        unit: "Unit I",
        topics: "OS types, system calls, kernel vs user mode, process states & PCB.",
        highYield: "Context switch overhead",
      },
      {
        unit: "Unit II",
        topics: "FCFS, SJF, SRTF, Round Robin, priority scheduling & Gantt charts.",
        highYield: "Turnaround vs Waiting time",
      },
      {
        unit: "Unit III",
        topics: "Semaphores, mutex, producer-consumer, dining philosophers, deadlocks.",
        highYield: "4 Coffman conditions + Banker's",
      },
      {
        unit: "Unit IV",
        topics: "Contiguous allocation, paging, segmentation, TLB & page replacement.",
        highYield: "LRU / FIFO / Belady's anomaly",
      },
      {
        unit: "Unit V",
        topics: "File allocation methods, directory structures, disk scheduling & RAID.",
        highYield: "SCAN / C-SCAN seek math",
      },
    ],
  },
  {
    code: "3BCA3(A)",
    title: "Linux Server Administration",
    examWindow: "Dec 2026",
    ytAngle: "Real terminal commands + systemd/DNS/permissions checklist.",
    ytTitle: "Linux Admin Zero-to-Exam: Users, Permissions, SSH & Services",
    units: [
      {
        unit: "Unit I",
        topics: "FHS hierarchy, boot sequence, GRUB, runlevels & systemd targets.",
        highYield: "systemctl & journalctl",
      },
      {
        unit: "Unit II",
        topics: "User/group management, sudoers, chmod/chown/chgrp, SUID/SGID/sticky bit.",
        highYield: "Octal 755/644 & /etc/passwd",
      },
      {
        unit: "Unit III",
        topics: "Partitions, filesystems (ext4/XFS), LVM, mount, fstab & disk quotas.",
        highYield: "UUID mounting & fsck",
      },
      {
        unit: "Unit IV",
        topics: "IP/CIDR, nmcli/ip, SSH keys, firewalld/ufw, DHCP, DNS & Apache/Nginx.",
        highYield: "Port 22/53/80/443 checks",
      },
      {
        unit: "Unit V",
        topics: "Cron/systemd timers, logrotate, rsync/tar backups & SELinux basics.",
        highYield: "Automated backup pipelines",
      },
    ],
  },
  {
    code: "3BCA4",
    title: "RDBMS using MySQL",
    examWindow: "Dec 2026",
    ytAngle: "Query patterns + InnoDB locking, logs & EXPLAIN plans.",
    ytTitle: "MySQL Queries, Logs, Backup & Replication in One Shot",
    units: [
      {
        unit: "Unit I",
        topics: "DML/DDL/TCL queries, INNER/LEFT/RIGHT joins, UNION, Error/Query/Slow/Binlog/Relay logs.",
        highYield: "Join NULL behavior & binlog formats",
      },
      {
        unit: "Unit II",
        topics: "Client/Server architecture, mysqladmin, MySQL Workbench, table vs row locking, deadlocks.",
        highYield: "InnoDB MVCC & lock wait timeout",
      },
      {
        unit: "Unit III",
        topics: "ANALYZE, CHECK, OPTIMIZE, REPAIR, information_schema, mysqldump, LOAD DATA INFILE.",
        highYield: "Logical vs physical backups",
      },
      {
        unit: "Unit IV",
        topics: "Replication topologies, CREATE/DROP USER, GRANT/REVOKE, stored routines & triggers.",
        highYield: "Least-privilege RBAC",
      },
      {
        unit: "Unit V",
        topics: "Buffer pool & memory tuning, OS/file/network hardening, EXPLAIN & SHOW WARNINGS.",
        highYield: "Index selectivity & filesort",
      },
    ],
  },
  {
    code: "3BCA5(A)",
    title: "Linux & Shell Programming",
    examWindow: "Dec 2026",
    ytAngle: "Pipes, awk/sed/grep one-liners & POSIX shell traps.",
    ytTitle: "Shell Scripting & Filters Crash Course for BCA Exams",
    units: [
      {
        unit: "Unit I",
        topics: "Kernel/shell architecture, inodes, hard vs soft links, file & directory commands.",
        highYield: "ls -i & inode refcounts",
      },
      {
        unit: "Unit II",
        topics: "Processes, PID/PPID, ps/top/kill, job control, scheduling & signals.",
        highYield: "Zombie vs orphan processes",
      },
      {
        unit: "Unit III",
        topics: "Shebang, quoting, positional params, exit codes, if/case, loops & functions.",
        highYield: '"$@" vs "$*" & set -euo pipefail',
      },
      {
        unit: "Unit IV",
        topics: "grep regex, sed stream edits, awk field processing, cut/sort/uniq/tr.",
        highYield: "Pipeline composition",
      },
      {
        unit: "Unit V",
        topics: "I/O redirection, pipes, tee, environment variables, traps & debugging.",
        highYield: "2>&1 & trap cleanup",
      },
    ],
  },
];

const MOTIVATION_DECK = [
  {
    tag: "25-MIN SPRINT",
    title: "Beat Exam Overwhelm With One Output",
    line: "Don't 'study OS'—write 3 differences, 1 diagram, and 1 command from memory before opening your phone.",
  },
  {
    tag: "CREATOR EDGE",
    title: "Teach Back What You Just Revised",
    line: "Turn every unit's hardest topic into a 45-second Hinglish explainer for Raunax CodeLab—teaching locks recall.",
  },
  {
    tag: "CONSISTENCY",
    title: "Small Daily Reps > Panic All-Nighters",
    line: "Two clean 50-minute blocks with a real break beat 6 hours of guilty scrolling every single time.",
  },
];

export default function HomePage() {
  const { user } = useAuth();

  const [selectedSheetCode, setSelectedSheetCode] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [quoteIdx, setQuoteIdx] = useState<number>(0);

  const lastGuide = useSyncExternalStore(
    subscribeLastGuide,
    getLastGuideSnapshot,
    getServerLastGuideSnapshot
  );

  const ratings = useSyncExternalStore(
    subscribeRatings,
    getRatingsSnapshot,
    getServerRatingsSnapshot
  );

  useEffect(() => {
    if (!selectedSheetCode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedSheetCode(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedSheetCode]);

  const setRating = (code: string, stars: number) => {
    const next = { ...ratings, [code]: stars };
    try {
      const serialized = JSON.stringify(next);
      cachedRatingsRaw = serialized;
      cachedRatings = next;
      window.localStorage.setItem(RATINGS_KEY, serialized);
      window.dispatchEvent(new Event(RATINGS_EVENT));
    } catch {
      // Ignore storage errors
    }
  };

  const copySummary = async (sheet: SubjectSheet) => {
    const text = [
      `${sheet.code} — ${sheet.title}`,
      ...sheet.units.map((u) => `${u.unit}: ${u.topics} [Key: ${u.highYield}]`),
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(sheet.code);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const stats = useMemo(() => {
    const guides = Array.isArray(SYLLABUS_GUIDES) ? SYLLABUS_GUIDES : [];
    const subjects = guides.map((s) => {
      const items = Array.isArray(s.items) ? s.items : [];
      const sReady = items.filter((i) => i.ready).length;
      return {
        code: s.code,
        title: s.title,
        ready: sReady,
        total: items.length,
      };
    });
    const ready = subjects.reduce((acc, s) => acc + s.ready, 0);
    const total = subjects.reduce((acc, s) => acc + s.total, 0);
    const pct = total > 0 ? Math.round((ready / total) * 100) : 0;
    return { ready, total, pct, subjects };
  }, []);

  const daysToExam = useMemo(() => {
    const now = new Date();
    const target = new Date(now.getFullYear(), 11, 25);
    if (target.getTime() < now.setHours(0, 0, 0, 0)) {
      target.setFullYear(target.getFullYear() + 1);
    }
    return Math.max(0, Math.ceil((target.getTime() - now.getTime()) / 86400000));
  }, []);

  const activeSheet = useMemo(
    () => FULL_SHEETS.find((s) => s.code === selectedSheetCode) ?? null,
    [selectedSheetCode]
  );

  const avgConfidence = useMemo(() => {
    const vals = FULL_SHEETS.map((s) => ratings[s.code] ?? 0).filter((v) => v > 0);
    if (vals.length === 0) return "—";
    return `${(vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1)}/5`;
  }, [ratings]);

  const firstName =
    user?.displayName?.trim().split(/\s+/)[0] ||
    user?.email?.split("@")[0] ||
    "Raunak";

  const activeQuote = MOTIVATION_DECK[quoteIdx % MOTIVATION_DECK.length];

  return (
    <main className="min-h-screen w-full bg-[#0c0f14] text-slate-100">
      <div className="mx-auto w-full max-w-5xl space-y-6 px-4 py-6 sm:px-6">
        <section className="cp-rise rounded-2xl border border-slate-800/90 bg-[#131821] p-5 sm:p-7">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  {stats.ready}/{stats.total} PDFs Ready ({stats.pct}%)
                </span>
                <span className="rounded-full border border-amber-400/25 bg-amber-400/10 px-3 py-1 text-xs font-medium text-amber-300">
                  {daysToExam === 0 ? "Exam Window Live" : `${daysToExam}d to Dec 25 Sprint`}
                </span>
                <span className="rounded-full border border-slate-700 bg-[#1a212e] px-3 py-1 text-xs font-medium text-slate-300">
                  Confidence: {avgConfidence}
                </span>
              </div>

              <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-4xl">
                Hey {firstName}, lock the syllabus—not the panic.
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-400">
                Full unit sheets, high-yield exam anchors, confidence ratings, aur
                creator-grade revision cues across all 5 MCU BCA 3rd Sem subjects.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/explore"
                className="rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-semibold text-[#0c0f14] transition hover:bg-white"
              >
                PDF Reader
              </Link>
              <Link
                href="/tools"
                className="rounded-xl border border-slate-700/80 bg-[#1a212e] px-4 py-2.5 text-sm font-medium text-slate-100 transition hover:border-slate-500"
              >
                Tools
              </Link>
            </div>
          </div>

          <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-emerald-400 transition-all duration-500"
              style={{ width: `${stats.pct}%` }}
            />
          </div>
        </section>

        {lastGuide && (
          <section className="cp-rise flex flex-col gap-3 rounded-2xl border border-emerald-500/25 bg-[#131821] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                Resume Last Session
              </p>
              <p className="truncate text-sm font-semibold text-white sm:text-base">
                {lastGuide.subjectCode} — {lastGuide.item.label}
              </p>
              <p className="truncate text-xs text-slate-400">{lastGuide.subjectTitle}</p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <Link
                href="/explore"
                className="rounded-xl bg-emerald-400 px-3.5 py-2 text-xs font-semibold text-[#0c0f14] transition hover:bg-emerald-300"
              >
                Open Reader
              </Link>
              <a
                href={lastGuide.item.file}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-slate-700 bg-[#1a212e] px-3.5 py-2 text-xs font-medium text-slate-100"
              >
                PDF
              </a>
            </div>
          </section>
        )}

        <section className="cp-rise space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold text-white sm:text-lg">
                Full Sheets &amp; Self-Rating
              </h2>
              <p className="text-xs text-slate-400">
                Rate each subject (1–5★) and open its 5-unit exam sheet.
              </p>
            </div>
            <Link
              href="/explore"
              className="text-xs font-medium text-emerald-400 hover:underline sm:text-sm"
            >
              All 36 PDFs →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {stats.subjects.map((sub, idx) => {
              const currentRating = ratings[sub.code] ?? 0;
              return (
                <div
                  key={sub.code}
                  style={{ animationDelay: `${Math.min(idx * 45, 220)}ms` }}
                  className="cp-rise flex flex-col justify-between gap-4 rounded-2xl border border-slate-800/90 bg-[#131821] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-600"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-emerald-400">
                        {sub.code}
                      </span>
                      <span className="rounded-full border border-slate-700 bg-[#0c0f14] px-2.5 py-0.5 text-[11px] text-slate-300">
                        {sub.ready}/{sub.total} PDFs
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold text-white sm:text-base">
                      {sub.title}
                    </h3>

                    <div className="flex items-center gap-1 pt-1" role="group" aria-label={`${sub.code} confidence rating`}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(sub.code, star)}
                          className={`rounded px-1 text-sm transition ${
                            star <= currentRating
                              ? "text-amber-400"
                              : "text-slate-600 hover:text-slate-400"
                          }`}
                          aria-label={`Rate ${star} stars`}
                        >
                          ★
                        </button>
                      ))}
                      <span className="ml-1 text-[11px] text-slate-500">
                        {currentRating > 0 ? `${currentRating}/5` : "Rate"}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedSheetCode(sub.code)}
                      className="flex-1 rounded-xl bg-slate-100 px-3 py-2 text-xs font-semibold text-[#0c0f14] transition hover:bg-white"
                    >
                      Full Sheet
                    </button>
                    <Link
                      href="/explore"
                      className="rounded-xl border border-slate-700 bg-[#1a212e] px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-slate-500"
                    >
                      PDFs
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {activeSheet && (
          <section className="cp-rise space-y-4 rounded-2xl border border-emerald-500/35 bg-[#131821] p-5">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <span className="inline-block rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                  {activeSheet.code} · Full Sheet
                </span>
                <h2 className="mt-1.5 text-lg font-semibold text-white">
                  {activeSheet.title}
                </h2>
                <p className="text-xs text-slate-400">{activeSheet.ytAngle}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => copySummary(activeSheet)}
                  className="rounded-xl border border-slate-700 bg-[#1a212e] px-3 py-1.5 text-xs font-medium text-slate-100 hover:border-slate-500"
                >
                  {copiedKey === activeSheet.code ? "Copied!" : "Copy Notes"}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedSheetCode(null)}
                  className="rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-semibold text-[#0c0f14] hover:bg-white"
                >
                  Close (Esc)
                </button>
              </div>
            </div>

            <div className="space-y-2.5">
              {activeSheet.units.map((u) => (
                <div
                  key={u.unit}
                  className="rounded-xl border border-slate-800/90 bg-[#0c0f14] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-emerald-400">
                      {u.unit}
                    </span>
                    <span className="rounded-md bg-[#131821] px-2 py-0.5 text-[11px] text-amber-300">
                      Key: {u.highYield}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-slate-200">{u.topics}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="cp-rise grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800/90 bg-[#131821] p-5">
            <div className="space-y-2">
              <span className="inline-block rounded-full border border-amber-400/25 bg-amber-400/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                {activeQuote.tag}
              </span>
              <h3 className="text-base font-semibold text-white">
                {activeQuote.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-300">
                {activeQuote.line}
              </p>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-500">
                Card {(quoteIdx % MOTIVATION_DECK.length) + 1} of {MOTIVATION_DECK.length}
              </span>
              <button
                type="button"
                onClick={() => setQuoteIdx((n) => n + 1)}
                className="rounded-xl border border-slate-700 bg-[#1a212e] px-3.5 py-1.5 text-xs font-semibold text-slate-100 transition hover:border-slate-500"
              >
                Next Cue →
              </button>
            </div>
          </div>

          <div className="space-y-3 rounded-2xl border border-slate-800/90 bg-[#131821] p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-white">
                YouTube Revision Hooks
              </h3>
              <span className="text-xs text-emerald-400">Study + Content</span>
            </div>
            <div className="space-y-2">
              {FULL_SHEETS.map((s) => (
                <div
                  key={s.code}
                  className="rounded-xl border border-slate-800/80 bg-[#0c0f14] px-3.5 py-2.5"
                >
                  <p className="text-xs font-semibold text-white">
                    {s.code}: {s.ytTitle}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400">{s.ytAngle}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}