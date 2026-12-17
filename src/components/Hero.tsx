import { ArrowDown, Sparkles, FileSearch, Trophy } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-16">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950" />
      <div className="absolute inset-0 opacity-40">
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-teal-500/20 blur-3xl animate-pulse" />
        <div className="absolute top-20 right-0 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-green-500/10 blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-2">
            <Sparkles className="h-4 w-4 text-teal-400" />
            <span className="text-sm font-medium text-teal-300">
              AI-Powered • TF-IDF • Cosine Similarity
            </span>
          </div>

          <h1 className="mb-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl">
            AI-Based Resume Screening
            <br />
            <span className="bg-gradient-to-r from-teal-400 via-emerald-400 to-green-500 bg-clip-text text-transparent">
              & Candidate Ranking System
            </span>
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-slate-400">
            Upload resumes and a job description. Our NLP engine extracts skills,
            computes TF-IDF vectors, and ranks every candidate by semantic similarity —
            all in real time, right in your browser.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#analyzer"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-500/25 transition-all hover:shadow-xl hover:shadow-emerald-500/40 hover:-translate-y-0.5"
            >
              Start Analyzing
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href="#workflow"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-8 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/10"
            >
              How It Works
            </a>
          </div>

          {/* Feature pills */}
          <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              {
                icon: FileSearch,
                title: "Real NLP Processing",
                desc: "Tokenization, stemming, and stopword removal",
              },
              {
                icon: Sparkles,
                title: "TF-IDF + Cosine Similarity",
                desc: "Semantic text matching with weighted scoring",
              },
              {
                icon: Trophy,
                title: "Intelligent Ranking",
                desc: "Skill matching with visual candidate cards",
              },
            ].map((f, i) => (
              <div
                key={i}
                className="group rounded-2xl border border-white/10 bg-white/5 p-6 text-left backdrop-blur-sm transition-all hover:border-teal-500/30 hover:bg-white/[0.07]"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500/20 to-emerald-600/20 ring-1 ring-teal-500/20">
                  <f.icon className="h-5 w-5 text-teal-400" />
                </div>
                <h3 className="mb-1.5 text-sm font-bold text-white">{f.title}</h3>
                <p className="text-xs leading-relaxed text-slate-400">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
