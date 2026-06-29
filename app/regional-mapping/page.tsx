'use client';

import { useState, useMemo, useEffect } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { fetchAllProspects } from '@/lib/queries';
import { ClassificationBadge } from '@/components/cards/ClassificationBadge';
import { SkeletonCard } from '@/components/ui/Skeleton';
import type { Prospect } from '@/types';
import { Globe, MapPin, Users, Star, TrendingUp } from 'lucide-react';

const REGION_META: Record<string, { flag: string; description: string }> = {
  'North America': { flag: '🌎', description: 'Primary capital markets corridor gateway' },
  'United Kingdom & Europe': { flag: '🌍', description: 'London Canary Wharf corridor alignment' },
  'Middle East & Gulf': { flag: '🌍', description: 'Sovereign wealth & family office hub' },
  'Southeast Asia': { flag: '🌏', description: 'Indonesia corridor & trade route nexus' },
  'South Asia': { flag: '🌏', description: 'Emerging corridor adjacency' },
  'Central Asia': { flag: '🌏', description: 'Nomadic trader ecosystem potential' },
  'East Asia': { flag: '🌏', description: 'Technology & infrastructure capital' },
  'Africa': { flag: '🌍', description: 'Resource & infrastructure opportunity' },
  'Latin America': { flag: '🌎', description: 'Emerging corridor adjacency' },
  'Oceania': { flag: '🌏', description: 'Pacific trade corridor potential' },
};

export default function RegionalMapping() {
  const [prospects, setProspects] = useState<Prospect[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { fetchAllProspects().then(setProspects).finally(() => setLoading(false)); }, []);

  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);

  const regionData = useMemo(() => {
    const regions = new Map<string, { count: number; totalScore: number; priorityCount: number; prospects: Prospect[] }>();
    prospects.forEach(p => {
      if (!regions.has(p.region)) regions.set(p.region, { count: 0, totalScore: 0, priorityCount: 0, prospects: [] });
      const r = regions.get(p.region)!;
      r.count++;
      r.totalScore += p.suitability_score;
      if (p.classification === 'Priority Founding Steward Prospect') r.priorityCount++;
      r.prospects.push(p);
    });
    return Array.from(regions.entries())
      .map(([name, data]) => ({
        name,
        ...data,
        avgScore: Math.round(data.totalScore / data.count),
        meta: REGION_META[name] ?? { flag: '🌐', description: '' },
      }))
      .sort((a, b) => b.count - a.count);
  }, [prospects]);

  const selectedData = selectedRegion ? regionData.find(r => r.name === selectedRegion) : null;

  if (loading) return <DashboardLayout title="Regional Mapping" subtitle="Loading regional data..."><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">{Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}</div></DashboardLayout>;

  return (
    <DashboardLayout title="Regional Mapping" subtitle={`${regionData.length} regions · ${prospects.length} prospects mapped`}>
      {/* World Map Placeholder */}
      <div className="tbp-card p-8 mb-6 text-center">
        <Globe size={48} className="text-[#1E2D4A] mx-auto mb-3" />
        <p className="text-sm text-[#8492AB]">Global prospect distribution map</p>
        <p className="text-[10px] text-[#3A4A6B] mt-1">Interactive world map will render here — select a region below</p>
      </div>

      {/* Region Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {regionData.map(region => (
          <div
            key={region.name}
            className={`tbp-card p-4 cursor-pointer transition-all ${
              selectedRegion === region.name ? 'border-gold-500/40' : 'hover:border-[#C9A44C]/20'
            }`}
            onClick={() => setSelectedRegion(selectedRegion === region.name ? null : region.name)}
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-lg">{region.meta.flag}</span>
                  <h3 className="text-sm font-semibold text-[#F8F9FB]">{region.name}</h3>
                </div>
                <p className="text-[10px] text-[#8492AB] mt-1">{region.meta.description}</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-[#0D1628] rounded p-2">
                <p className="text-lg font-bold text-gold-400">{region.count}</p>
                <p className="text-[9px] text-[#8492AB]">Prospects</p>
              </div>
              <div className="bg-[#0D1628] rounded p-2">
                <p className="text-lg font-bold text-[#F8F9FB]">{region.avgScore}</p>
                <p className="text-[9px] text-[#8492AB]">Avg Score</p>
              </div>
              <div className="bg-[#0D1628] rounded p-2">
                <p className="text-lg font-bold text-green-400">{region.priorityCount}</p>
                <p className="text-[9px] text-[#8492AB]">Priority</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Selected Region Detail */}
      {selectedData && (
        <div className="tbp-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-[#F8F9FB]">
              {selectedData.meta.flag} {selectedData.name} — Prospects
            </h3>
            <span className="text-[10px] text-[#8492AB]">{selectedData.count} prospects</span>
          </div>
          <div className="overflow-x-auto">
            <table className="tbp-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Country</th>
                  <th>Type</th>
                  <th>Score</th>
                  <th>Classification</th>
                  <th>Pipeline</th>
                  <th>Owner</th>
                </tr>
              </thead>
              <tbody>
                {selectedData.prospects.map(p => (
                  <tr key={p.id}>
                    <td className="font-medium text-[#F8F9FB] text-xs">{p.prospect_name}</td>
                    <td className="text-[11px] text-[#8492AB]">{p.country}</td>
                    <td className="text-[11px] text-[#8492AB]">{p.prospect_type}</td>
                    <td className="text-gold-400 font-semibold text-xs">{p.suitability_score}</td>
                    <td><ClassificationBadge classification={p.classification} /></td>
                    <td className="text-[11px] text-[#8492AB]">{p.pipeline_stage}</td>
                    <td className="text-[11px] text-[#8492AB]">{p.assigned_owner}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Summary stats */}
      <div className="grid grid-cols-4 gap-4 mt-6">
        <div className="tbp-card p-4 text-center">
          <Globe size={16} className="text-gold-400 mx-auto mb-1" />
          <p className="text-lg font-bold text-[#F8F9FB]">{regionData.length}</p>
          <p className="text-[10px] text-[#8492AB]">Active Regions</p>
        </div>
        <div className="tbp-card p-4 text-center">
          <Star size={16} className="text-gold-400 mx-auto mb-1" />
          <p className="text-lg font-bold text-[#F8F9FB]">{regionData.reduce((s, r) => s + r.priorityCount, 0)}</p>
          <p className="text-[10px] text-[#8492AB]">Priority Prospects</p>
        </div>
        <div className="tbp-card p-4 text-center">
          <TrendingUp size={16} className="text-gold-400 mx-auto mb-1" />
          <p className="text-lg font-bold text-[#F8F9FB]">{Math.round(regionData.reduce((s, r) => s + r.avgScore, 0) / regionData.length)}</p>
          <p className="text-[10px] text-[#8492AB]">Global Avg Score</p>
        </div>
        <div className="tbp-card p-4 text-center">
          <MapPin size={16} className="text-gold-400 mx-auto mb-1" />
          <p className="text-lg font-bold text-[#F8F9FB]">{prospects.length}</p>
          <p className="text-[10px] text-[#8492AB]">Total Prospects</p>
        </div>
      </div>
    </DashboardLayout>
  );
}
