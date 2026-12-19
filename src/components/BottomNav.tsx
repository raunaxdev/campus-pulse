"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/explore", label: "Explore" },
  { href: "/tools", label: "Tools" },
  { href: "/profile", label: "Profile" },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary Navigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-800/90 bg-[#070913]/95 backdrop-blur-md"
    >
      <div className="mx-auto grid max-w-4xl grid-cols-4 gap-1.5 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        {NAV_ITEMS.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center justify-center rounded-xl px-2 py-2.5 text-xs font-semibold transition sm:text-sm ${
                isActive
                  ? "border border-indigo-500/40 bg-indigo-600/25 text-indigo-300"
                  : "border border-transparent text-slate-400 hover:bg-slate-900 hover:text-slate-100"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}