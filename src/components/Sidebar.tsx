"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Dashboard" },
  { href: "/today", label: "Today" },
  { href: "/calendar", label: "Calendar" },
  { href: "/plan", label: "Plan" },
  { href: "/settings", label: "Settings" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-6 hidden h-[calc(100vh-3rem)] w-64 flex-col justify-between rounded-3xl border border-white/5 bg-[linear-gradient(160deg,_rgba(255,255,255,0.04),_rgba(255,255,255,0.01))] p-6 shadow-xl shadow-black/40 backdrop-blur xl:flex">
      <div className="space-y-10">
        <div className="space-y-2">
          <div className="text-xs uppercase tracking-[0.3em] text-white/40">
            Atlas
          </div>
          <div className="text-2xl font-semibold text-white">Training HQ</div>
          <p className="text-sm text-white/50">
            Local-first fitness dashboard
          </p>
        </div>

        <nav className="space-y-2 text-sm">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between rounded-2xl px-4 py-3 transition ${
                  active
                    ? "bg-white/10 text-white shadow-[0_0_20px_rgba(110,231,255,0.15)]"
                    : "text-white/60 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`h-2 w-2 rounded-full ${
                    active ? "bg-cyan-300" : "bg-white/10"
                  }`}
                />
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="rounded-2xl border border-white/5 bg-black/30 p-4 text-sm text-white/70">
        <div className="text-xs uppercase tracking-[0.2em] text-white/40">
          Athlete Profile
        </div>
        <div className="mt-3 space-y-1">
          <div className="flex items-center justify-between">
            <span>Height</span>
            <span className="font-semibold text-white">198 cm</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Weight</span>
            <span className="font-semibold text-white">137 kg</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Body fat</span>
            <span className="font-semibold text-rose-300">39%</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
