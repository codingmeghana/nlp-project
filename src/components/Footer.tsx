import { BrainCircuit, Github, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer id="about" className="relative border-t border-white/10 bg-slate-950 py-16">
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-emerald-600">
                <BrainCircuit className="h-6 w-6 text-white" />
              </div>
              <span className="text-lg font-bold text-white">
                ResumeRank<span className="text-teal-400">AI</span>
              </span>
            </div>
            <p className="mb-6 max-w-md text-sm leading-relaxed text-slate-400">
              An AI-powered resume screening and candidate ranking system that uses
              natural language processing, TF-IDF vectorization, and cosine similarity
              to intelligently match candidates to job descriptions. Built for the
              AI/NLP hackathon showcase.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-400 transition-all hover:border-teal-500/30 hover:text-teal-400">
                <Github className="h-4 w-4" />
              </a>
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-400 transition-all hover:border-teal-500/30 hover:text-teal-400">
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold text-white">Technology Stack</h4>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "NLP Engine", value: "TF-IDF + Cosine" },
                { label: "Stemming", value: "Porter Stemmer" },
                { label: "Text Extraction", value: "pdf.js + mammoth" },
                { label: "Frontend", value: "React + TypeScript" },
                { label: "Styling", value: "Tailwind CSS" },
                { label: "Skill Ontology", value: "200+ skills" },
              ].map((item, i) => (
                <div key={i} className="rounded-lg border border-white/5 bg-white/[0.03] px-3 py-2">
                  <p className="text-[10px] font-medium uppercase tracking-wide text-slate-500">{item.label}</p>
                  <p className="text-xs font-semibold text-teal-300">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-slate-500">
            © 2026 ResumeRankAI • Built for AI/NLP Hackathon
          </p>
          <p className="text-xs text-slate-500">
            All processing happens locally — no data leaves your browser
          </p>
        </div>
      </div>
    </footer>
  );
}
