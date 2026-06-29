'use client';

import { useState } from 'react';
import type { Prospect, Region, ProspectType, SectorFocus, SourceQuality, ExposureLevel, ProspectClassification, PipelineStage, BriefingPackStatus, TBPCorridor } from '@/types';

const REGIONS: Region[] = ['North America', 'United Kingdom & Europe', 'Middle East & Gulf', 'Southeast Asia', 'South Asia', 'Central Asia', 'East Asia', 'Africa', 'Latin America', 'Oceania'];
const TYPES: ProspectType[] = ['Single-Family Office', 'Multi-Family Office', 'Family-Controlled Investment Company', 'Family Holding Company', 'Founder-Led Conglomerate', 'Private Investment Group', 'HNWI Investment Entity', 'Permanent-Capital Private Group', 'Strategic Private Capital Group', 'Private Bank Family Office Desk', 'Adviser / Introducer Channel', 'Family Business Network', 'Family Office Event / Forum'];
const SECTORS: SectorFocus[] = ['Trade', 'Logistics', 'Ports', 'Maritime', 'Energy', 'Infrastructure', 'Real Estate', 'Data Infrastructure', 'Technology', 'Manufacturing', 'Food / Agribusiness', 'Healthcare', 'Financial Services', 'Emerging Markets', 'Industrial Platforms'];
const EXPOSURE_LEVELS: ExposureLevel[] = ['High', 'Medium', 'Low', 'None', 'Unknown'];
const SOURCE_QUALITIES: SourceQuality[] = ['Verified Public', 'Public Reference', 'Inferred', 'Unverified'];
const CLASSIFICATIONS: ProspectClassification[] = ['Priority Founding Steward Prospect', 'Strong Potential Prospect', 'Monitor / Secondary Prospect', 'Not Currently Suitable'];
const STAGES: PipelineStage[] = ['Identified', 'Profiled', 'Scored', 'Reviewed', 'Approved for Approach', 'Warm Introduction Sought', 'Contacted', 'Meeting Proposed', 'Meeting Scheduled', 'Briefing Pack Sent', 'Follow-Up Required', 'Diligence / Review', 'Commitment Discussion', 'Joined Circle', 'Not Suitable / Parked'];
const BRIEFING_STATUSES: BriefingPackStatus[] = ['Not Started', 'In Progress', 'Draft', 'Reviewed', 'Approved'];
const CORRIDORS: TBPCorridor[] = [
  'TBP New York/Newark North America Neutral Trade Corridor',
  'TBP London Canary Wharf Neutral Trade City / Corridor',
  'TBP Indonesia Southeast Asia Neutral Trade Corridor',
  'TBP Saudi Red Sea Corridor',
  'TBP Global Nomadic Trader Ecosystem',
  'ASMOFP™ Offshore Energy / Data Infrastructure',
  'TBP Capital Advisory & Coordination Office',
  'TBP Corridor Trust Bank concept',
  'TBP Neutral Trade Cities',
  'TBP Global Offshore Energy Corridor',
];

interface ProspectFormData {
  prospect_name: string;
  prospect_type: ProspectType;
  country: string;
  city: string;
  region: Region;
  website: string;
  source_quality: SourceQuality;
  family_or_group_background: string;
  investment_philosophy: string;
  known_investment_themes: string;
  sector_interests: SectorFocus[];
  long_horizon_capital_indicators: ExposureLevel;
  permanent_capital_indicators: ExposureLevel;
  direct_investment_activity: ExposureLevel;
  infrastructure_exposure: ExposureLevel;
  energy_exposure: ExposureLevel;
  logistics_transport_exposure: ExposureLevel;
  real_estate_exposure: ExposureLevel;
  technology_digital_infrastructure_exposure: ExposureLevel;
  emerging_markets_exposure: ExposureLevel;
  governance_stewardship_language: ExposureLevel;
  tbp_relevance_summary: string;
  best_tbp_entry_point: TBPCorridor;
  suggested_conversation_angle: string;
  recommended_contact_route: string;
  suitability_score: number;
  classification: ProspectClassification;
  pipeline_stage: PipelineStage;
  assigned_owner: string;
  next_action: string;
  next_action_date: string;
  briefing_pack_status: BriefingPackStatus;
}

