// ============================================================
// TBP Capital Advisory Dashboard — Core TypeScript Types
// ============================================================

export type ProspectType =
  | 'Single-Family Office'
  | 'Multi-Family Office'
  | 'Family-Controlled Investment Company'
  | 'Family Holding Company'
  | 'Founder-Led Conglomerate'
  | 'Private Investment Group'
  | 'HNWI Investment Entity'
  | 'Permanent-Capital Private Group'
  | 'Strategic Private Capital Group'
  | 'Private Bank Family Office Desk'
  | 'Adviser / Introducer Channel'
  | 'Family Business Network'
  | 'Family Office Event / Forum';

export type Region =
  | 'North America'
  | 'United Kingdom & Europe'
  | 'Middle East & Gulf'
  | 'Southeast Asia'
  | 'South Asia'
  | 'Central Asia'
  | 'East Asia'
  | 'Africa'
  | 'Latin America'
  | 'Oceania';

export type SectorFocus =
  | 'Trade'
  | 'Logistics'
  | 'Ports'
  | 'Maritime'
  | 'Energy'
  | 'Infrastructure'
  | 'Real Estate'
  | 'Data Infrastructure'
  | 'Technology'
  | 'Manufacturing'
  | 'Food / Agribusiness'
  | 'Healthcare'
  | 'Financial Services'
  | 'Emerging Markets'
  | 'Industrial Platforms';

export type ExposureLevel = 'High' | 'Medium' | 'Low' | 'None' | 'Unknown';
export type SourceQuality = 'Verified Public' | 'Public Reference' | 'Inferred' | 'Unverified';
export type ConfidenceLevel = 'High' | 'Medium' | 'Low';

export type ProspectClassification =
  | 'Priority Founding Steward Prospect'
  | 'Strong Potential Prospect'
  | 'Monitor / Secondary Prospect'
  | 'Not Currently Suitable';

export type PipelineStage =
  | 'Identified'
  | 'Profiled'
  | 'Scored'
  | 'Reviewed'
  | 'Approved for Approach'
  | 'Warm Introduction Sought'
  | 'Contacted'
  | 'Meeting Proposed'
  | 'Meeting Scheduled'
  | 'Briefing Pack Sent'
  | 'Follow-Up Required'
  | 'Diligence / Review'
  | 'Commitment Discussion'
  | 'Joined Circle'
  | 'Not Suitable / Parked';

export type BriefingPackStatus = 'Not Started' | 'In Progress' | 'Draft' | 'Reviewed' | 'Approved';

export type TBPCorridor =
  | 'TBP New York/Newark North America Neutral Trade Corridor'
  | 'TBP London Canary Wharf Neutral Trade City / Corridor'
  | 'TBP Indonesia Southeast Asia Neutral Trade Corridor'
  | 'TBP Saudi Red Sea Corridor'
  | 'TBP Global Nomadic Trader Ecosystem'
  | 'ASMOFP™ Offshore Energy / Data Infrastructure'
  | 'TBP Capital Advisory & Coordination Office'
  | 'TBP Corridor Trust Bank concept'
  | 'TBP Neutral Trade Cities'
  | 'TBP Global Offshore Energy Corridor';

export type UserRole =
  | 'TBP Leadership'
  | 'Capital Advisory Lead'
  | 'Global Strategist'
  | 'AI / Data Intern'
  | 'Reviewer'
  | 'Read-only Adviser';

export type AgentStatus = 'Mock' | 'Active' | 'Needs API';
export type GovernanceApprovalStatus = 'Safe' | 'Needs Review' | 'Blocked';

// ——————————————————————————————————————————
// Core Prospect Model
// ——————————————————————————————————————————
export interface Prospect {
  id: string;
  prospect_name: string;
  prospect_type: ProspectType;
  country: string;
  city: string;
  region: Region;
  website?: string;
  public_source_url?: string;
  source_quality: SourceQuality;

  // Profile
  key_public_contacts?: string;
  family_or_group_background: string;
  investment_philosophy: string;
  known_investment_themes: string[];
  sector_interests: SectorFocus[];

  // Capital orientation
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

  // TBP relevance
  tbp_relevance_summary: string;
  best_tbp_entry_point: TBPCorridor;
  suggested_conversation_angle: string;
  recommended_contact_route: string;
  likely_diligence_questions: string[];
  diligence_flags: string[];

  // Scoring
  suitability_score: number;
  classification: ProspectClassification;
  scoring_breakdown?: ScoringBreakdown;

  // Pipeline
  pipeline_stage: PipelineStage;
  assigned_owner: string;
  next_action: string;
  next_action_date: string;
  briefing_pack_status: BriefingPackStatus;

