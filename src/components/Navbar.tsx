import Link from "next/link";
import { ModeToggle } from "@/components/ModeToggle";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-slate-200 dark:border-slate-700">
      <div className="md:ml-24 px-6 h-14 flex items-center justify-between">
        <Link
          href="/"
          className="font-bold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
        >
          Biniyam Negasa
        </Link>
        <ModeToggle />
      </div>
    </header>
  );
}
