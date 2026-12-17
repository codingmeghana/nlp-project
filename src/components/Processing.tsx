import { Brain, Loader2, ScanText, Target, BarChart3, GitCompare, Trophy } from "lucide-react";

const STAGES = [
  { icon: ScanText, label: "Extracting Text", desc: "Parsing resume documents" },
  { icon: Brain, label: "NLP Processing", desc: "Tokenizing & stemming" },
  { icon: Target, label: "Skill Matching", desc: "Identifying competencies" },
  { icon: BarChart3, label: "TF-IDF Vectors", desc: "Computing term weights" },
  { icon: GitCompare, label: "Cosine Similarity", desc: "Comparing to job description" },
  { icon: Trophy, label: "Ranking Candidates", desc: "Sorting by match score" },
];

interface Props {
  currentStage: number;
}

export default function Processing({ currentStage }: Props) {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center bg-slate-950 py-20">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-500/10 blur-3xl animate-pulse" />
      </div>

      <div className="relative mx-auto max-w-2xl px-6 text-center">
        <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-teal-500/20 to-emerald-600/20 ring-2 ring-teal-500/30">
          <Loader2 className="h-10 w-10 animate-spin text-teal-400" />
        </div>

        <h2 className="mb-2 text-2xl font-bold text-white">Processing Resumes</h2>
        <p className="mb-12 text-sm text-slate-400">
          Running NLP pipeline on {currentStage > 0 ? "candidates" : "documents"}...
        </p>

        <div className="space-y-3">
          {STAGES.map((stage, i) => {
            const done = i < currentStage;
            const active = i === currentStage;
            return (
              <div
                key={i}
                className={`flex items-center gap-4 rounded-xl border px-5 py-3.5 text-left transition-all duration-500 ${
                  active
                    ? "border-teal-500/40 bg-teal-500/10 scale-[1.02]"
                    : done
                    ? "border-emerald-500/20 bg-emerald-500/5"
                    : "border-white/5 bg-white/[0.02] opacity-50"
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-all ${
                    active
                      ? "bg-teal-500/20 ring-1 ring-teal-500/40"
                      : done
                      ? "bg-emerald-500/20 ring-1 ring-emerald-500/30"
                      : "bg-white/5"
                  }`}
                >
                  {done ? (
                    <span className="text-sm text-emerald-400">✓</span>
                  ) : active ? (
                    <Loader2 className="h-5 w-5 animate-spin text-teal-400" />
                  ) : (
                    <stage.icon className="h-5 w-5 text-slate-500" />
                  )}
                </div>
                <div className="flex-1">
                  <p
                    className={`text-sm font-semibold transition-colors ${
                      active ? "text-teal-300" : done ? "text-emerald-300" : "text-slate-400"
                    }`}
                  >
                    {stage.label}
                  </p>
                  <p className="text-xs text-slate-500">{stage.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
