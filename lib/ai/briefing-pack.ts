// ============================================================
// TBP Capital Advisory — Briefing Pack Generator & Discovery
// ============================================================

import type { Prospect, BriefingPack, DraftEmail, MeetingAgendaItem, PostMeetingAction } from '@/types';
import { REQUIRED_DISCLAIMER } from './governance';

// ——————————————————————————————————————————
// BRIEFING PACK GENERATOR
// ——————————————————————————————————————————
export function generateBriefingPack(prospect: Prospect): BriefingPack {
  const introEmail = generateIntroEmail(prospect);
  const followUpEmail = generateFollowUpEmail(prospect);
  const agenda = generateMeetingAgenda(prospect);
  const postMeeting = generatePostMeetingActions(prospect);

  return {
    prospect_id: prospect.id,
    prospect_name: prospect.prospect_name,
    generated_at: new Date().toISOString(),

    background_note:
      `${prospect.prospect_name} is a ${prospect.prospect_type} headquartered in ${prospect.city}, ${prospect.country}. ` +
      `${prospect.family_or_group_background} ` +
      `Their publicly stated investment philosophy is: "${prospect.investment_philosophy}"`,

    why_prospect_fits_tbp: prospect.tbp_relevance_summary ||
      `${prospect.prospect_name} demonstrates ${prospect.long_horizon_capital_indicators === 'High' ? 'strong' : 'moderate'} long-horizon capital orientation and ` +
      `${prospect.sector_interests.length > 0 ? `exposure to ${prospect.sector_interests.slice(0, 3).join(', ')}` : 'sector interests'} that align with TBP's corridor formation thesis. ` +
      `Their classification as a ${prospect.prospect_type} makes them a suitable candidate for the Founding Strategic Family Office Circle, ` +
      `subject to governance review, eligibility assessment and due diligence.`,

    relevant_tbp_themes: [
      'TBP Protocol Establishment Round',
      'Founding Strategic Family Office Circle',
      'Permanent-capital alignment and long-duration stewardship',
      'Neutral global trade infrastructure thesis',
      prospect.best_tbp_entry_point,
      `${prospect.region} corridor development`,
    ].filter(Boolean),

    suggested_conversation_angle: prospect.suggested_conversation_angle ||
      `Open with TBP's neutral global trade infrastructure thesis and the Founding Strategic Family Office Circle concept. ` +
      `Position ${prospect.prospect_name}'s capital orientation as naturally aligned with long-duration institutional formation. ` +
      `Reference the ${prospect.best_tbp_entry_point} as the most relevant entry point.`,

    potential_tbp_entry_point: prospect.best_tbp_entry_point,

    likely_questions_or_concerns: prospect.likely_diligence_questions.length > 0
      ? prospect.likely_diligence_questions
      : [
          'What is the legal and governance structure of TBP?',
          'What is the expected capital deployment timeline?',
          'How are corridor assets and opportunities structured?',
          'What governance rights do Founding Stewards receive?',
          'Is there a minimum commitment or participation structure?',
          'How is TBP positioned relative to regulatory requirements?',
        ],

    recommended_contact_route: prospect.recommended_contact_route ||
      'Research and identify appropriate introduction pathway through industry network, conference, or mutual adviser connection.',

    draft_introductory_email: introEmail,
    draft_follow_up_email: followUpEmail,
    suggested_meeting_agenda: agenda,
    post_meeting_action_template: postMeeting,

    governance_warning:
      `INTERNAL USE ONLY — GOVERNANCE NOTICE: This briefing pack is prepared for internal TBP Capital Advisory & Coordination Office review only. ` +
      `It must not be shared externally without express written approval from TBP Leadership. ` +
      `All outreach based on this briefing pack must be reviewed and approved before dispatch. ` +
      `${REQUIRED_DISCLAIMER}`,
  };
}

