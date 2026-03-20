"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const base =
    "rounded-lg px-4 py-2 text-sm font-medium transition";

  const active =
    "border border-emerald-700/20 bg-emerald-700/10 text-emerald-800 dark:border-emerald-700/40 dark:bg-emerald-950/30 dark:text-emerald-300";

  const inactive =
    "text-mauve-800 hover:text-violet-700 dark:text-slate-300 dark:hover:text-violet-300";

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-lg bg-white/70 border-b border-purple-800/50 transition-colors dark:bg-[#0f0b14]/70 dark:border-mauve-800">
      
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
        
        {/* Logo */}
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-mauve-800 dark:text-white"
        >
          Luana
        </Link>

        {/* Links */}
        <div className="flex items-center gap-3">
          
          <Link
            href="/"
            className={`${base} ${
              pathname === "/" ? active : inactive
            }`}
          >
            Portfolio
          </Link>

          <Link
            href="/skills"
            className={`${base} ${
              pathname === "/skills" ? active : inactive
            }`}
          >
            Skills
          </Link>

          <Link
            href="/cv"
            className={`${base} ${
              pathname === "/cv" ? active : inactive
            }`}
          >
            CV
          </Link>

        </div>
      </div>
    </nav>
  );
}