function prospectToFormData(p: Prospect): ProspectFormData {
  return {
    prospect_name: p.prospect_name,
    prospect_type: p.prospect_type,
    country: p.country,
    city: p.city,
    region: p.region,
    website: p.website ?? '',
    source_quality: p.source_quality,
    family_or_group_background: p.family_or_group_background,
    investment_philosophy: p.investment_philosophy,
    known_investment_themes: p.known_investment_themes.join(', '),
    sector_interests: p.sector_interests as SectorFocus[],
    long_horizon_capital_indicators: p.long_horizon_capital_indicators,
    permanent_capital_indicators: p.permanent_capital_indicators,
    direct_investment_activity: p.direct_investment_activity,
    infrastructure_exposure: p.infrastructure_exposure,
    energy_exposure: p.energy_exposure,
    logistics_transport_exposure: p.logistics_transport_exposure,
    real_estate_exposure: p.real_estate_exposure,
    technology_digital_infrastructure_exposure: p.technology_digital_infrastructure_exposure,
    emerging_markets_exposure: p.emerging_markets_exposure,
    governance_stewardship_language: p.governance_stewardship_language,
    tbp_relevance_summary: p.tbp_relevance_summary,
    best_tbp_entry_point: p.best_tbp_entry_point,
    suggested_conversation_angle: p.suggested_conversation_angle,
    recommended_contact_route: p.recommended_contact_route,
    suitability_score: p.suitability_score,
    classification: p.classification,
    pipeline_stage: p.pipeline_stage,
    assigned_owner: p.assigned_owner,
    next_action: p.next_action,
    next_action_date: p.next_action_date,
    briefing_pack_status: p.briefing_pack_status,
  };
}

function defaultFormData(): ProspectFormData {
  return {
    prospect_name: '',
    prospect_type: 'Single-Family Office',
    country: '',
    city: '',
    region: 'North America',
    website: '',
    source_quality: 'Unverified',
    family_or_group_background: '',
    investment_philosophy: '',
    known_investment_themes: '',
    sector_interests: [],
    long_horizon_capital_indicators: 'Unknown',
    permanent_capital_indicators: 'Unknown',
    direct_investment_activity: 'Unknown',
    infrastructure_exposure: 'Unknown',
    energy_exposure: 'Unknown',
    logistics_transport_exposure: 'Unknown',
    real_estate_exposure: 'Unknown',
    technology_digital_infrastructure_exposure: 'Unknown',
    emerging_markets_exposure: 'Unknown',
    governance_stewardship_language: 'Unknown',
    tbp_relevance_summary: '',
    best_tbp_entry_point: 'TBP New York/Newark North America Neutral Trade Corridor',
    suggested_conversation_angle: '',
    recommended_contact_route: '',
    suitability_score: 0,
    classification: 'Monitor / Secondary Prospect',
    pipeline_stage: 'Identified',
    assigned_owner: '',
    next_action: '',
    next_action_date: '',
    briefing_pack_status: 'Not Started',
  };
}

interface Props {
  open: boolean;
  prospect?: Prospect;
  onClose: () => void;
  onSave: (data: Partial<Prospect>) => Promise<void>;
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-[10px] text-[#8492AB] uppercase tracking-wider mb-1 block">{label}</label>
      {children}
    </div>
  );
}

function Select({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: readonly string[] | string[] }) {
  return (
    <select value={value} onChange={e => onChange(e.target.value)}
      className="w-full bg-[#0D1628] border border-[#1E2D4A] rounded-lg px-2.5 py-1.5 text-xs text-[#F8F9FB] focus:outline-none focus:border-[#C9A44C]/50">
      {options.map(o => <option key={o} value={o}>{o}</option>)}
    </select>
  );
}

function Input({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <input type="text" value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
      className="w-full bg-[#0D1628] border border-[#1E2D4A] rounded-lg px-2.5 py-1.5 text-xs text-[#F8F9FB] placeholder-[#3A4A6B] focus:outline-none focus:border-[#C9A44C]/50" />
  );
}

function Textarea({ value, onChange, rows = 2 }: { value: string; onChange: (v: string) => void; rows?: number }) {
  return (
    <textarea value={value} onChange={e => onChange(e.target.value)} rows={rows}
      className="w-full bg-[#0D1628] border border-[#1E2D4A] rounded-lg px-2.5 py-1.5 text-xs text-[#F8F9FB] placeholder-[#3A4A6B] focus:outline-none focus:border-[#C9A44C]/50 resize-none" />
  );
}

