import { useState } from "react";
import {
  Trophy,
  CheckCircle2,
  XCircle,
  FileText,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Download,
  TrendingUp,
  Target,
  Award,
  Users,
} from "lucide-react";
import type { RankedCandidate } from "@/lib/types";
import RankBadge from "./RankBadge";
import ScoreRing from "./ScoreRing";
import ScoreBar from "./ScoreBar";

interface Props {
  candidates: RankedCandidate[];
  jobTitle: string;
  onReset: () => void;
}

export default function Results({ candidates, jobTitle, onReset }: Props) {
  const [expanded, setExpanded] = useState<number | null>(0);

  const shortlisted = candidates.filter((c) => c.match.overallScore >= 60);
  const review = candidates.filter((c) => c.match.overallScore >= 35 && c.match.overallScore < 60);
  const avgScore = Math.round(
    candidates.reduce((s, c) => s + c.match.overallScore, 0) / candidates.length
  );
  const topScore = Math.max(...candidates.map((c) => c.match.overallScore));

  const getStatus = (score: number) => {
    if (score >= 60) return { label: "Shortlisted", color: "teal", bg: "bg-teal-500/15", text: "text-teal-300", border: "border-teal-500/30" };
    if (score >= 35) return { label: "Needs Review", color: "amber", bg: "bg-amber-500/15", text: "text-amber-300", border: "border-amber-500/30" };
    return { label: "Not Qualified", color: "rose", bg: "bg-rose-500/15", text: "text-rose-300", border: "border-rose-500/30" };
  };

  const exportResults = () => {
    const csv = [
      "Rank,Candidate,File,Overall Score,Skill Score,TF-IDF Score,Status,Matched Skills,Missing Skills",
      ...candidates.map((c) => {
        const status = getStatus(c.match.overallScore).label;
        return `${c.rank},${c.candidateName},${c.fileName},${c.match.overallScore},${c.match.skillScore},${c.match.tfidfScore},${status},"${c.match.matchedSkills.join("; ")}","${c.match.missingSkills.join("; ")}"`;
      }),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `resume-rankings-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="relative min-h-screen bg-slate-950 py-24">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute right-0 top-20 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl" />
        <div className="absolute bottom-20 left-0 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-2">
            <Trophy className="h-4 w-4 text-teal-400" />
            <span className="text-sm font-medium text-teal-300">Analysis Complete</span>
          </div>
          <h2 className="mb-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Candidate Rankings
          </h2>
          <p className="text-slate-400">
            Results for <span className="font-semibold text-teal-300">{jobTitle}</span>
          </p>
        </div>

        {/* Stats Summary */}
        <div className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { icon: Users, label: "Candidates", value: candidates.length, color: "text-teal-400", bg: "from-teal-500/20 to-emerald-600/20" },
            { icon: Award, label: "Shortlisted", value: shortlisted.length, color: "text-emerald-400", bg: "from-emerald-500/20 to-teal-600/20" },
            { icon: TrendingUp, label: "Average Score", value: `${avgScore}%`, color: "text-amber-400", bg: "from-amber-500/20 to-orange-600/20" },
            { icon: Trophy, label: "Top Score", value: `${topScore}%`, color: "text-teal-400", bg: "from-teal-500/20 to-emerald-600/20" },
          ].map((stat, i) => (
            <div
              key={i}
              className="rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-900/50 p-5 text-center"
            >
              <div className={`mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${stat.bg} ring-1 ring-white/10`}>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
              <p className="text-2xl font-extrabold text-white">{stat.value}</p>
              <p className="mt-0.5 text-xs font-medium text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="mb-8 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={exportResults}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-white/10"
          >
            <Download className="h-4 w-4 text-teal-400" />
            Export CSV
          </button>
          <button
            onClick={onReset}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-emerald-500/25 transition-all hover:-translate-y-0.5 hover:shadow-xl"
          >
            <RotateCcw className="h-4 w-4" />
            New Analysis
          </button>
        </div>

        {/* Podium for Top 3 */}
        {candidates.length >= 3 && (
          <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[1, 0, 2].map((podiumIdx) => {
              const c = candidates[podiumIdx];
              if (!c) return null;
              const isFirst = podiumIdx === 0;
              const orderClass = isFirst ? "sm:order-2 sm:-translate-y-4" : podiumIdx === 1 ? "sm:order-1" : "sm:order-3";
              return (
                <div
                  key={c.fileName}
                  className={`relative rounded-2xl border p-6 text-center transition-all ${
                    isFirst
                      ? "border-amber-500/30 bg-gradient-to-b from-amber-500/10 to-slate-900"
                      : c.rank === 2
                      ? "border-slate-400/20 bg-gradient-to-b from-slate-400/5 to-slate-900"
                      : "border-orange-600/20 bg-gradient-to-b from-orange-600/5 to-slate-900"
                  } ${orderClass}`}
                >
                  <div className="mb-4 flex justify-center">
                    <RankBadge rank={c.rank} size={isFirst ? 64 : 52} />
                  </div>
                  <h3 className="mb-1 truncate text-sm font-bold text-white">{c.candidateName}</h3>
                  <p className="mb-4 truncate text-xs text-slate-500">{c.fileName}</p>
                  <div className="mx-auto mb-3 flex justify-center">
                    <ScoreRing score={c.match.overallScore} size={80} />
                  </div>
                  <div className={`mx-auto inline-block rounded-full px-3 py-1 text-xs font-semibold ${getStatus(c.match.overallScore).bg} ${getStatus(c.match.overallScore).text}`}>
                    {getStatus(c.match.overallScore).label}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Full Ranking List */}
        <div className="space-y-4">
          <h3 className="mb-4 text-lg font-bold text-white">Detailed Breakdown</h3>
          {candidates.map((c, idx) => {
            const status = getStatus(c.match.overallScore);
            const isExpanded = expanded === idx;
            return (
              <div
                key={idx}
                className={`overflow-hidden rounded-2xl border bg-gradient-to-br from-slate-900 to-slate-900/50 transition-all ${
                  isExpanded ? "border-teal-500/30" : "border-white/10"
                }`}
              >
                {/* Card Header */}
                <button
                  onClick={() => setExpanded(isExpanded ? null : idx)}
                  className="flex w-full items-center gap-4 p-5 text-left transition-colors hover:bg-white/[0.02]"
                >
                  <RankBadge rank={c.rank} size={48} />

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="truncate text-sm font-bold text-white">{c.candidateName}</h4>
                      <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${status.border} ${status.bg} ${status.text}`}>
                        {status.label}
                      </span>
                    </div>
                    <p className="mt-0.5 flex items-center gap-1.5 truncate text-xs text-slate-500">
                      <FileText className="h-3 w-3" />
                      {c.fileName}
                    </p>
                    {/* Quick stats row */}
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-xs">
                      <span className="flex items-center gap-1 text-emerald-400">
                        <CheckCircle2 className="h-3 w-3" />
                        {c.match.matchedSkills.length} matched
                      </span>
                      <span className="flex items-center gap-1 text-rose-400">
                        <XCircle className="h-3 w-3" />
                        {c.match.missingSkills.length} missing
                      </span>
                      <span className="flex items-center gap-1 text-teal-400">
                        <Target className="h-3 w-3" />
                        {c.match.skillScore}% skill
                      </span>
                    </div>
                  </div>

                  <div className="hidden shrink-0 sm:block">
                    <ScoreRing score={c.match.overallScore} size={64} />
                  </div>

                  <div className="shrink-0 text-slate-400">
                    {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                  </div>
                </button>

                {/* Expanded Details */}
                {isExpanded && (
                  <div className="border-t border-white/10 p-5">
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                      {/* Score Breakdown */}
                      <div className="space-y-4">
                        <h5 className="text-xs font-bold uppercase tracking-wide text-slate-400">Score Breakdown</h5>
                        <ScoreBar label="Overall Match" value={c.match.overallScore} color={status.color as "teal" | "emerald" | "amber" | "rose"} />
                        <ScoreBar label="Skill Match" value={c.match.skillScore} color="emerald" />
                        <ScoreBar label="TF-IDF Similarity" value={c.match.tfidfScore} color="teal" />

                        <div className="mt-4 rounded-xl border border-white/5 bg-slate-950/40 p-4">
                          <p className="mb-2 text-xs font-semibold text-slate-400">Extracted Candidate Skills</p>
                          <div className="flex flex-wrap gap-1.5">
                            {c.match.candidateSkills.slice(0, 12).map((s, i) => (
                              <span key={i} className="rounded-md bg-white/5 px-2 py-0.5 text-[10px] font-medium text-slate-300 ring-1 ring-white/10">
                                {s}
                              </span>
                            ))}
                            {c.match.candidateSkills.length > 12 && (
                              <span className="text-[10px] text-slate-500">+{c.match.candidateSkills.length - 12} more</span>
                            )}
                            {c.match.candidateSkills.length === 0 && (
                              <span className="text-[10px] text-slate-500">No known skills detected</span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Matched Skills */}
                      <div>
                        <h5 className="mb-3 text-xs font-bold uppercase tracking-wide text-emerald-400">
                          Matched Skills ({c.match.matchedSkills.length})
                        </h5>
                        <div className="flex flex-wrap gap-2">
                          {c.match.matchedSkills.length > 0 ? (
                            c.match.matchedSkills.map((s, i) => (
                              <span
                                key={i}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300"
                              >
                                <CheckCircle2 className="h-3 w-3" />
                                {s}
                              </span>
                            ))
                          ) : (
                            <p className="text-xs text-slate-500">No matching skills found.</p>
                          )}
                        </div>
                      </div>

                      {/* Missing Skills */}
                      <div>
                        <h5 className="mb-3 text-xs font-bold uppercase tracking-wide text-rose-400">
                          Missing Skills ({c.match.missingSkills.length})
                        </h5>
                        <div className="flex flex-wrap gap-2">
                          {c.match.missingSkills.length > 0 ? (
                            c.match.missingSkills.map((s, i) => (
                              <span
                                key={i}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/20 bg-rose-500/10 px-2.5 py-1 text-xs font-medium text-rose-300"
                              >
                                <XCircle className="h-3 w-3" />
                                {s}
                              </span>
                            ))
                          ) : (
                            <p className="text-xs text-emerald-400">All required skills matched!</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
