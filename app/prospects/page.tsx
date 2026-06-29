'use client';

import { useState, useMemo, useEffect, useCallback } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { fetchAllProspects, insertProspect, updateProspect, deleteProspect } from '@/lib/queries';
import { ClassificationBadge } from '@/components/cards/ClassificationBadge';
import { ScoreBar } from '@/components/cards/ScoreBar';
import ProspectFormModal from '@/components/forms/ProspectFormModal';
import DeleteConfirmDialog from '@/components/forms/DeleteConfirmDialog';
import type { Prospect, Region, ProspectType, ProspectClassification } from '@/types';
import { exportProspectsToCSV } from '@/lib/export/csv';
import { SkeletonTable } from '@/components/ui/Skeleton';
import { Plus, Edit3, Trash2, Download, Search, Filter, ArrowUpDown } from 'lucide-react';

type SortKey = 'prospect_name' | 'suitability_score' | 'region' | 'pipeline_stage';

export default function ProspectLonglist() {
  const [prospects, setProspects] = useState<Prospect[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { fetchAllProspects().then(setProspects).finally(() => setLoading(false)); }, []);

  const [search, setSearch] = useState('');
  const [regionFilter, setRegionFilter] = useState<string>('All');
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [classFilter, setClassFilter] = useState<string>('All');
  const [sortKey, setSortKey] = useState<SortKey>('suitability_score');
  const [sortDesc, setSortDesc] = useState(true);
  const [selected, setSelected] = useState<Prospect | null>(null);

  const [formOpen, setFormOpen] = useState(false);
  const [editingProspect, setEditingProspect] = useState<Prospect | undefined>(undefined);
  const [deleteTarget, setDeleteTarget] = useState<Prospect | null>(null);

  const refresh = useCallback(async () => {
    const p = await fetchAllProspects();
    setProspects(p);
  }, []);

  const handleSave = async (data: Partial<Prospect>) => {
    if (editingProspect) {
      await updateProspect(editingProspect.id, data);
    } else {
      await insertProspect(data);
    }
    await refresh();
    setFormOpen(false);
    setEditingProspect(undefined);
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    await deleteProspect(deleteTarget.id);
    await refresh();
    setDeleteTarget(null);
  };

  const openAdd = () => {
    setEditingProspect(undefined);
    setFormOpen(true);
  };

  const openEdit = (p: Prospect) => {
    setEditingProspect(p);
    setFormOpen(true);
  };

  const regions = useMemo(() => ['All', ...Array.from(new Set(prospects.map(p => p.region)))], [prospects]);
  const types = useMemo(() => ['All', ...Array.from(new Set(prospects.map(p => p.prospect_type)))], [prospects]);
  const classes = useMemo(() => ['All', ...Array.from(new Set(prospects.map(p => p.classification)))], [prospects]);

  const filtered = useMemo(() => {
    let list = [...prospects];
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(p =>
        p.prospect_name.toLowerCase().includes(q) ||
        p.country.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.assigned_owner.toLowerCase().includes(q)
      );
    }
    if (regionFilter !== 'All') list = list.filter(p => p.region === regionFilter);
    if (typeFilter !== 'All') list = list.filter(p => p.prospect_type === typeFilter);
    if (classFilter !== 'All') list = list.filter(p => p.classification === classFilter);
    list.sort((a, b) => {
      const mul = sortDesc ? -1 : 1;
      if (sortKey === 'suitability_score') return mul * (a.suitability_score - b.suitability_score);
      if (sortKey === 'prospect_name') return mul * a.prospect_name.localeCompare(b.prospect_name);
      if (sortKey === 'region') return mul * a.region.localeCompare(b.region);
      return mul * a.pipeline_stage.localeCompare(b.pipeline_stage);
    });
    return list;
  }, [search, regionFilter, typeFilter, classFilter, sortKey, sortDesc]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDesc(!sortDesc);
    else { setSortKey(key); setSortDesc(true); }
  };

  if (loading) return <DashboardLayout title="Prospect Longlist" subtitle="Loading prospects..."><SkeletonTable rows={8} /></DashboardLayout>;

  return (
    <DashboardLayout title="Prospect Longlist" subtitle={`${filtered.length} prospects · ${prospects.length} total discovered`}>
      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#3A4A6B]" />
          <input
            type="text" placeholder="Search by name, country, city, owner..."
            value={search} onChange={e => setSearch(e.target.value)}
            className="w-full bg-[#0D1628] border border-[#1E2D4A] rounded-lg pl-9 pr-3 py-2 text-xs text-[#F8F9FB] placeholder-[#3A4A6B] focus:outline-none focus:border-[#C9A44C]/50"
          />
        </div>
        <button onClick={() => exportProspectsToCSV(filtered, `prospects-${new Date().toISOString().slice(0, 10)}`)}
          className="flex items-center gap-1.5 px-3 py-2 border border-[#1E2D4A] rounded-lg text-xs text-[#8492AB] hover:text-[#F8F9FB] hover:border-[#C9A44C]/30 transition-colors">
          <Download size={13} /> Export CSV
        </button>
        <button onClick={openAdd} className="flex items-center gap-1.5 px-3 py-2 bg-gold-500/15 border border-gold-500/30 rounded-lg text-xs font-medium text-gold-400 hover:bg-gold-500/20 transition-colors">
          <Plus size={13} /> Add Prospect
        </button>
        <div className="flex items-center gap-2">
          <Filter size={13} className="text-[#8492AB]" />
          <select value={regionFilter} onChange={e => setRegionFilter(e.target.value)}
            className="bg-[#0D1628] border border-[#1E2D4A] rounded-lg px-2.5 py-2 text-[11px] text-[#F8F9FB] focus:outline-none focus:border-[#C9A44C]/50">
            {regions.map(r => <option key={r} value={r}>{r === 'All' ? 'All Regions' : r}</option>)}
          </select>
          <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)}
            className="bg-[#0D1628] border border-[#1E2D4A] rounded-lg px-2.5 py-2 text-[11px] text-[#F8F9FB] focus:outline-none focus:border-[#C9A44C]/50">
            {types.map(t => <option key={t} value={t}>{t === 'All' ? 'All Types' : t}</option>)}
          </select>
          <select value={classFilter} onChange={e => setClassFilter(e.target.value)}
            className="bg-[#0D1628] border border-[#1E2D4A] rounded-lg px-2.5 py-2 text-[11px] text-[#F8F9FB] focus:outline-none focus:border-[#C9A44C]/50">
            {classes.map(c => <option key={c} value={c}>{c === 'All' ? 'All Classifications' : c}</option>)}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="tbp-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="tbp-table">
            <thead>
              <tr>
                <th className="cursor-pointer" onClick={() => toggleSort('prospect_name')}>
                  <div className="flex items-center gap-1">Name <ArrowUpDown size={11} /></div>
                </th>
                <th>Type</th>
                <th className="cursor-pointer" onClick={() => toggleSort('region')}>
                  <div className="flex items-center gap-1">Region <ArrowUpDown size={11} /></div>
                </th>
                <th>Country</th>
                <th className="cursor-pointer" onClick={() => toggleSort('suitability_score')}>
                  <div className="flex items-center gap-1">Score <ArrowUpDown size={11} /></div>
                </th>
                <th>Classification</th>
                <th className="cursor-pointer" onClick={() => toggleSort('pipeline_stage')}>
                  <div className="flex items-center gap-1">Pipeline <ArrowUpDown size={11} /></div>
                </th>
                <th>Owner</th>
                <th className="w-20">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id} className="cursor-pointer hover:bg-[#111D36]" onClick={() => setSelected(p)}>
                  <td className="font-medium text-[#F8F9FB]">{p.prospect_name}</td>
                  <td className="text-[#8492AB] text-[11px]">{p.prospect_type}</td>
                  <td className="text-[#8492AB] text-[11px]">{p.region}</td>
                  <td className="text-[#8492AB] text-[11px]">{p.country}</td>
                  <td><ScoreBar score={p.suitability_score} /></td>
                  <td><ClassificationBadge classification={p.classification} /></td>
                  <td className="text-[11px] text-[#8492AB]">{p.pipeline_stage}</td>
                  <td className="text-[11px] text-[#8492AB]">{p.assigned_owner}</td>
                  <td>
                    <div className="flex items-center gap-1">
                      <button onClick={e => { e.stopPropagation(); openEdit(p); }} className="p-1 rounded hover:bg-[#1E2D4A] text-[#8492AB] hover:text-gold-400 transition-colors" title="Edit">
                        <Edit3 size={12} />
                      </button>
                      <button onClick={e => { e.stopPropagation(); setDeleteTarget(p); }} className="p-1 rounded hover:bg-[#1E2D4A] text-[#8492AB] hover:text-red-400 transition-colors" title="Delete">
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Form Modal */}
      <ProspectFormModal open={formOpen} prospect={editingProspect} onClose={() => { setFormOpen(false); setEditingProspect(undefined); }} onSave={handleSave} />

      {/* Delete Confirmation */}
      <DeleteConfirmDialog open={!!deleteTarget} prospectName={deleteTarget?.prospect_name ?? ''} onClose={() => setDeleteTarget(null)} onConfirm={handleDelete} />

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setSelected(null)}>
          <div className="bg-[#0D1628] border border-[#1E2D4A] rounded-xl max-w-2xl w-full mx-4 max-h-[85vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="sticky top-0 bg-[#0D1628] px-6 py-4 border-b border-[#1E2D4A] flex items-center justify-between">
              <h2 className="text-base font-semibold text-[#F8F9FB]">{selected.prospect_name}</h2>
              <button onClick={() => setSelected(null)} className="text-[#8492AB] hover:text-[#F8F9FB] text-lg">&times;</button>
            </div>
            <div className="p-6 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] text-[#8492AB] uppercase tracking-wider mb-1">Type</p>
                  <p className="text-sm text-[#F8F9FB]">{selected.prospect_type}</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#8492AB] uppercase tracking-wider mb-1">Location</p>
                  <p className="text-sm text-[#F8F9FB]">{selected.city}, {selected.country} · {selected.region}</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#8492AB] uppercase tracking-wider mb-1">Classification</p>
                  <ClassificationBadge classification={selected.classification} />
                </div>
                <div>
                  <p className="text-[10px] text-[#8492AB] uppercase tracking-wider mb-1">Pipeline Stage</p>
                  <p className="text-sm text-[#F8F9FB]">{selected.pipeline_stage}</p>
                </div>
              </div>
              <div>
                <p className="text-[10px] text-[#8492AB] uppercase tracking-wider mb-1">Background</p>
                <p className="text-xs text-[#F8F9FB] leading-relaxed">{selected.family_or_group_background}</p>
              </div>
              <div>
                <p className="text-[10px] text-[#8492AB] uppercase tracking-wider mb-1">TBP Relevance</p>
                <p className="text-xs text-[#F8F9FB] leading-relaxed">{selected.tbp_relevance_summary}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] text-[#8492AB] uppercase tracking-wider mb-2">Sector Interests</p>
                  <div className="flex flex-wrap gap-1.5">
                    {selected.sector_interests.map(s => (
                      <span key={s} className="px-2 py-0.5 bg-[#1E2D4A] rounded text-[10px] text-[#8492AB]">{s}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[10px] text-[#8492AB] uppercase tracking-wider mb-2">Best TBP Entry Point</p>
                  <p className="text-xs text-[#F8F9FB]">{selected.best_tbp_entry_point}</p>
                </div>
              </div>
              <div>
                <p className="text-[10px] text-[#8492AB] uppercase tracking-wider mb-1">Next Action</p>
                <p className="text-xs text-[#F8F9FB]">{selected.next_action} — Due: {selected.next_action_date}</p>
              </div>
              {selected.diligence_flags.length > 0 && (
                <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-3">
                  <p className="text-[10px] text-red-400 uppercase tracking-wider mb-1">Diligence Flags</p>
                  <ul className="list-disc list-inside text-xs text-red-300 space-y-0.5">
                    {selected.diligence_flags.map((f, i) => <li key={i}>{f}</li>)}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