  created_at: string;
  updated_at: string;
}

// ——————————————————————————————————————————
// Scoring Model
// ——————————————————————————————————————————
export interface ScoringBreakdown {
  family_office_fit: number;           // max 20
  permanent_capital_orientation: number; // max 20
  sector_alignment: number;            // max 20
  governance_institutional_mindset: number; // max 15
  strategic_adjacency_to_tbp: number;  // max 15
  engagement_readiness: number;        // max 10
}

export interface ScoringResult {
  total_score: number;
  classification: ProspectClassification;
  scoring_breakdown: ScoringBreakdown;
  confidence_level: ConfidenceLevel;
  missing_information_flags: string[];
  explanation: string;
}

// ——————————————————————————————————————————
// Corridor Matching
// ——————————————————————————————————————————
export interface CorridorMatchResult {
  best_entry_point: TBPCorridor;
  secondary_entry_points: TBPCorridor[];
  reasoning: string;
  investor_relevance: string;
  suggested_conversation_angle: string;
}

// ——————————————————————————————————————————
// Governance Language
// ——————————————————————————————————————————
export interface FlaggedPhrase {
  phrase: string;
  risk_level: 'High' | 'Medium' | 'Low';
  safer_alternative: string;
  reason: string;
}

export interface GovernanceCheckResult {
  risk_score: number; // 0-100
  flagged_phrases: FlaggedPhrase[];
  recommended_disclaimer: string;
  approval_status: GovernanceApprovalStatus;
  summary: string;
}

// ——————————————————————————————————————————
// Briefing Pack
// ——————————————————————————————————————————
export interface BriefingPack {
  prospect_id: string;
  prospect_name: string;
  generated_at: string;
  background_note: string;
  why_prospect_fits_tbp: string;
  relevant_tbp_themes: string[];
  suggested_conversation_angle: string;
  potential_tbp_entry_point: TBPCorridor;
  likely_questions_or_concerns: string[];
  recommended_contact_route: string;
  draft_introductory_email: DraftEmail;
  draft_follow_up_email: DraftEmail;
  suggested_meeting_agenda: MeetingAgendaItem[];
  post_meeting_action_template: PostMeetingAction[];
  governance_warning: string;
}

export interface DraftEmail {
  subject: string;
  body: string;
  governance_note: string;
}

export interface MeetingAgendaItem {
  time: string;
  item: string;
  owner: string;
}

export interface PostMeetingAction {
  action: string;
  owner: string;
  deadline: string;
}

// ——————————————————————————————————————————
// AI Agents
// ——————————————————————————————————————————
export interface AIAgent {
  id: string;
  name: string;
  purpose: string;
  input: string;
  output: string;
  status: AgentStatus;
  last_run?: string;
  human_approval_required: boolean;
  description: string;
}

// ——————————————————————————————————————————
// Documents / Data Room
// ——————————————————————————————————————————
export type DocumentStatus = 'Draft' | 'In Review' | 'Approved Internal' | 'Approved External' | 'Archived';

export interface DataRoomDocument {
  id: string;
  title: string;
  status: DocumentStatus;
  owner: string;
  version: string;
  last_updated: string;
  approved_for_internal: boolean;
  approved_for_external: boolean;
  linked_prospects: string[];
  notes: string;
  category: string;
}

// ——————————————————————————————————————————
// Tasks
// ——————————————————————————————————————————
export type TaskStatus = 'To Do' | 'In Progress' | 'Under Review' | 'Done';
export type TaskPriority = 'High' | 'Medium' | 'Low';

export interface Task {
  id: string;
  title: string;
  description: string;
  assigned_to: string;
  status: TaskStatus;
  priority: TaskPriority;
  due_date: string;
  linked_prospect?: string;
  linked_corridor?: TBPCorridor;
  created_at: string;
}

// ——————————————————————————————————————————
// Discovery Search Params
// ——————————————————————————————————————————
export interface DiscoverySearchParams {
  region?: Region | 'All';
  country?: string;
  city?: string;
  prospect_category?: ProspectType | 'All';
  sector_focus?: SectorFocus | 'All';
  min_suitability_score?: number;
  source_type?: SourceQuality | 'All';
  search_depth?: 'Quick' | 'Standard' | 'Deep';
}

// ——————————————————————————————————————————
// KPI Summary
// ——————————————————————————————————————————
export interface DashboardKPIs {
  total_discovered: number;
  total_profiled: number;
  total_scored: number;
  priority_founding_steward: number;
  strong_potential: number;
  requiring_diligence_review: number;
  briefing_packs_generated: number;
  meetings_engagement_opportunities: number;
  founding_stewards_progress: number; // out of 20
}