// ——————————————————————————————————————————
// DRAFT EMAIL GENERATORS
// ——————————————————————————————————————————
function generateIntroEmail(prospect: Prospect): DraftEmail {
  return {
    subject: `TBP Capital Advisory & Coordination Office — Introductory Governance Dialogue`,
    body: `Dear [Name],

I am writing on behalf of the TBP Capital Advisory & Coordination Office, the capital coordination layer of The Borderless Project — an institutional initiative developing neutral global trade infrastructure, governance architecture and long-duration capital coordination systems.

We are currently in the early stages of forming the TBP Founding Strategic Family Office Circle — a limited group of aligned family offices, family-controlled investment groups and permanent-capital private investment groups invited to engage in a governance dialogue around the Protocol Establishment Round.

This is not a fundraising approach. It is an invitation to a governance dialogue for selected family offices and private capital groups that demonstrate alignment with TBP's long-horizon institutional formation thesis.

Given [${prospect.prospect_name}]'s positioning in ${prospect.region} and your publicly known interest in ${prospect.sector_interests.slice(0, 2).join(' and ')}, we believe there may be a meaningful basis for a governance conversation.

We would welcome the opportunity to share a short internal briefing note and explore whether there is any preliminary alignment worth discussing.

This communication is for internal discussion purposes only and does not constitute a financial promotion, investment solicitation or regulated advice.

[REQUIRES HUMAN REVIEW AND APPROVAL BEFORE SENDING]`,

    governance_note:
      'GOVERNANCE CHECK REQUIRED: This draft must be reviewed by TBP Leadership and Capital Advisory Lead before external dispatch. Ensure all language is compliant with TBP approved language principles.',
  };
}

function generateFollowUpEmail(prospect: Prospect): DraftEmail {
  return {
    subject: `TBP Capital Advisory — Follow-Up: Founding Strategic Family Office Circle Governance Dialogue`,
    body: `Dear [Name],

Thank you for taking the time to review our introductory note regarding the TBP Founding Strategic Family Office Circle.

As a follow-up, we would like to share a short internal briefing note covering:

- The TBP Protocol Establishment Round and its governance architecture
- The ${prospect.best_tbp_entry_point} — and why we believe there may be strategic adjacency for ${prospect.prospect_name}
- The nature of Founding Stewardship Commitment within the TBP Capital Coordination Architecture

We wish to be clear that this remains a governance dialogue only at this stage. Participation in any future TBP-approved project opportunity would be subject to separate documentation, eligibility review, due diligence, governance approval, and applicable legal and regulatory requirements.

We would welcome a brief introductory call at your convenience.

[REQUIRES HUMAN REVIEW AND APPROVAL BEFORE SENDING]`,

    governance_note:
      'GOVERNANCE CHECK REQUIRED: This follow-up draft must be approved by TBP Leadership before dispatch. Verify all language against TBP approved principles.',
  };
}

// ——————————————————————————————————————————
// MEETING AGENDA
// ——————————————————————————————————————————
function generateMeetingAgenda(prospect: Prospect): MeetingAgendaItem[] {
  return [
    { time: '0:00 – 0:05', item: 'Welcome and introductions', owner: 'TBP Capital Advisory Lead' },
    { time: '0:05 – 0:15', item: 'TBP overview: The Borderless Project and Neo-Polar Neutrality Global System', owner: 'TBP Capital Advisory Lead' },
    { time: '0:15 – 0:25', item: `${prospect.best_tbp_entry_point} — corridor concept and strategic rationale`, owner: 'TBP Global Strategist' },
    { time: '0:25 – 0:35', item: 'Founding Strategic Family Office Circle — governance framework and Protocol Establishment Round', owner: 'TBP Capital Advisory Lead' },
    { time: '0:35 – 0:50', item: `Dialogue: ${prospect.prospect_name} — interests, questions and alignment discussion`, owner: 'Joint' },
    { time: '0:50 – 0:55', item: 'Governance and compliance note — what this dialogue does and does not represent', owner: 'TBP Capital Advisory Lead' },
    { time: '0:55 – 1:00', item: 'Next steps and follow-up actions', owner: 'Joint' },
  ];
}

// ——————————————————————————————————————————
// POST-MEETING ACTIONS
// ——————————————————————————————————————————
function generatePostMeetingActions(prospect: Prospect): PostMeetingAction[] {
  return [
    { action: `Send meeting notes and agreed next steps to ${prospect.prospect_name} contact`, owner: 'TBP Global Strategist', deadline: 'Within 24 hours' },
    { action: 'Update pipeline stage in TBP Capital Dashboard', owner: 'TBP Capital Advisory Lead', deadline: 'Same day' },
    { action: 'Prepare and dispatch approved briefing documentation if requested', owner: 'TBP Capital Advisory Lead', deadline: 'Within 5 business days — requires TBP Leadership approval' },
    { action: 'Log governance compliance note in data room', owner: 'TBP Global Strategist', deadline: 'Within 48 hours' },
    { action: 'Schedule follow-up call or meeting if appropriate', owner: 'TBP Capital Advisory Lead', deadline: 'Per agreed timeline' },
    { action: `Update ${prospect.prospect_name} prospect record — scoring, diligence flags and next action`, owner: 'TBP Global Strategist', deadline: 'Within 48 hours' },
  ];
}

