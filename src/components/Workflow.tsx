import { Brain, FileSearch, ScanText, Target, BarChart3, GitCompare, Trophy } from "lucide-react";

const STEPS = [
  { icon: FileSearch, title: "Resume Upload", desc: "PDF/DOCX/TXT files are parsed and raw text is extracted in the browser." },
  { icon: ScanText, title: "Text Extraction", desc: "Documents are decoded into clean plain text using pdf.js and mammoth.js." },
  { icon: Brain, title: "NLP Processing", desc: "Tokenization, stopword removal, and Porter stemming normalize the text." },
  { icon: Target, title: "Skill Matching", desc: "A curated skill ontology identifies matched and missing competencies." },
  { icon: BarChart3, title: "TF-IDF Vectorization", desc: "Term Frequency–Inverse Document Frequency weights important terms." },
  { icon: GitCompare, title: "Cosine Similarity", desc: "Resume vectors are compared to the job description for semantic closeness." },
  { icon: Trophy, title: "Candidate Ranking", desc: "Weighted scores produce a ranked shortlist with visual dashboards." },
];

export default function Workflow() {
  return (
    <section id="workflow" className="relative bg-slate-950 py-24">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute left-1/4 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mb-16 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-2">
            <span className="text-sm font-medium text-teal-300">NLP Pipeline</span>
          </div>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            How It Works
          </h2>
          <p className="mx-auto max-w-2xl text-slate-400">
            Every resume travels through a seven-stage natural language processing pipeline
            — from raw text extraction to intelligent ranking.
          </p>
        </div>

        {/* Pipeline flow */}
        <div className="relative">
          {/* Connecting line for desktop */}
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-teal-500/30 to-transparent lg:block" />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, i) => (
              <div key={i} className="group relative">
                <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-900/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal-500/30">
                  {/* Step number badge */}
                  <div className="absolute -top-3 -right-3 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-emerald-600 text-xs font-bold text-white shadow-lg shadow-emerald-500/25">
                    {i + 1}
                  </div>

                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500/20 to-emerald-600/20 ring-1 ring-teal-500/20 transition-transform group-hover:scale-110">
                    <step.icon className="h-6 w-6 text-teal-400" />
                  </div>
                  <h3 className="mb-2 text-sm font-bold text-white">{step.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-400">{step.desc}</p>
                </div>

                {/* Arrow between steps (desktop) */}
                {i < STEPS.length - 1 && (
                  <div className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 lg:block">
                    <div className="h-2 w-2 rotate-45 border-t-2 border-r-2 border-teal-500/40" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Full pipeline visualization */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-white/10 bg-slate-900/50 px-6 py-5 text-center">
          {["Resume", "Text Extraction", "NLP", "Skill Matching", "TF-IDF", "Similarity", "Ranking"].map((label, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="rounded-lg bg-white/5 px-3 py-1.5 text-xs font-semibold text-teal-300 ring-1 ring-white/10">
                {label}
              </span>
              {i < 6 && <span className="text-teal-500/50">→</span>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
