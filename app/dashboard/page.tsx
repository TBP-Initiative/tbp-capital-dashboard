'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { fetchAllProspects } from '@/lib/queries';
import { getScoreDistribution } from '@/lib/ai/scoring';
import { usePolling } from '@/lib/usePolling';
import { SkeletonKPIGrid } from '@/components/ui/Skeleton';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { Users, Target, Star, FileText, Calendar, TrendingUp, AlertTriangle, CheckCircle, Globe } from 'lucide-react';
import type { Prospect } from '@/types';

const pipelineStageOrder = [
  'Identified', 'Profiled', 'Scored', 'Reviewed',
  'Approved for Approach', 'Contacted', 'Meeting Scheduled',
  'Briefing Pack Sent', 'Commitment Discussion', 'Joined Circle'
];

const GOLD = '#C9A44C';
const NAVY_400 = '#2A3D5E';
const BLUE = '#3B82F6';
const COLORS = [GOLD, '#4C9AC9', '#6B8CAE', '#3A4A6B', '#22C55E', '#F59E0B', '#EF4444', '#8B5CF6'];

function KPICard({ label, value, sub, icon: Icon, accent = false, danger = false }: {
  label: string; value: string | number; sub?: string;
  icon: React.ElementType; accent?: boolean; danger?: boolean;
}) {
  return (
    <div className={`kpi-card transition-all hover:border-[#C9A44C]/30 ${danger ? 'border-red-500/20' : ''}`}>
      <div className="flex items-start justify-between">
        <div className={`p-2 rounded-md ${accent ? 'bg-gold-500/15' : 'bg-[#1E2D4A]'}`}>
          <Icon size={16} className={accent ? 'text-gold-400' : danger ? 'text-red-400' : 'text-[#8492AB]'} />
        </div>
        {accent && <span className="text-[10px] text-gold-500 bg-gold-500/10 px-2 py-0.5 rounded-full font-medium">Priority</span>}
      </div>
      <div>
        <p className={`text-2xl font-bold ${accent ? 'text-gold-400' : 'text-[#F8F9FB]'}`}>{value}</p>
        <p className="text-xs font-medium text-[#F8F9FB]">{label}</p>
        {sub && <p className="text-[10px] text-[#8492AB] mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#111D36] border border-[#1E2D4A] rounded-lg px-3 py-2 text-xs shadow-card">
      <p className="text-[#8492AB] mb-1">{label}</p>
      {payload.map((p: any, i: number) => (
        <p key={i} style={{ color: p.color ?? GOLD }} className="font-semibold">{p.value}</p>
      ))}
    </div>
  );
};

export default function ExecutiveOverview() {
  const [prospects, setProspects] = useState<Prospect[]>([]);
  const [loading, setLoading] = useState(true);
  const refresh = useCallback(async () => setProspects(await fetchAllProspects()), []);
  useEffect(() => { refresh().finally(() => setLoading(false)); }, [refresh]);
  usePolling(refresh, 30000);

  const kpis = useMemo(() => {
    const pro = prospects;
    return {
      total_discovered: pro.length,
      total_profiled: pro.filter(p => p.pipeline_stage !== 'Identified').length,
      total_scored: pro.filter(p => p.suitability_score > 0).length,
      briefing_packs_generated: pro.filter(p => p.briefing_pack_status !== 'Not Started').length,
      priority_founding_steward: pro.filter(p => p.classification === 'Priority Founding Steward Prospect').length,
      strong_potential: pro.filter(p => p.suitability_score >= 65 && p.suitability_score <= 79).length,
      requiring_diligence_review: pro.filter(p => p.diligence_flags.length > 0).length,
      meetings_engagement_opportunities: pro.filter(p =>
        ['Meeting Scheduled', 'Meeting Proposed', 'Briefing Pack Sent'].includes(p.pipeline_stage)
      ).length,
      founding_stewards_progress: pro.filter(p => p.classification === 'Priority Founding Steward Prospect').length,
    };
  }, [prospects]);

  const scoreDistribution = useMemo(() => getScoreDistribution(prospects), [prospects]);

  const regionData = useMemo(() =>
    Object.entries(
      prospects.reduce((acc, p) => {
        acc[p.region] = (acc[p.region] ?? 0) + 1;
        return acc;
      }, {} as Record<string, number>)
    ).map(([name, value]) => ({ name: name.replace(' & ', '/'), value }))
      .sort((a, b) => b.value - a.value),
  [prospects]);

  const sectorData = useMemo(() => {
    const counts: Record<string, number> = {};
    prospects.forEach(p => p.sector_interests.forEach(s => { counts[s] = (counts[s] ?? 0) + 1; }));
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([name, value]) => ({ name, value }));
  }, [prospects]);

  const pipelineData = useMemo(() =>
    pipelineStageOrder.map(stage => ({
      name: stage,
      value: prospects.filter(p => p.pipeline_stage === stage).length,
    })).filter(d => d.value > 0),
  [prospects]);

  if (loading) return (
    <DashboardLayout title="Executive Overview" subtitle="Loading dashboard...">
      <SkeletonKPIGrid />
    </DashboardLayout>
  );

  const progress = Math.round((kpis.founding_stewards_progress / 20) * 100);

  return (
    <DashboardLayout
      title="Executive Overview"
      subtitle="TBP Capital Advisory & Family Office Circle Intelligence Platform"
    >
      {/* Progress Banner */}
      <div className="tbp-card p-4 mb-6 flex items-center gap-6">
        <div className="flex-1">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-[#F8F9FB]">
              Founding Strategic Stewards Progress
            </span>
            <span className="text-gold-400 font-bold text-sm">
              {kpis.founding_stewards_progress} / 20
            </span>
          </div>
          <div className="score-bar-track">
            <div
              className="score-bar-fill bg-gold-gradient"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-[10px] text-[#8492AB] mt-1">
            Target: 20 Founding Strategic Stewards globally · Protocol Establishment Round
          </p>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-3xl font-bold text-gold-400">{progress}%</p>
          <p className="text-[10px] text-[#8492AB]">of target</p>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4 mb-6">
        <KPICard label="Total Discovered" value={kpis.total_discovered} icon={Globe} sub="Across all regions" />
        <KPICard label="Prospects Profiled" value={kpis.total_profiled} icon={Users} sub="Basic profiling complete" />
        <KPICard label="Prospects Scored" value={kpis.total_scored} icon={TrendingUp} sub="Suitability score assigned" />
        <KPICard label="Briefing Packs" value={kpis.briefing_packs_generated} icon={FileText} sub="Draft or approved" />
        <KPICard label="Priority Founding Steward" value={kpis.priority_founding_steward} icon={Star} sub="Score 80–100" accent />
        <KPICard label="Strong Potential" value={kpis.strong_potential} icon={CheckCircle} sub="Score 65–79" />
        <KPICard label="Needs Diligence Review" value={kpis.requiring_diligence_review} icon={AlertTriangle} sub="Flags raised" danger />
        <KPICard label="Engagement Opportunities" value={kpis.meetings_engagement_opportunities} icon={Calendar} sub="Meeting / pack sent" />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        {/* Region chart */}
        <div className="tbp-card p-5">
          <h3 className="text-sm font-semibold text-[#F8F9FB] mb-4 flex items-center gap-2">
            <Globe size={14} className="text-gold-400" /> Prospects by Region
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={regionData} layout="vertical" margin={{ left: 10 }}>
              <XAxis type="number" tick={{ fill: '#8492AB', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fill: '#8492AB', fontSize: 10 }} axisLine={false} tickLine={false} width={120} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" fill={GOLD} radius={[0, 4, 4, 0]} maxBarSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Score distribution */}
        <div className="tbp-card p-5">
          <h3 className="text-sm font-semibold text-[#F8F9FB] mb-4 flex items-center gap-2">
            <Star size={14} className="text-gold-400" /> Suitability Score Distribution
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={scoreDistribution}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                dataKey="count"
                nameKey="range"
              >
                {scoreDistribution.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend
                iconType="circle"
                iconSize={8}
                formatter={(v: string) => <span className="text-[#8492AB] text-xs">{v}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Sector chart */}
        <div className="tbp-card p-5">
          <h3 className="text-sm font-semibold text-[#F8F9FB] mb-4">Prospects by Sector Interest</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={sectorData} margin={{ left: -10 }}>
              <XAxis dataKey="name" tick={{ fill: '#8492AB', fontSize: 9 }} axisLine={false} tickLine={false} angle={-30} textAnchor="end" height={50} />
              <YAxis tick={{ fill: '#8492AB', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" radius={[4, 4, 0, 0]} maxBarSize={30}>
                {sectorData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pipeline funnel */}
        <div className="tbp-card p-5">
          <h3 className="text-sm font-semibold text-[#F8F9FB] mb-4">Pipeline Stage Breakdown</h3>
          <div className="space-y-2">
            {pipelineData.map((stage, i) => (
              <div key={stage.name} className="flex items-center gap-3">
                <span className="text-[10px] text-[#8492AB] w-32 truncate">{stage.name}</span>
                <div className="flex-1 score-bar-track">
                  <div
                    className="score-bar-fill"
                    style={{
                      width: `${(stage.value / prospects.length) * 100}%`,
                      backgroundColor: COLORS[i % COLORS.length],
                    }}
                  />
                </div>
                <span className="text-xs text-[#F8F9FB] font-medium w-5 text-right">{stage.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
