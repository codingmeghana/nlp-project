interface Props {
  score: number;
  size?: number;
  stroke?: number;
}

export default function ScoreRing({ score, size = 72, stroke = 6 }: Props) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  // Score is 0-100; display as 0-10 with one decimal
  const display = (score / 10).toFixed(1);
  const pct = Math.min(100, score);
  const offset = circumference - (pct / 100) * circumference;

  const color =
    pct >= 75 ? "#34d399" : pct >= 50 ? "#fbbf24" : pct >= 30 ? "#fb923c" : "#f87171";

  return (
    <div className="relative inline-flex flex-col items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          className="text-white/10"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{
            transition: "stroke-dashoffset 1s ease-out, stroke 0.5s ease",
            filter: `drop-shadow(0 0 4px ${color}66)`,
          }}
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center">
        <span className="font-extrabold leading-none text-white" style={{ fontSize: size * 0.24 }}>
          {display}
        </span>
        <span className="font-medium leading-none text-slate-400" style={{ fontSize: size * 0.13 }}>
          / 10
        </span>
      </div>
    </div>
  );
}
