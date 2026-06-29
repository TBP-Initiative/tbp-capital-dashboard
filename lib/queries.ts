import { createClient } from '@/lib/supabase/client';
import type { Prospect, ScoringBreakdown } from '@/types';

function mapRowToProspect(row: any): Prospect {
  let scoring: ScoringBreakdown | undefined;
  if (row.scoring_breakdown && typeof row.scoring_breakdown === 'object') {
    const sb = row.scoring_breakdown as Record<string, number>;
    scoring = {
      family_office_fit: sb.family_office_fit ?? 0,
      permanent_capital_orientation: sb.permanent_capital_orientation ?? 0,
      sector_alignment: sb.sector_alignment ?? 0,
      governance_institutional_mindset: sb.governance_institutional_mindset ?? 0,
      strategic_adjacency_to_tbp: sb.strategic_adjacency_to_tbp ?? 0,
      engagement_readiness: sb.engagement_readiness ?? 0,
    };
  }
  return {
    id: row.id,
    prospect_name: row.prospect_name,
    prospect_type: row.prospect_type as Prospect['prospect_type'],
    country: row.country,
    city: row.city,
    region: row.region as Prospect['region'],
    website: row.website ?? undefined,
    public_source_url: row.public_source_url ?? undefined,
    source_quality: row.source_quality as Prospect['source_quality'],
    key_public_contacts: row.key_public_contacts ?? undefined,
    family_or_group_background: row.family_or_group_background,
    investment_philosophy: row.investment_philosophy,
    known_investment_themes: row.known_investment_themes ?? [],
    sector_interests: row.sector_interests ?? [],
    long_horizon_capital_indicators: row.long_horizon_capital_indicators as Prospect['long_horizon_capital_indicators'],
    permanent_capital_indicators: row.permanent_capital_indicators as Prospect['permanent_capital_indicators'],
    direct_investment_activity: row.direct_investment_activity as Prospect['direct_investment_activity'],
    infrastructure_exposure: row.infrastructure_exposure as Prospect['infrastructure_exposure'],
    energy_exposure: row.energy_exposure as Prospect['energy_exposure'],
    logistics_transport_exposure: row.logistics_transport_exposure as Prospect['logistics_transport_exposure'],
    real_estate_exposure: row.real_estate_exposure as Prospect['real_estate_exposure'],
    technology_digital_infrastructure_exposure: row.technology_digital_infrastructure_exposure as Prospect['technology_digital_infrastructure_exposure'],
    emerging_markets_exposure: row.emerging_markets_exposure as Prospect['emerging_markets_exposure'],
    governance_stewardship_language: row.governance_stewardship_language as Prospect['governance_stewardship_language'],
    tbp_relevance_summary: row.tbp_relevance_summary,
    best_tbp_entry_point: row.best_tbp_entry_point as Prospect['best_tbp_entry_point'],
    suggested_conversation_angle: row.suggested_conversation_angle,
    recommended_contact_route: row.recommended_contact_route,
    likely_diligence_questions: row.likely_diligence_questions ?? [],
    diligence_flags: row.diligence_flags ?? [],
    suitability_score: row.suitability_score,
    classification: row.classification as Prospect['classification'],
    scoring_breakdown: scoring,
    pipeline_stage: row.pipeline_stage as Prospect['pipeline_stage'],
    assigned_owner: row.assigned_owner,
    next_action: row.next_action,
    next_action_date: row.next_action_date ?? '',
    briefing_pack_status: row.briefing_pack_status as Prospect['briefing_pack_status'],
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

export async function fetchAllProspects(): Promise<Prospect[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('prospects')
    .select('*')
    .order('suitability_score', { ascending: false });
  if (error) {
    console.error('Error fetching prospects:', error);
    return [];
  }
  return (data ?? []).map(mapRowToProspect);
}

export async function fetchProspectById(id: string): Promise<Prospect | null> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('prospects')
    .select('*')
    .eq('id', id)
    .single();
  if (error || !data) return null;
  return mapRowToProspect(data);
}

export async function insertProspect(data: Partial<Prospect>): Promise<Prospect | null> {
  const supabase = createClient();
  const row: any = {
    prospect_name: data.prospect_name,
    prospect_type: data.prospect_type,
    country: data.country,
    city: data.city,
    region: data.region,
    website: data.website ?? null,
    public_source_url: data.public_source_url ?? null,
    source_quality: data.source_quality ?? 'Unverified',
    key_public_contacts: data.key_public_contacts ?? null,
    family_or_group_background: data.family_or_group_background ?? '',
    investment_philosophy: data.investment_philosophy ?? '',
    known_investment_themes: data.known_investment_themes ?? [],
    sector_interests: data.sector_interests ?? [],
    long_horizon_capital_indicators: data.long_horizon_capital_indicators ?? 'Unknown',
    permanent_capital_indicators: data.permanent_capital_indicators ?? 'Unknown',
    direct_investment_activity: data.direct_investment_activity ?? 'Unknown',
    infrastructure_exposure: data.infrastructure_exposure ?? 'Unknown',
    energy_exposure: data.energy_exposure ?? 'Unknown',
    logistics_transport_exposure: data.logistics_transport_exposure ?? 'Unknown',
    real_estate_exposure: data.real_estate_exposure ?? 'Unknown',
    technology_digital_infrastructure_exposure: data.technology_digital_infrastructure_exposure ?? 'Unknown',
    emerging_markets_exposure: data.emerging_markets_exposure ?? 'Unknown',
    governance_stewardship_language: data.governance_stewardship_language ?? 'Unknown',
    tbp_relevance_summary: data.tbp_relevance_summary ?? '',
    best_tbp_entry_point: data.best_tbp_entry_point ?? '',
    suggested_conversation_angle: data.suggested_conversation_angle ?? '',
    recommended_contact_route: data.recommended_contact_route ?? '',
    likely_diligence_questions: data.likely_diligence_questions ?? [],
    diligence_flags: data.diligence_flags ?? [],
    suitability_score: data.suitability_score ?? 0,
    classification: data.classification ?? 'Monitor / Secondary Prospect',
    scoring_breakdown: data.scoring_breakdown ?? null,
    pipeline_stage: data.pipeline_stage ?? 'Identified',
    assigned_owner: data.assigned_owner ?? '',
    next_action: data.next_action ?? '',
    next_action_date: data.next_action_date ?? null,
    briefing_pack_status: data.briefing_pack_status ?? 'Not Started',
  };
  const { data: result, error } = await (supabase.from('prospects') as any)
    .insert(row)
    .select()
    .single();
  if (error) { console.error('Error inserting prospect:', error); return null; }
  return mapRowToProspect(result);
}

export async function updateProspect(id: string, data: Partial<Prospect>): Promise<Prospect | null> {
  const supabase = createClient();
  const fields: (keyof Prospect)[] = [
    'prospect_name', 'prospect_type', 'country', 'city', 'region',
    'website', 'public_source_url', 'source_quality', 'key_public_contacts',
    'family_or_group_background', 'investment_philosophy',
    'known_investment_themes', 'sector_interests',
    'long_horizon_capital_indicators', 'permanent_capital_indicators',
    'direct_investment_activity', 'infrastructure_exposure', 'energy_exposure',
    'logistics_transport_exposure', 'real_estate_exposure',
    'technology_digital_infrastructure_exposure', 'emerging_markets_exposure',
    'governance_stewardship_language',
    'tbp_relevance_summary', 'best_tbp_entry_point',
    'suggested_conversation_angle', 'recommended_contact_route',
    'likely_diligence_questions', 'diligence_flags',
    'suitability_score', 'classification', 'scoring_breakdown',
    'pipeline_stage', 'assigned_owner', 'next_action', 'next_action_date',
    'briefing_pack_status',
  ];
  const nullableFields = new Set(['website', 'public_source_url', 'key_public_contacts', 'next_action_date']);
  const row: any = {};
  for (const f of fields) {
    if (f in data) {
      const val = (data as any)[f];
      row[f] = nullableFields.has(f) ? (val ?? null) : val;
    }
  }
  if (Object.keys(row).length === 0) return null;
  const { data: result, error } = await (supabase.from('prospects') as any)
    .update(row)
    .eq('id', id)
    .select()
    .single();
  if (error) { console.error('Error updating prospect:', error); return null; }
  return mapRowToProspect(result);
}

export async function deleteProspect(id: string): Promise<boolean> {
  const supabase = createClient();
  const { error } = await (supabase.from('prospects') as any).delete().eq('id', id);
  if (error) { console.error('Error deleting prospect:', error); return false; }
  return true;
}

export { mapRowToProspect };