// ——————————————————————————————————————————
// DISCOVERY FUNCTION
// Tries real search API (Tavily / Brave / SerpAPI) first, falls back to DB filter
// ——————————————————————————————————————————
import type { DiscoverySearchParams } from '@/types';
import { fetchAllProspects } from '@/lib/queries';

function buildSearchQuery(params: DiscoverySearchParams): string {
  const parts: string[] = ['family office investment group'];
  if (params.region && params.region !== 'All') parts.push(params.region);
  if (params.country) parts.push(params.country);
  if (params.city) parts.push(params.city);
  if (params.prospect_category && params.prospect_category !== 'All') parts.push(params.prospect_category);
  if (params.sector_focus && params.sector_focus !== 'All') parts.push(params.sector_focus);
  return parts.join(' ');
}

function parseSearchResultsToProspects(results: any[]): Prospect[] {
  return results.slice(0, 10).map((r, i) => ({
    id: `api-${Date.now()}-${i}`,
    prospect_name: r.title ?? r.name ?? r.link ?? `Result ${i + 1}`,
    prospect_type: 'Single-Family Office' as any,
    country: '',
    city: '',
    region: 'North America' as any,
    website: r.link ?? '',
    public_source_url: r.link ?? '',
    source_quality: 'Public Reference' as any,
    key_public_contacts: undefined,
    family_or_group_background: r.snippet ?? r.description ?? '',
    investment_philosophy: '',
    known_investment_themes: [],
    sector_interests: [],
    long_horizon_capital_indicators: 'Unknown' as any,
    permanent_capital_indicators: 'Unknown' as any,
    direct_investment_activity: 'Unknown' as any,
    infrastructure_exposure: 'Unknown' as any,
    energy_exposure: 'Unknown' as any,
    logistics_transport_exposure: 'Unknown' as any,
    real_estate_exposure: 'Unknown' as any,
    technology_digital_infrastructure_exposure: 'Unknown' as any,
    emerging_markets_exposure: 'Unknown' as any,
    governance_stewardship_language: 'Unknown' as any,
    tbp_relevance_summary: '',
    best_tbp_entry_point: 'TBP New York/Newark North America Neutral Trade Corridor' as any,
    suggested_conversation_angle: '',
    recommended_contact_route: '',
    likely_diligence_questions: [],
    diligence_flags: [],
    suitability_score: 50,
    classification: 'Monitor / Secondary Prospect' as any,
    scoring_breakdown: undefined,
    pipeline_stage: 'Identified' as any,
    assigned_owner: '',
    next_action: 'Review discovery result',
    next_action_date: '',
    briefing_pack_status: 'Not Started' as any,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }));
}

export async function runProspectDiscovery(params: DiscoverySearchParams): Promise<Prospect[]> {
  // Try real search API
  const searchQuery = buildSearchQuery(params);
  try {
    const response = await fetch('/api/discovery', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: searchQuery, search_depth: params.search_depth ?? 'standard' }),
    });
    if (response.ok) {
      const data = await response.json();
      if (data.results && data.results.length > 0) {
        return parseSearchResultsToProspects(data.results);
      }
    }
  } catch { /* fall through to DB filter */ }

  // Fallback: filter from database
  let results = await fetchAllProspects();

  if (params.region && params.region !== 'All') {
    results = results.filter(p => p.region === params.region);
  }
  if (params.country) {
    results = results.filter(p =>
      p.country.toLowerCase().includes(params.country!.toLowerCase())
    );
  }
  if (params.city) {
    results = results.filter(p =>
      p.city.toLowerCase().includes(params.city!.toLowerCase())
    );
  }
  if (params.prospect_category && params.prospect_category !== 'All') {
    results = results.filter(p => p.prospect_type === params.prospect_category);
  }
  if (params.sector_focus && params.sector_focus !== 'All') {
    results = results.filter(p => p.sector_interests.includes(params.sector_focus as any));
  }
  if (params.min_suitability_score) {
    results = results.filter(p => p.suitability_score >= params.min_suitability_score!);
  }

  return results;
}
