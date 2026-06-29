'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { runProspectDiscovery } from '@/lib/ai/briefing-pack';
import { ProspectCard } from '@/components/cards/ProspectCard';
import { ClassificationBadge } from '@/components/cards/ClassificationBadge';
import type { Prospect, Region, ProspectType, SectorFocus, SourceQuality, DiscoverySearchParams } from '@/types';
import { Search, Globe, RotateCcw } from 'lucide-react';

const REGIONS: (Region | 'All')[] = ['All', 'North America', 'United Kingdom & Europe', 'Middle East & Gulf', 'Southeast Asia', 'South Asia', 'Central Asia', 'East Asia', 'Africa', 'Latin America', 'Oceania'];
const TYPES: (ProspectType | 'All')[] = ['All', 'Single-Family Office', 'Multi-Family Office', 'Family-Controlled Investment Company', 'Family Holding Company', 'Founder-Led Conglomerate', 'Private Investment Group', 'HNWI Investment Entity', 'Permanent-Capital Private Group', 'Strategic Private Capital Group', 'Private Bank Family Office Desk', 'Adviser / Introducer Channel', 'Family Business Network', 'Family Office Event / Forum'];
const SECTORS: (SectorFocus | 'All')[] = ['All', 'Trade', 'Logistics', 'Ports', 'Maritime', 'Energy', 'Infrastructure', 'Real Estate', 'Data Infrastructure', 'Technology', 'Manufacturing', 'Food / Agribusiness', 'Healthcare', 'Financial Services', 'Emerging Markets', 'Industrial Platforms'];
const DEPTHS = ['Quick', 'Standard', 'Deep'] as const;

