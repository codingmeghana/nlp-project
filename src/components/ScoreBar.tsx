interface Props {
  value: number;
  max?: number;
  label: string;
  color?: "teal" | "emerald" | "amber" | "rose";
}

const COLORS = {
  teal: "from-teal-400 to-emerald-500",
  emerald: "from-emerald-400 to-green-500",
  amber: "from-amber-400 to-orange-500",
  rose: "from-rose-400 to-red-500",
};

export default function ScoreBar({ value, max = 100, label, color = "teal" }: Props) {
  const pct = Math.min(100, (value / max) * 100);

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-xs font-medium text-slate-400">{label}</span>
        <span className="text-xs font-bold text-white">{value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/10">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${COLORS[color]} transition-all duration-1000 ease-out`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
