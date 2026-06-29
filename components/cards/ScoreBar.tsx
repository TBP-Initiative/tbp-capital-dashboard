export function ScoreBar({ score, max = 100 }: { score: number; max?: number }) {
  const pct = (score / max) * 100;
  const color = pct >= 80 ? '#C9A44C' : pct >= 65 ? '#3B82F6' : pct >= 50 ? '#6B7280' : '#EF4444';
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 score-bar-track">
        <div className="score-bar-fill" style={{ width: `${pct}%`, backgroundColor: color }} />
      </div>
      <span className="text-xs font-bold" style={{ color }}>{score}</span>
    </div>
  );
}