export default function GlobalDiscovery() {
  const [params, setParams] = useState<DiscoverySearchParams>({});
  const [results, setResults] = useState<Prospect[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const updateParam = <K extends keyof DiscoverySearchParams>(key: K, value: DiscoverySearchParams[K]) =>
    setParams(prev => ({ ...prev, [key]: value }));

  const handleSearch = async () => {
    setLoading(true);
    setSearched(true);
    const res = await runProspectDiscovery(params);
    setResults(res);
    setLoading(false);
  };

  const handleReset = () => {
    setParams({});
    setResults(null);
    setSearched(false);
  };

  return (
    <DashboardLayout title="Global Prospect Discovery" subtitle="Search for family offices and capital groups across global regions">
      {/* Search Form */}
      <div className="tbp-card p-5 mb-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-4">
          <div>
            <label className="text-[10px] text-[#8492AB] uppercase tracking-wider mb-1.5 block">Region</label>
            <select value={params.region ?? 'All'} onChange={e => updateParam('region', e.target.value === 'All' ? undefined : e.target.value as Region)}
              className="w-full bg-[#0D1628] border border-[#1E2D4A] rounded-lg px-3 py-2 text-xs text-[#F8F9FB] focus:outline-none focus:border-[#C9A44C]/50">
              {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
          <div>
            <label className="text-[10px] text-[#8492AB] uppercase tracking-wider mb-1.5 block">Country</label>
            <input type="text" placeholder="e.g. UAE, Singapore..." value={params.country ?? ''} onChange={e => updateParam('country', e.target.value || undefined)}
              className="w-full bg-[#0D1628] border border-[#1E2D4A] rounded-lg px-3 py-2 text-xs text-[#F8F9FB] placeholder-[#3A4A6B] focus:outline-none focus:border-[#C9A44C]/50" />
          </div>
          <div>
            <label className="text-[10px] text-[#8492AB] uppercase tracking-wider mb-1.5 block">City</label>
            <input type="text" placeholder="e.g. London, Dubai..." value={params.city ?? ''} onChange={e => updateParam('city', e.target.value || undefined)}
              className="w-full bg-[#0D1628] border border-[#1E2D4A] rounded-lg px-3 py-2 text-xs text-[#F8F9FB] placeholder-[#3A4A6B] focus:outline-none focus:border-[#C9A44C]/50" />
          </div>
          <div>
            <label className="text-[10px] text-[#8492AB] uppercase tracking-wider mb-1.5 block">Category</label>
            <select value={params.prospect_category ?? 'All'} onChange={e => updateParam('prospect_category', e.target.value === 'All' ? undefined : e.target.value as ProspectType)}
              className="w-full bg-[#0D1628] border border-[#1E2D4A] rounded-lg px-3 py-2 text-xs text-[#F8F9FB] focus:outline-none focus:border-[#C9A44C]/50">
              {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="text-[10px] text-[#8492AB] uppercase tracking-wider mb-1.5 block">Sector Focus</label>
            <select value={params.sector_focus ?? 'All'} onChange={e => updateParam('sector_focus', e.target.value === 'All' ? undefined : e.target.value as SectorFocus)}
              className="w-full bg-[#0D1628] border border-[#1E2D4A] rounded-lg px-3 py-2 text-xs text-[#F8F9FB] focus:outline-none focus:border-[#C9A44C]/50">
              {SECTORS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="text-[10px] text-[#8492AB] uppercase tracking-wider mb-1.5 block">Min. Score</label>
            <input type="number" min={0} max={100} placeholder="0" value={params.min_suitability_score ?? ''} onChange={e => updateParam('min_suitability_score', e.target.value ? Number(e.target.value) : undefined)}
              className="w-full bg-[#0D1628] border border-[#1E2D4A] rounded-lg px-3 py-2 text-xs text-[#F8F9FB] placeholder-[#3A4A6B] focus:outline-none focus:border-[#C9A44C]/50" />
          </div>
          <div>
            <label className="text-[10px] text-[#8492AB] uppercase tracking-wider mb-1.5 block">Source Quality</label>
            <select value={params.source_type ?? 'All'} onChange={e => updateParam('source_type', e.target.value === 'All' ? undefined : e.target.value as SourceQuality)}
              className="w-full bg-[#0D1628] border border-[#1E2D4A] rounded-lg px-3 py-2 text-xs text-[#F8F9FB] focus:outline-none focus:border-[#C9A44C]/50">
              {['All', 'Verified Public', 'Public Reference', 'Inferred', 'Unverified'].map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="text-[10px] text-[#8492AB] uppercase tracking-wider mb-1.5 block">Search Depth</label>
            <select value={params.search_depth ?? 'Standard'} onChange={e => updateParam('search_depth', e.target.value as DiscoverySearchParams['search_depth'])}
              className="w-full bg-[#0D1628] border border-[#1E2D4A] rounded-lg px-3 py-2 text-xs text-[#F8F9FB] focus:outline-none focus:border-[#C9A44C]/50">
              {DEPTHS.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={handleSearch} disabled={loading}
            className="flex items-center gap-2 px-5 py-2 bg-gold-500/15 border border-gold-500/30 rounded-lg text-xs font-medium text-gold-400 hover:bg-gold-500/20 transition-colors disabled:opacity-50">
            {loading ? <RotateCcw size={14} className="animate-spin" /> : <Search size={14} />}
            {loading ? 'Searching...' : 'Run Discovery Search'}
          </button>
          <button onClick={handleReset}
            className="px-4 py-2 border border-[#1E2D4A] rounded-lg text-xs text-[#8492AB] hover:text-[#F8F9FB] transition-colors">
            Reset
          </button>
          <span className="text-[10px] text-[#3A4A6B] ml-auto">API search (Tavily/Brave/SerpAPI) → DB fallback</span>
        </div>
      </div>

      {/* Results */}
      {loading && (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <RotateCcw size={24} className="animate-spin text-gold-400 mx-auto mb-3" />
            <p className="text-sm text-[#8492AB]">Running discovery search...</p>
          </div>
        </div>
      )}

      {searched && !loading && results && results.length === 0 && (
        <div className="tbp-card p-8 text-center">
          <Globe size={32} className="text-[#3A4A6B] mx-auto mb-3" />
          <p className="text-sm text-[#8492AB]">No prospects match your search criteria.</p>
          <p className="text-xs text-[#3A4A6B] mt-1">Try broadening your filters or selecting a different region.</p>
        </div>
      )}

      {results && results.length > 0 && (
        <>
          <p className="text-xs text-[#8492AB] mb-3">{results.length} prospect(s) found</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {results.map(p => (
              <ProspectCard key={p.id} prospect={p} />
            ))}
          </div>
        </>
      )}
    </DashboardLayout>
  );
}