function NumberInput({ value, onChange, min = 0, max = 100 }: { value: number; onChange: (v: number) => void; min?: number; max?: number }) {
  return (
    <input type="number" min={min} max={max} value={value} onChange={e => onChange(Math.min(max, Math.max(min, Number(e.target.value) || 0)))}
      className="w-full bg-[#0D1628] border border-[#1E2D4A] rounded-lg px-2.5 py-1.5 text-xs text-[#F8F9FB] focus:outline-none focus:border-[#C9A44C]/50" />
  );
}

function MultiSelect({ values, options, onChange }: { values: string[]; options: readonly string[] | string[]; onChange: (v: string[]) => void }) {
  const toggle = (opt: string) => {
    onChange(values.includes(opt) ? values.filter(x => x !== opt) : [...values, opt]);
  };
  return (
    <div className="flex flex-wrap gap-1">
      {options.map(opt => (
        <button key={opt} type="button" onClick={() => toggle(opt)}
          className={`px-2 py-0.5 rounded text-[10px] border transition-colors ${values.includes(opt) ? 'bg-gold-500/15 border-gold-500/30 text-gold-400' : 'bg-[#0D1628] border-[#1E2D4A] text-[#8492AB] hover:border-[#C9A44C]/30'}`}>
          {opt}
        </button>
      ))}
    </div>
  );
}

