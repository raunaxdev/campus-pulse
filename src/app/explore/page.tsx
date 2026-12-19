import { ExternalLink, BookOpen, Globe, GraduationCap, Code2 } from "lucide-react";

const resources = [
  {
    title: "CIITM Official Website",
    desc: "Notices, syllabus updates, and college info",
    url: "https://ciitm.in/",
    icon: GraduationCap,
  },
  {
    title: "Operating Systems Hub",
    desc: "Process scheduling, paging, and exam notes",
    url: "https://ciitm.in/",
    icon: BookOpen,
  },
  {
    title: "Linux & Shell Guide",
    desc: "Commands, scripts, and lab practice",
    url: "https://ciitm.in/",
    icon: Code2,
  },
  {
    title: "Web Designing & RDBMS",
    desc: "HTML, CSS, SQL queries, and normalization",
    url: "https://ciitm.in/",
    icon: Globe,
  },
];

export default function ExplorePage() {
  return (
    <div className="min-h-screen bg-slate-50/50 p-4">
      <header className="mb-4">
        <h1 className="text-xl font-extrabold text-slate-900">Explore</h1>
        <p className="text-xs text-slate-500">Quick campus links & study resources</p>
      </header>

      <div className="space-y-3">
        {resources.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.title}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3.5 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition active:scale-[0.99] hover:border-indigo-200"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="truncate text-sm font-bold text-slate-900">{item.title}</h2>
                <p className="truncate text-xs text-slate-500">{item.desc}</p>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" />
            </a>
          );
        })}
      </div>
    </div>
  );
}