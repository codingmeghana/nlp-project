interface Props {
  rank: number;
  size?: number;
}

export default function RankBadge({ rank, size = 48 }: Props) {
  const isTop3 = rank <= 3;
  const gradients: Record<number, string> = {
    1: "from-amber-300 via-yellow-400 to-amber-600",
    2: "from-slate-200 via-slate-300 to-slate-400",
    3: "from-orange-300 via-amber-500 to-orange-700",
  };
  const glowColors: Record<number, string> = {
    1: "shadow-amber-500/40",
    2: "shadow-slate-400/40",
    3: "shadow-orange-600/40",
  };

  const gradient = isTop3 ? gradients[rank] : "from-teal-400 to-emerald-600";
  const glow = isTop3 ? glowColors[rank] : "shadow-emerald-500/30";

  return (
    <div
      className={`relative flex items-center justify-center rounded-full bg-gradient-to-br ${gradient} shadow-lg ${glow}`}
      style={{ width: size, height: size }}
    >
      <div className="absolute inset-0.5 rounded-full bg-slate-950/20" />
      <span
        className="relative font-extrabold text-white drop-shadow"
        style={{ fontSize: size * 0.4 }}
      >
        {rank}
      </span>
      {isTop3 && (
        <div className="absolute -inset-1 rounded-full bg-gradient-to-br opacity-20 blur-md" />
      )}
    </div>
  );
}
