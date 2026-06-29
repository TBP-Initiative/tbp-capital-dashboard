'use client';

import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts';
import type { ScoringBreakdown } from '@/types';

interface ScoreRadarChartProps {
  breakdown: ScoringBreakdown;
}

const LABELS: Record<keyof ScoringBreakdown, string> = {
  family_office_fit: 'Family Office Fit',
  permanent_capital_orientation: 'Permanent Capital',
  sector_alignment: 'Sector Alignment',
  governance_institutional_mindset: 'Governance',
  strategic_adjacency_to_tbp: 'Strategic Adjacency',
  engagement_readiness: 'Engagement Readiness',
};

const MAXES: Record<keyof ScoringBreakdown, number> = {
  family_office_fit: 20,
  permanent_capital_orientation: 20,
  sector_alignment: 20,
  governance_institutional_mindset: 15,
  strategic_adjacency_to_tbp: 15,
  engagement_readiness: 10,
};

export function ScoreRadarChart({ breakdown }: ScoreRadarChartProps) {
  const data = (Object.keys(breakdown) as (keyof ScoringBreakdown)[]).map(key => ({
    dimension: LABELS[key],
    score: breakdown[key],
    max: MAXES[key],
    fullMark: MAXES[key],
  }));

  return (
    <ResponsiveContainer width="100%" height={250}>
      <RadarChart data={data}>
        <PolarGrid stroke="#1E2D4A" />
        <PolarAngleAxis dataKey="dimension" tick={{ fill: '#8492AB', fontSize: 10 }} />
        <PolarRadiusAxis angle={90} domain={[0, 20]} tick={{ fill: '#3A4A6B', fontSize: 9 }} />
        <Tooltip
          content={({ active, payload }) =>
            active && payload?.length ? (
              <div className="bg-[#111D36] border border-[#1E2D4A] rounded-lg px-3 py-2 text-xs">
                <p className="text-[#F8F9FB] font-semibold">{payload[0].payload.dimension}</p>
                <p className="text-[#C9A44C]">{payload[0].value} / {payload[0].payload.fullMark}</p>
              </div>
            ) : null
          }
        />
        <Radar name="Score" dataKey="score" stroke="#C9A44C" fill="#C9A44C" fillOpacity={0.15} strokeWidth={1.5} />
      </RadarChart>
    </ResponsiveContainer>
  );
}