export default function ProspectFormModal({ open, prospect, onClose, onSave }: Props) {
  const [form, setForm] = useState<ProspectFormData>(prospect ? prospectToFormData(prospect) : defaultFormData());
  const [saving, setSaving] = useState(false);

  if (!open) return null;

  const update = <K extends keyof ProspectFormData>(k: K, v: ProspectFormData[K]) => setForm(prev => ({ ...prev, [k]: v }));

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSave({
        ...form,
        known_investment_themes: form.known_investment_themes.split(',').map(s => s.trim()).filter(Boolean),
        website: form.website || undefined,
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={onClose}>
      <div className="bg-[#0D1628] border border-[#1E2D4A] rounded-xl w-full max-w-3xl mx-4 max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="shrink-0 flex items-center justify-between px-6 py-4 border-b border-[#1E2D4A]">
          <h2 className="text-base font-semibold text-[#F8F9FB]">{prospect ? 'Edit Prospect' : 'Add Prospect'}</h2>
          <button onClick={onClose} className="text-[#8492AB] hover:text-[#F8F9FB] text-lg">&times;</button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5">
          {/* Section 1: Basic Info */}
          <div>
            <h3 className="text-xs font-semibold text-gold-400 mb-3">Basic Information</h3>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Prospect Name"><Input value={form.prospect_name} onChange={v => update('prospect_name', v)} /></Field>
              <Field label="Type"><Select value={form.prospect_type} onChange={v => update('prospect_type', v as ProspectType)} options={TYPES} /></Field>
              <Field label="Country"><Input value={form.country} onChange={v => update('country', v)} /></Field>
              <Field label="City"><Input value={form.city} onChange={v => update('city', v)} /></Field>
              <Field label="Region"><Select value={form.region} onChange={v => update('region', v as Region)} options={REGIONS} /></Field>
              <Field label="Website"><Input value={form.website} onChange={v => update('website', v)} placeholder="https://" /></Field>
            </div>
          </div>

          {/* Section 2: Profile */}
          <div className="border-t border-[#1E2D4A] pt-4">
            <h3 className="text-xs font-semibold text-gold-400 mb-3">Profile</h3>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Source Quality"><Select value={form.source_quality} onChange={v => update('source_quality', v as SourceQuality)} options={SOURCE_QUALITIES} /></Field>
              <Field label="Classification"><Select value={form.classification} onChange={v => update('classification', v as ProspectClassification)} options={CLASSIFICATIONS} /></Field>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-3">
              <Field label="Family / Group Background"><Textarea value={form.family_or_group_background} onChange={v => update('family_or_group_background', v)} rows={3} /></Field>
              <Field label="Investment Philosophy"><Textarea value={form.investment_philosophy} onChange={v => update('investment_philosophy', v)} rows={3} /></Field>
            </div>
            <div className="mt-3">
              <Field label="Known Investment Themes (comma-separated)"><Input value={form.known_investment_themes} onChange={v => update('known_investment_themes', v)} placeholder="e.g. Infrastructure, Energy Transition, Real Estate" /></Field>
            </div>
            <div className="mt-3">
              <Field label="Sector Interests"><MultiSelect values={form.sector_interests} options={SECTORS} onChange={v => update('sector_interests', v as SectorFocus[])} /></Field>
            </div>
          </div>

          {/* Section 3: Capital Orientation */}
          <div className="border-t border-[#1E2D4A] pt-4">
            <h3 className="text-xs font-semibold text-gold-400 mb-3">Capital Orientation</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {([
                ['long_horizon_capital_indicators', 'Long-Horizon Capital'],
                ['permanent_capital_indicators', 'Permanent Capital'],
                ['direct_investment_activity', 'Direct Investment'],
                ['infrastructure_exposure', 'Infrastructure'],
                ['energy_exposure', 'Energy'],
                ['logistics_transport_exposure', 'Logistics / Transport'],
                ['real_estate_exposure', 'Real Estate'],
                ['technology_digital_infrastructure_exposure', 'Tech / Digital Infra'],
                ['emerging_markets_exposure', 'Emerging Markets'],
                ['governance_stewardship_language', 'Governance / Stewardship'],
              ] as [keyof ProspectFormData, string][]).map(([key, label]) => (
                <Field key={key} label={label}>
                  <Select value={form[key] as string} onChange={v => update(key, v as ExposureLevel)} options={EXPOSURE_LEVELS} />
                </Field>
              ))}
            </div>
          </div>

          {/* Section 4: TBP Relevance */}
          <div className="border-t border-[#1E2D4A] pt-4">
            <h3 className="text-xs font-semibold text-gold-400 mb-3">TBP Relevance</h3>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Best TBP Entry Point"><Select value={form.best_tbp_entry_point} onChange={v => update('best_tbp_entry_point', v as TBPCorridor)} options={CORRIDORS} /></Field>
              <Field label="Recommended Contact Route"><Input value={form.recommended_contact_route} onChange={v => update('recommended_contact_route', v)} /></Field>
            </div>
            <div className="mt-3">
              <Field label="TBP Relevance Summary"><Textarea value={form.tbp_relevance_summary} onChange={v => update('tbp_relevance_summary', v)} rows={2} /></Field>
            </div>
            <div className="mt-3">
              <Field label="Suggested Conversation Angle"><Textarea value={form.suggested_conversation_angle} onChange={v => update('suggested_conversation_angle', v)} rows={2} /></Field>
            </div>
          </div>

          {/* Section 5: Pipeline */}
          <div className="border-t border-[#1E2D4A] pt-4">
            <h3 className="text-xs font-semibold text-gold-400 mb-3">Pipeline</h3>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Pipeline Stage"><Select value={form.pipeline_stage} onChange={v => update('pipeline_stage', v as PipelineStage)} options={STAGES} /></Field>
              <Field label="Briefing Pack Status"><Select value={form.briefing_pack_status} onChange={v => update('briefing_pack_status', v as BriefingPackStatus)} options={BRIEFING_STATUSES} /></Field>
              <Field label="Assigned Owner"><Input value={form.assigned_owner} onChange={v => update('assigned_owner', v)} /></Field>
              <Field label="Next Action Date"><Input value={form.next_action_date} onChange={v => update('next_action_date', v)} placeholder="YYYY-MM-DD" /></Field>
            </div>
            <div className="mt-3">
              <Field label="Next Action"><Input value={form.next_action} onChange={v => update('next_action', v)} /></Field>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <Field label="Suitability Score (0–100)"><NumberInput value={form.suitability_score} onChange={v => update('suitability_score', v)} /></Field>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="shrink-0 flex items-center justify-end gap-3 px-6 py-4 border-t border-[#1E2D4A]">
          <button onClick={onClose} className="px-4 py-2 border border-[#1E2D4A] rounded-lg text-xs text-[#8492AB] hover:text-[#F8F9FB] transition-colors">Cancel</button>
          <button onClick={handleSave} disabled={saving || !form.prospect_name.trim()}
            className="flex items-center gap-2 px-5 py-2 bg-gold-500/15 border border-gold-500/30 rounded-lg text-xs font-medium text-gold-400 hover:bg-gold-500/20 transition-colors disabled:opacity-50">
            {saving ? 'Saving...' : prospect ? 'Update Prospect' : 'Create Prospect'}
          </button>
        </div>
      </div>
    </div>
  );
}
