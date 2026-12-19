import { FileDown, BookOpen, Terminal, Database, Layout, ExternalLink } from "lucide-react";

const subjects = [
  { title: "Operating Systems", desc: "Scheduling, Deadlock & Formulas", icon: BookOpen },
  { title: "Linux & Shell", desc: "Top commands, chmod, grep & scripting", icon: Terminal },
  { title: "RDBMS & SQL", desc: "1NF–BCNF, Joins & ACID properties", icon: Database },
  { title: "Web Designing", desc: "Semantic HTML5, Box Model & Flexbox", icon: Layout },
];

export default function ExplorePage() {
  return (
    <div className="min-h-screen bg-slate-50/50 p-4">
      <header className="mb-4">
        <h1 className="text-xl font-extrabold text-slate-900">Study Vault</h1>
        <p className="text-xs text-slate-500">Wrapped exam guide &amp; core subject sheets</p>
      </header>

      {/* Main Master PDF Card */}
      <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-cyan-500 p-5 text-white shadow-sm">
        <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
          Master PDF
        </span>
        <h2 className="mt-2 text-lg font-extrabold">BCA Exam Master Guide</h2>
        <p className="mt-1 text-xs text-indigo-100">
          All 4 core subjects combined into one clean printable revision PDF.
        </p>
        <a
          href="/guides/bca-master-guide.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-indigo-600 shadow-xs transition active:scale-[0.98]"
        >
          <FileDown className="h-4 w-4" /> Open / Download PDF
        </a>
      </div>

      {/* Subject Breakdown */}
      <h3 className="mt-6 mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
        Included Inside
      </h3>
      <div className="space-y-2.5">
        {subjects.map((sub) => {
          const Icon = sub.icon;
          return (
            <a
              key={sub.title}
              href="/guides/bca-master-guide.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3.5 rounded-2xl border border-slate-100 bg-white p-3.5 shadow-xs transition hover:border-indigo-200"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="text-sm font-bold text-slate-900">{sub.title}</h4>
                <p className="truncate text-xs text-slate-500">{sub.desc}</p>
              </div>
            </a>
          );
        })}
      </div>

      {/* Subtle Reference Footer */}
      <div className="mt-8 text-center">
        <a
          href="https://ciitm.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-indigo-600"
        >
          Academic reference: ciitm.in <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
}