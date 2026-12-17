import { BrainCircuit } from "lucide-react";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-emerald-600 shadow-lg shadow-emerald-500/25">
            <BrainCircuit className="h-6 w-6 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold leading-tight text-white">
              ResumeRank<span className="text-teal-400">AI</span>
            </span>
            <span className="text-[10px] font-medium leading-tight text-slate-400">
              NLP-Powered Screening
            </span>
          </div>
        </div>

        <nav className="hidden items-center gap-8 md:flex">
          <a href="#analyzer" className="text-sm font-medium text-slate-300 transition-colors hover:text-teal-400">
            Analyzer
          </a>
          <a href="#workflow" className="text-sm font-medium text-slate-300 transition-colors hover:text-teal-400">
            How It Works
          </a>
          <a href="#about" className="text-sm font-medium text-slate-300 transition-colors hover:text-teal-400">
            About
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-3 py-1.5 sm:flex">
            <div className="h-2 w-2 animate-pulse rounded-full bg-teal-400" />
            <span className="text-xs font-semibold text-teal-300">NLP Engine Online</span>
          </div>
        </div>
      </div>
    </header>
  );
}
