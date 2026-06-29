'use client';

import { useMemo, useState, useEffect } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { fetchAllProspects } from '@/lib/queries';
import { scoreProspect, getTopProspects } from '@/lib/ai/scoring';
import { ClassificationBadge } from '@/components/cards/ClassificationBadge';
import { ScoreRadarChart } from '@/components/charts/ScoreRadarChart';
import { ScoreBar } from '@/components/cards/ScoreBar';
import type { Prospect } from '@/types';
import { exportProspectsToCSV } from '@/lib/export/csv';
import { SkeletonCard } from '@/components/ui/Skeleton';
import { Star, MapPin, Building2, TrendingUp, Download } from 'lucide-react';

export default function ScoredShortlist() {
  const [prospects, setProspects] = useState<Prospect[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { fetchAllProspects().then(setProspects).finally(() => setLoading(false)); }, []);

  const topProspects = useMemo(() => getTopProspects(prospects, 10), [prospects]);

  if (loading) return <DashboardLayout title="Scored Shortlist" subtitle="Loading shortlist..."><div className="space-y-4">{Array.from({ length: 5 }).map((_, i) => <SkeletonCard key={i} />)}</div></DashboardLayout>;

  const exportAction = (
    <button onClick={() => exportProspectsToCSV(topProspects, `shortlist-${new Date().toISOString().slice(0, 10)}`)}
      className="flex items-center gap-1.5 px-3 py-1.5 border border-[#1E2D4A] rounded-lg text-xs text-[#8492AB] hover:text-[#F8F9FB] hover:border-[#C9A44C]/30 transition-colors">
      <Download size={12} /> CSV
    </button>
  );

  return (
    <DashboardLayout title="Scored Shortlist" subtitle="Top 10 prospects by suitability score — ranked for priority engagement" actions={exportAction}>
      <div className="space-y-4">
        {topProspects.map((prospect, i) => {
          const result = scoreProspect(prospect);
          return (
            <div key={prospect.id} className="tbp-card p-5">
              <div className="flex items-start gap-4">
                {/* Rank */}
                <div className="w-8 h-8 rounded-full bg-gold-500/10 border border-gold-500/20 flex items-center justify-center shrink-0">
                  <span className="text-gold-400 font-bold text-sm">#{i + 1}</span>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-sm font-semibold text-[#F8F9FB]">{prospect.prospect_name}</h3>
                      <div className="flex items-center gap-3 mt-1 text-[10px] text-[#8492AB]">
                        <span className="flex items-center gap-1"><MapPin size={10} />{prospect.city}, {prospect.country}</span>
                        <span className="flex items-center gap-1"><Building2 size={10} />{prospect.prospect_type}</span>
                        <span className="flex items-center gap-1"><TrendingUp size={10} />{prospect.region}</span>
                      </div>
                    </div>
                    <ClassificationBadge classification={result.classification} />
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
                    {/* Score breakdown */}
                    <div className="space-y-2">
                      <p className="text-[10px] text-[#8492AB] uppercase tracking-wider mb-2">Score Breakdown</p>
                      {Object.entries(result.scoring_breakdown).map(([key, val]) => {
                        const max = { family_office_fit: 20, permanent_capital_orientation: 20, sector_alignment: 20, governance_institutional_mindset: 15, strategic_adjacency_to_tbp: 15, engagement_readiness: 10 }[key] ?? 20;
                        return (
                          <div key={key} className="flex items-center gap-2">
                            <span className="text-[10px] text-[#8492AB] w-28 truncate">
                              {key.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
                            </span>
                            <div className="flex-1">
                              <ScoreBar score={val} max={max} />
                            </div>
                          </div>
                        );
                      })}
                      <div className="pt-2 border-t border-[#1E2D4A] flex items-center justify-between">
                        <span className="text-xs text-[#8492AB]">Total Score</span>
                        <span className="text-sm font-bold text-gold-400">{result.total_score}/100</span>
                      </div>
                    </div>

                    {/* Radar */}
                    <div className="flex items-center justify-center">
                      <ScoreRadarChart breakdown={result.scoring_breakdown} />
                    </div>

                    {/* Details */}
                    <div className="space-y-3">
                      <div>
                        <p className="text-[10px] text-[#8492AB] uppercase tracking-wider mb-1">Confidence</p>
                        <span className={`text-[11px] font-medium px-2 py-0.5 rounded ${
                          result.confidence_level === 'High' ? 'bg-green-500/10 text-green-400' :
                          result.confidence_level === 'Medium' ? 'bg-yellow-500/10 text-yellow-400' :
                          'bg-red-500/10 text-red-400'
                        }`}>{result.confidence_level}</span>
                      </div>
                      <div>
                        <p className="text-[10px] text-[#8492AB] uppercase tracking-wider mb-1">Pipeline</p>
                        <p className="text-xs text-[#F8F9FB]">{prospect.pipeline_stage}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-[#8492AB] uppercase tracking-wider mb-1">Assigned To</p>
                        <p className="text-xs text-[#F8F9FB]">{prospect.assigned_owner}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-[#8492AB] uppercase tracking-wider mb-1">Next Action</p>
                        <p className="text-xs text-[#F8F9FB]">{prospect.next_action}</p>
                      </div>
                      {result.missing_information_flags.length > 0 && (
                        <div>
                          <p className="text-[10px] text-yellow-400 uppercase tracking-wider mb-1">Missing Info</p>
                          <ul className="list-disc list-inside text-[10px] text-yellow-300 space-y-0.5">
                            {result.missing_information_flags.slice(0, 3).map((f, i) => <li key={i}>{f}</li>)}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </DashboardLayout>
  );
}
