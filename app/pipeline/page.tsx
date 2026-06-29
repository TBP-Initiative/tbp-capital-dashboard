'use client';

import { useState, useMemo, useEffect, useCallback } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { fetchAllProspects, updateProspect } from '@/lib/queries';
import { ClassificationBadge } from '@/components/cards/ClassificationBadge';
import { useToast } from '@/components/ui/Toast';
import { usePolling } from '@/lib/usePolling';
import { SkeletonTable } from '@/components/ui/Skeleton';
import type { PipelineStage, Prospect } from '@/types';
import { MapPin, User, Columns3, Rows3 } from 'lucide-react';

const STAGE_ORDER: PipelineStage[] = [
  'Identified', 'Profiled', 'Scored', 'Reviewed',
  'Approved for Approach', 'Warm Introduction Sought', 'Contacted',
  'Meeting Proposed', 'Meeting Scheduled', 'Briefing Pack Sent',
  'Follow-Up Required', 'Diligence / Review', 'Commitment Discussion',
  'Joined Circle', 'Not Suitable / Parked',
];

export default function PipelineTracker() {
  const [prospects, setProspects] = useState<Prospect[]>([]);
  const [loading, setLoading] = useState(true);
  const [dragId, setDragId] = useState<string | null>(null);
  const { toast } = useToast();

  const refresh = useCallback(async () => {
    const p = await fetchAllProspects();
    setProspects(p);
  }, []);

  useEffect(() => { refresh().finally(() => setLoading(false)); }, [refresh]);
  usePolling(refresh, 30000);

  const handleDrop = async (prospectId: string, targetStage: PipelineStage) => {
    toast('info', 'Moving prospect...');
    const result = await updateProspect(prospectId, { pipeline_stage: targetStage });
    if (result) {
      toast('success', `Moved to ${targetStage}`);
      await refresh();
    } else {
      toast('error', 'Failed to move prospect');
    }
    setDragId(null);
  };

  const [stageFilter, setStageFilter] = useState<PipelineStage | 'All'>('All');

  const stageCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    STAGE_ORDER.forEach(s => { counts[s] = 0; });
    prospects.forEach(p => {
      counts[p.pipeline_stage] = (counts[p.pipeline_stage] ?? 0) + 1;
    });
    return Object.entries(counts).filter(([, v]) => v > 0);
  }, [prospects]);

  const filtered = stageFilter === 'All' ? prospects : prospects.filter(p => p.pipeline_stage === stageFilter);

  const [viewMode, setViewMode] = useState<'kanban' | 'single'>('single');

  if (loading) return <DashboardLayout title="Pipeline Tracker" subtitle="Loading pipeline..."><SkeletonTable rows={6} /></DashboardLayout>;

  return (
    <DashboardLayout title="Pipeline Tracker" subtitle={`${prospects.length} prospects across ${stageCounts.length} active stages`}>
      {/* View Toggle */}
      <div className="flex items-center gap-2 mb-4">
        <button onClick={() => setViewMode('kanban')} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-medium border transition-colors ${viewMode === 'kanban' ? 'bg-gold-500/15 border-gold-500/30 text-gold-400' : 'bg-[#0D1628] border-[#1E2D4A] text-[#8492AB] hover:border-[#C9A44C]/30'}`}>
          <Columns3 size={12} /> Kanban
        </button>
        <button onClick={() => setViewMode('single')} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-medium border transition-colors ${viewMode === 'single' ? 'bg-gold-500/15 border-gold-500/30 text-gold-400' : 'bg-[#0D1628] border-[#1E2D4A] text-[#8492AB] hover:border-[#C9A44C]/30'}`}>
          <Rows3 size={12} /> Table
        </button>
        <span className="text-[9px] text-[#3A4A6B] ml-2">Drag cards between columns to update stage</span>
      </div>

      {/* Stage Counts */}
      <div className="flex flex-wrap gap-2 mb-5">
        <button
          onClick={() => setStageFilter('All')}
          className={`px-3 py-1.5 rounded-lg text-[10px] font-medium border transition-colors ${
            stageFilter === 'All'
              ? 'bg-gold-500/15 border-gold-500/30 text-gold-400'
              : 'bg-[#0D1628] border-[#1E2D4A] text-[#8492AB] hover:border-[#C9A44C]/30'
          }`}
        >
          All ({prospects.length})
        </button>
        {stageCounts.map(([stage, count]) => (
          <button
            key={stage}
            onClick={() => setStageFilter(stage as PipelineStage)}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-medium border transition-colors ${
              stageFilter === stage
                ? 'bg-gold-500/15 border-gold-500/30 text-gold-400'
                : 'bg-[#0D1628] border-[#1E2D4A] text-[#8492AB] hover:border-[#C9A44C]/30'
            }`}
          >
            {stage} ({count})
          </button>
        ))}
      </div>

      {/* Kanban Board */}
      {viewMode === 'kanban' ? (
        <div className="overflow-x-auto pb-4">
          <div className="flex gap-4" style={{ minWidth: STAGE_ORDER.length * 260 }}>
            {STAGE_ORDER.map(stage => {
              const stageProspects = prospects.filter(p => p.pipeline_stage === stage);
              if (stageProspects.length === 0) return null;
              return (
                <div
                  key={stage}
                  className="w-60 shrink-0"
                  onDragOver={e => { e.preventDefault(); e.currentTarget.style.opacity = '0.7'; }}
                  onDragLeave={e => { e.currentTarget.style.opacity = '1'; }}
                  onDrop={e => {
                    e.preventDefault();
                    e.currentTarget.style.opacity = '1';
                    const id = e.dataTransfer.getData('text/plain');
                    if (id) handleDrop(id, stage);
                  }}
                >
                  <div className="bg-[#0D1628] rounded-lg p-3">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-[11px] font-semibold text-[#F8F9FB]">{stage}</h3>
                      <span className="text-[10px] text-[#8492AB] bg-[#1E2D4A] px-2 py-0.5 rounded-full">{stageProspects.length}</span>
                    </div>
                    <div className="space-y-2">
                      {stageProspects.map(p => (
                        <div
                          key={p.id}
                          draggable
                          onDragStart={e => {
                            setDragId(p.id);
                            e.dataTransfer.setData('text/plain', p.id);
                            e.currentTarget.style.opacity = '0.5';
                          }}
                          onDragEnd={e => { e.currentTarget.style.opacity = '1'; setDragId(null); }}
                          className="bg-[#080C18] rounded-lg p-3 border border-[#1E2D4A] cursor-grab active:cursor-grabbing hover:border-[#C9A44C]/30 transition-colors"
                        >
                          <p className="text-xs font-medium text-[#F8F9FB] mb-1.5">{p.prospect_name}</p>
                          <ClassificationBadge classification={p.classification} />
                          <div className="mt-2 space-y-1 text-[10px] text-[#8492AB]">
                            <div className="flex items-center gap-1"><MapPin size={9} />{p.city}, {p.country}</div>
                            <div className="flex items-center gap-1"><User size={9} />{p.assigned_owner}</div>
                          </div>
                          <div className="mt-2 pt-2 border-t border-[#1E2D4A] flex items-center justify-between">
                            <span className="text-[10px] text-gold-400 font-medium">{p.suitability_score}</span>
                            <span className="text-[9px] text-[#3A4A6B]">{p.next_action_date}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Single Stage View */
        <div className="tbp-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="tbp-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Stage</th>
                  <th>Score</th>
                  <th>Classification</th>
                  <th>Region</th>
                  <th>Owner</th>
                  <th>Next Action</th>
                  <th>Due</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(p => (
                  <tr key={p.id}>
                    <td className="font-medium text-[#F8F9FB]">{p.prospect_name}</td>
                    <td><span className="text-xs text-gold-400">{p.pipeline_stage}</span></td>
                    <td className="text-[#F8F9FB] font-semibold">{p.suitability_score}</td>
                    <td><ClassificationBadge classification={p.classification} /></td>
                    <td className="text-[#8492AB] text-[11px]">{p.region}</td>
                    <td className="text-[#8492AB] text-[11px]">{p.assigned_owner}</td>
                    <td className="text-[#8492AB] text-[11px] max-w-[200px] truncate">{p.next_action}</td>
                    <td className="text-[#8492AB] text-[11px]">{p.next_action_date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
