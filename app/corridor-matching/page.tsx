'use client';

import { useMemo, useState, useEffect } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { fetchAllProspects } from '@/lib/queries';
import { matchProspectToCorridor, getCorridorSummary } from '@/lib/ai/corridor-matching';
import { ClassificationBadge } from '@/components/cards/ClassificationBadge';
import { SkeletonCard } from '@/components/ui/Skeleton';
import type { Prospect } from '@/types';
import { Network, ChevronDown, ChevronUp, MapPin, Building2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const CORRIDOR_COLORS = ['#C9A44C', '#4C9AC9', '#6B8CAE', '#3A4A6B', '#22C55E', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#14B8A6'];

export default function CorridorMatching() {
  const [prospects, setProspects] = useState<Prospect[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { fetchAllProspects().then(setProspects).finally(() => setLoading(false)); }, []);

  const [expanded, setExpanded] = useState<string | null>(null);
  const [selectedProspect, setSelectedProspect] = useState<string | null>(null);

  const corridorData = useMemo(() => {
    const summary = getCorridorSummary(prospects);
    return summary.map((s, i) => ({ name: s.corridor, count: s.count, description: s.corridor.split(' — ')[0], color: CORRIDOR_COLORS[i % CORRIDOR_COLORS.length] }));
  }, [prospects]);

  const prospectMatches = useMemo(() => {
    return prospects.map(p => ({
      prospect: p,
      match: matchProspectToCorridor(p),
    })).sort((a, b) => b.match.secondary_entry_points.length - a.match.secondary_entry_points.length);
  }, [prospects]);

  if (loading) return <DashboardLayout title="Corridor Matching" subtitle="Loading corridor data..."><div className="space-y-4">{Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)}</div></DashboardLayout>;

  const getProspectsForCorridor = (corridorName: string) =>
    prospectMatches.filter(pm => pm.match.best_entry_point === corridorName);

  const totalMatches = corridorData.reduce((sum, c) => sum + c.count, 0);

  return (
    <DashboardLayout title="Corridor Matching" subtitle="Map prospects to TBP's global neutral trade corridors">
      {/* Corridor Summary Chart */}
      <div className="tbp-card p-5 mb-6">
        <h3 className="text-sm font-semibold text-[#F8F9FB] mb-4 flex items-center gap-2">
          <Network size={14} className="text-gold-400" /> Prospect Distribution by Corridor
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={corridorData} layout="vertical" margin={{ left: 10 }}>
            <XAxis type="number" tick={{ fill: '#8492AB', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis type="category" dataKey="name" tick={{ fill: '#8492AB', fontSize: 9 }} axisLine={false} tickLine={false} width={140} />
            <Tooltip
              content={({ active, payload }) =>
                active && payload?.length ? (
                  <div className="bg-[#111D36] border border-[#1E2D4A] rounded-lg px-3 py-2 text-xs">
                    <p className="text-[#F8F9FB] font-semibold">{payload[0].payload.name}</p>
                    <p style={{ color: payload[0].color }} className="font-semibold">{payload[0].value} prospects</p>
                  </div>
                ) : null
              }
            />
            <Bar dataKey="count" radius={[0, 4, 4, 0]} maxBarSize={20}>
              {corridorData.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Corridor Detail Cards */}
      <div className="space-y-4">
        {corridorData.map((corridor, i) => {
          const prospects = getProspectsForCorridor(corridor.name);
          const isExpanded = expanded === corridor.name;
          return (
            <div key={corridor.name} className="tbp-card p-5">
              <div
                className="flex items-center justify-between cursor-pointer"
                onClick={() => setExpanded(isExpanded ? null : corridor.name)}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${corridor.color}20` }}>
                    <Network size={15} style={{ color: corridor.color }} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#F8F9FB]">{corridor.name}</h3>
                    <p className="text-[10px] text-[#8492AB]">{corridor.count} prospect(s) · {corridor.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-lg font-bold" style={{ color: corridor.color }}>{corridor.count}</span>
                  {isExpanded ? <ChevronUp size={16} className="text-[#8492AB]" /> : <ChevronDown size={16} className="text-[#8492AB]" />}
                </div>
              </div>

              {isExpanded && (
                <div className="mt-4 pt-4 border-t border-[#1E2D4A] space-y-3">
                  {prospects.length === 0 ? (
                    <p className="text-xs text-[#3A4A6B] text-center py-4">No prospects matched to this corridor yet.</p>
                  ) : (
                    prospects.map(({ prospect, match }) => (
                      <div
                        key={prospect.id}
                        className="bg-[#0D1628] rounded-lg p-3 cursor-pointer hover:bg-[#111D36] transition-colors"
                        onClick={() => setSelectedProspect(selectedProspect === prospect.id ? null : prospect.id)}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <p className="text-xs font-semibold text-[#F8F9FB]">{prospect.prospect_name}</p>
                            <div className="flex items-center gap-2 text-[10px] text-[#8492AB] mt-0.5">
                              <MapPin size={9} /> {prospect.city}, {prospect.country}
                              <Building2 size={9} /> {prospect.prospect_type}
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="text-xs font-bold text-gold-400">{prospect.suitability_score}</span>
                            <span className="text-[10px] text-[#3A4A6B]">/100</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-[10px] text-[#8492AB]">
                          <span>Score: {match.secondary_entry_points.length + 1} corridors</span>
                          {match.secondary_entry_points.length > 0 && (
                            <>
                              <span className="text-[#3A4A6B]">|</span>
                              <span>Also: {match.secondary_entry_points.slice(0, 2).join(', ')}</span>
                            </>
                          )}
                        </div>
                        {selectedProspect === prospect.id && (
                          <div className="mt-3 pt-3 border-t border-[#1E2D4A]">
                            <p className="text-[10px] text-[#8492AB] mb-1">Conversation Angle</p>
                            <p className="text-[11px] text-[#F8F9FB] leading-relaxed">{match.suggested_conversation_angle}</p>
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </DashboardLayout>
  );
}
