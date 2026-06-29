'use client';

import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { fetchAllProspects, fetchProspectById } from '@/lib/queries';
import { generateBriefingPack } from '@/lib/ai/briefing-pack';
import { SkeletonCard } from '@/components/ui/Skeleton';
import type { Prospect, BriefingPack } from '@/types';
import { FileText, Download, CheckCircle, AlertTriangle, ChevronDown, ChevronUp } from 'lucide-react';

export default function BriefingPackGenerator() {
  const [prospects, setProspects] = useState<Prospect[]>([]);
  const [listLoading, setListLoading] = useState(true);
  useEffect(() => { fetchAllProspects().then(setProspects).finally(() => setListLoading(false)); }, []);

  if (listLoading) return <DashboardLayout title="Briefing Pack Generator" subtitle="Loading..."><SkeletonCard /></DashboardLayout>;

  const [selectedId, setSelectedId] = useState<string>('');
  const [pack, setPack] = useState<BriefingPack | null>(null);
  const [loading, setLoading] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const [prospect, setProspect] = useState<Prospect | undefined>(undefined);
  useEffect(() => {
    if (!selectedId) { setProspect(undefined); return; }
    fetchProspectById(selectedId).then(setProspect);
  }, [selectedId]);

  const handleGenerate = async () => {
    if (!prospect) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    setPack(generateBriefingPack(prospect));
    setLoading(false);
  };

  const toggleSection = (id: string) => setExpandedSection(expandedSection === id ? null : id);

  const SECTIONS = pack ? [
    { id: 'background', label: 'Background & Context', content: pack.background_note },
    { id: 'why_fits', label: 'Why This Prospect Fits TBP', content: pack.why_prospect_fits_tbp },
    { id: 'themes', label: 'Relevant TBP Themes', content: pack.relevant_tbp_themes.join(', ') },
    { id: 'conversation', label: 'Suggested Conversation Angle', content: pack.suggested_conversation_angle },
    { id: 'entry_point', label: 'Potential TBP Entry Point', content: pack.potential_tbp_entry_point },
    { id: 'questions', label: 'Likely Questions & Concerns', content: pack.likely_questions_or_concerns.join('\n') },
    { id: 'contact', label: 'Recommended Contact Route', content: pack.recommended_contact_route },
    { id: 'intro_email', label: 'Draft Introductory Email', content: `Subject: ${pack.draft_introductory_email.subject}\n\n${pack.draft_introductory_email.body}` },
    { id: 'followup_email', label: 'Draft Follow-Up Email', content: `Subject: ${pack.draft_follow_up_email.subject}\n\n${pack.draft_follow_up_email.body}` },
    { id: 'agenda', label: 'Suggested Meeting Agenda', content: pack.suggested_meeting_agenda.map(a => `${a.time} — ${a.item} (${a.owner})`).join('\n') },
    { id: 'actions', label: 'Post-Meeting Actions', content: pack.post_meeting_action_template.map(a => `☐ ${a.action} — ${a.owner}, ${a.deadline}`).join('\n') },
  ] : [];

  return (
    <DashboardLayout title="Briefing Pack Generator" subtitle="Generate TBP internal briefing packs for prospects">
      {/* Prospect Selector */}
      <div className="tbp-card p-5 mb-6">
        <div className="flex items-end gap-4">
          <div className="flex-1">
            <label className="text-[10px] text-[#8492AB] uppercase tracking-wider mb-1.5 block">Select Prospect</label>
            <select
              value={selectedId}
              onChange={e => { setSelectedId(e.target.value); setPack(null); }}
              className="w-full bg-[#0D1628] border border-[#1E2D4A] rounded-lg px-3 py-2.5 text-xs text-[#F8F9FB] focus:outline-none focus:border-[#C9A44C]/50"
            >
              <option value="">— Choose a prospect —</option>
              {(listLoading ? [] : prospects).map(p => (
                <option key={p.id} value={p.id}>{p.prospect_name} ({p.suitability_score}/100 — {p.region})</option>
              ))}
            </select>
          </div>
          <button
            onClick={handleGenerate}
            disabled={!selectedId || loading}
            className="flex items-center gap-2 px-5 py-2.5 bg-gold-500/15 border border-gold-500/30 rounded-lg text-xs font-medium text-gold-400 hover:bg-gold-500/20 transition-colors disabled:opacity-50"
          >
            <FileText size={14} />
            {loading ? 'Generating...' : 'Generate Briefing Pack'}
          </button>
        </div>
        {prospect && (
          <div className="mt-3 flex items-center gap-3 text-[10px] text-[#8492AB]">
            <span>{prospect.prospect_type}</span>
            <span className="text-[#3A4A6B]">|</span>
            <span>{prospect.city}, {prospect.country}</span>
            <span className="text-[#3A4A6B]">|</span>
            <span>Score: {prospect.suitability_score}</span>
            <span className="text-[#3A4A6B]">|</span>
            <span>Pipeline: {prospect.pipeline_stage}</span>
          </div>
        )}
      </div>

      {/* Briefing Pack Content */}
      {pack && (
        <div className="space-y-4">
          {/* Governance Warning */}
          <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle size={16} className="text-yellow-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-yellow-300 mb-1">Governance Warning — Internal Use Only</p>
                <p className="text-[11px] text-yellow-200/70 leading-relaxed">{pack.governance_warning}</p>
              </div>
            </div>
          </div>

          {/* Sections */}
          <div className="tbp-card overflow-hidden">
            {SECTIONS.map((section, i) => (
              <div key={section.id} className={i < SECTIONS.length - 1 ? 'border-b border-[#1E2D4A]' : ''}>
                <button
                  className="w-full flex items-center justify-between px-5 py-3 text-left hover:bg-[#111D36] transition-colors"
                  onClick={() => toggleSection(section.id)}
                >
                  <span className="text-xs font-medium text-[#F8F9FB]">{section.label}</span>
                  {expandedSection === section.id ? <ChevronUp size={14} className="text-[#8492AB]" /> : <ChevronDown size={14} className="text-[#8492AB]" />}
                </button>
                {expandedSection === section.id && (
                  <div className="px-5 pb-4">
                    <p className="text-xs text-[#8492AB] leading-relaxed whitespace-pre-wrap">{section.content}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-gold-500/15 border border-gold-500/30 rounded-lg text-xs font-medium text-gold-400 hover:bg-gold-500/20 transition-colors">
                <Download size={14} /> Export / Print
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-[#1E2D4A] rounded-lg text-xs text-[#8492AB] hover:text-[#F8F9FB] transition-colors">
                <CheckCircle size={14} /> Approve for Use
              </button>
            </div>
            <span className="text-[10px] text-[#3A4A6B]">Internal discussion purposes only</span>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
