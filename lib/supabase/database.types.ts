export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export interface Database {
  public: {
    Tables: {
      prospects: {
        Row: ProspectRow;
        Insert: ProspectInsert;
        Update: ProspectUpdate;
      };
      briefing_packs: {
        Row: BriefingPackRow;
        Insert: BriefingPackInsert;
        Update: BriefingPackUpdate;
      };
      data_room_documents: {
        Row: DataRoomDocumentRow;
        Insert: DataRoomDocumentInsert;
        Update: DataRoomDocumentUpdate;
      };
      tasks: {
        Row: TaskRow;
        Insert: TaskInsert;
        Update: TaskUpdate;
      };
      governance_checks: {
        Row: GovernanceCheckRow;
        Insert: GovernanceCheckInsert;
        Update: GovernanceCheckUpdate;
      };
      user_profiles: {
        Row: UserProfileRow;
        Insert: UserProfileInsert;
        Update: UserProfileUpdate;
      };
    };
    Enums: {
      prospect_type_enum: ProspectTypeEnum;
      region_enum: RegionEnum;
      exposure_level_enum: ExposureLevelEnum;
      source_quality_enum: SourceQualityEnum;
      classification_enum: ClassificationEnum;
      pipeline_stage_enum: PipelineStageEnum;
      briefing_pack_status_enum: BriefingPackStatusEnum;
      user_role_enum: UserRoleEnum;
      document_status_enum: DocumentStatusEnum;
      task_status_enum: TaskStatusEnum;
      task_priority_enum: TaskPriorityEnum;
    };
  };
}

// ——— Enums ———

export type ProspectTypeEnum =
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

export type RegionEnum =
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

export type ExposureLevelEnum = 'High' | 'Medium' | 'Low' | 'None' | 'Unknown';
export type SourceQualityEnum = 'Verified Public' | 'Public Reference' | 'Inferred' | 'Unverified';

export type ClassificationEnum =
  | 'Priority Founding Steward Prospect'
  | 'Strong Potential Prospect'
  | 'Monitor / Secondary Prospect'
  | 'Not Currently Suitable';

export type PipelineStageEnum =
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

export type BriefingPackStatusEnum = 'Not Started' | 'In Progress' | 'Draft' | 'Reviewed' | 'Approved';
export type UserRoleEnum = 'TBP Leadership' | 'Capital Advisory Lead' | 'Global Strategist' | 'AI / Data Intern' | 'Reviewer' | 'Read-only Adviser';
export type DocumentStatusEnum = 'Draft' | 'In Review' | 'Approved Internal' | 'Approved External' | 'Archived';
export type TaskStatusEnum = 'To Do' | 'In Progress' | 'Under Review' | 'Done';
export type TaskPriorityEnum = 'High' | 'Medium' | 'Low';

// ——— Prospects ———

export interface ProspectRow {
  id: string;
  prospect_name: string;
  prospect_type: ProspectTypeEnum;
  country: string;
  city: string;
  region: RegionEnum;
  website: string | null;
  public_source_url: string | null;
  source_quality: SourceQualityEnum;
  key_public_contacts: string | null;
  family_or_group_background: string;
  investment_philosophy: string;
  known_investment_themes: string[];
  sector_interests: string[];
  long_horizon_capital_indicators: ExposureLevelEnum;
  permanent_capital_indicators: ExposureLevelEnum;
  direct_investment_activity: ExposureLevelEnum;
  infrastructure_exposure: ExposureLevelEnum;
  energy_exposure: ExposureLevelEnum;
  logistics_transport_exposure: ExposureLevelEnum;
  real_estate_exposure: ExposureLevelEnum;
  technology_digital_infrastructure_exposure: ExposureLevelEnum;
  emerging_markets_exposure: ExposureLevelEnum;
  governance_stewardship_language: ExposureLevelEnum;
  tbp_relevance_summary: string;
  best_tbp_entry_point: string;
  suggested_conversation_angle: string;
  recommended_contact_route: string;
  likely_diligence_questions: string[];
  diligence_flags: string[];
  suitability_score: number;
  classification: ClassificationEnum;
  scoring_breakdown: Json;
  pipeline_stage: PipelineStageEnum;
  assigned_owner: string;
  next_action: string;
  next_action_date: string | null;
  briefing_pack_status: BriefingPackStatusEnum;
  created_at: string;
  updated_at: string;
}

export interface ProspectInsert {
  id?: string;
  prospect_name: string;
  prospect_type: ProspectTypeEnum;
  country: string;
  city: string;
  region: RegionEnum;
  website?: string | null;
  public_source_url?: string | null;
  source_quality?: SourceQualityEnum;
  key_public_contacts?: string | null;
  family_or_group_background?: string;
  investment_philosophy?: string;
  known_investment_themes?: string[];
  sector_interests?: string[];
  long_horizon_capital_indicators?: ExposureLevelEnum;
  permanent_capital_indicators?: ExposureLevelEnum;
  direct_investment_activity?: ExposureLevelEnum;
  infrastructure_exposure?: ExposureLevelEnum;
  energy_exposure?: ExposureLevelEnum;
  logistics_transport_exposure?: ExposureLevelEnum;
  real_estate_exposure?: ExposureLevelEnum;
  technology_digital_infrastructure_exposure?: ExposureLevelEnum;
  emerging_markets_exposure?: ExposureLevelEnum;
  governance_stewardship_language?: ExposureLevelEnum;
  tbp_relevance_summary?: string;
  best_tbp_entry_point?: string;
  suggested_conversation_angle?: string;
  recommended_contact_route?: string;
  likely_diligence_questions?: string[];
  diligence_flags?: string[];
  suitability_score?: number;
  classification?: ClassificationEnum;
  scoring_breakdown?: Json;
  pipeline_stage?: PipelineStageEnum;
  assigned_owner?: string;
  next_action?: string;
  next_action_date?: string | null;
  briefing_pack_status?: BriefingPackStatusEnum;
  created_at?: string;
  updated_at?: string;
}

export interface ProspectUpdate {
  prospect_name?: string;
  prospect_type?: ProspectTypeEnum;
  country?: string;
  city?: string;
  region?: RegionEnum;
  website?: string | null;
  public_source_url?: string | null;
  source_quality?: SourceQualityEnum;
  key_public_contacts?: string | null;
  family_or_group_background?: string;
  investment_philosophy?: string;
  known_investment_themes?: string[];
  sector_interests?: string[];
  long_horizon_capital_indicators?: ExposureLevelEnum;
  permanent_capital_indicators?: ExposureLevelEnum;
  direct_investment_activity?: ExposureLevelEnum;
  infrastructure_exposure?: ExposureLevelEnum;
  energy_exposure?: ExposureLevelEnum;
  logistics_transport_exposure?: ExposureLevelEnum;
  real_estate_exposure?: ExposureLevelEnum;
  technology_digital_infrastructure_exposure?: ExposureLevelEnum;
  emerging_markets_exposure?: ExposureLevelEnum;
  governance_stewardship_language?: ExposureLevelEnum;
  tbp_relevance_summary?: string;
  best_tbp_entry_point?: string;
  suggested_conversation_angle?: string;
  recommended_contact_route?: string;
  likely_diligence_questions?: string[];
  diligence_flags?: string[];
  suitability_score?: number;
  classification?: ClassificationEnum;
  scoring_breakdown?: Json;
  pipeline_stage?: PipelineStageEnum;
  assigned_owner?: string;
  next_action?: string;
  next_action_date?: string | null;
  briefing_pack_status?: BriefingPackStatusEnum;
  created_at?: string;
  updated_at?: string;
}

// ——— Briefing Packs ———

export interface BriefingPackRow {
  id: string;
  prospect_id: string | null;
  prospect_name: string;
  generated_at: string;
  generated_by: string;
  background_note: string;
  why_prospect_fits_tbp: string;
  relevant_tbp_themes: string[];
  suggested_conversation_angle: string;
  potential_tbp_entry_point: string;
  likely_questions_or_concerns: string[];
  recommended_contact_route: string;
  draft_introductory_email: Json;
  draft_follow_up_email: Json;
  suggested_meeting_agenda: Json;
  post_meeting_action_template: Json;
  governance_warning: string;
  approved_for_use: boolean;
  approved_by: string | null;
  approval_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface BriefingPackInsert {
  id?: string;
  prospect_id?: string | null;
  prospect_name: string;
  generated_at?: string;
  generated_by?: string;
  background_note?: string;
  why_prospect_fits_tbp?: string;
  relevant_tbp_themes?: string[];
  suggested_conversation_angle?: string;
  potential_tbp_entry_point?: string;
  likely_questions_or_concerns?: string[];
  recommended_contact_route?: string;
  draft_introductory_email?: Json;
  draft_follow_up_email?: Json;
  suggested_meeting_agenda?: Json;
  post_meeting_action_template?: Json;
  governance_warning?: string;
  approved_for_use?: boolean;
  approved_by?: string | null;
  approval_date?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface BriefingPackUpdate {
  prospect_id?: string | null;
  prospect_name?: string;
  generated_at?: string;
  generated_by?: string;
  background_note?: string;
  why_prospect_fits_tbp?: string;
  relevant_tbp_themes?: string[];
  suggested_conversation_angle?: string;
  potential_tbp_entry_point?: string;
  likely_questions_or_concerns?: string[];
  recommended_contact_route?: string;
  draft_introductory_email?: Json;
  draft_follow_up_email?: Json;
  suggested_meeting_agenda?: Json;
  post_meeting_action_template?: Json;
  governance_warning?: string;
  approved_for_use?: boolean;
  approved_by?: string | null;
  approval_date?: string | null;
  created_at?: string;
  updated_at?: string;
}

// ——— Data Room Documents ———

export interface DataRoomDocumentRow {
  id: string;
  title: string;
  category: string;
  status: DocumentStatusEnum;
  owner: string;
  version: string;
  last_updated: string;
  approved_for_internal: boolean;
  approved_for_external: boolean;
  linked_prospects: string[];
  notes: string;
  file_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface DataRoomDocumentInsert {
  id?: string;
  title: string;
  category?: string;
  status?: DocumentStatusEnum;
  owner?: string;
  version?: string;
  last_updated?: string;
  approved_for_internal?: boolean;
  approved_for_external?: boolean;
  linked_prospects?: string[];
  notes?: string;
  file_url?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface DataRoomDocumentUpdate {
  title?: string;
  category?: string;
  status?: DocumentStatusEnum;
  owner?: string;
  version?: string;
  last_updated?: string;
  approved_for_internal?: boolean;
  approved_for_external?: boolean;
  linked_prospects?: string[];
  notes?: string;
  file_url?: string | null;
  created_at?: string;
  updated_at?: string;
}

// ——— Tasks ———

export interface TaskRow {
  id: string;
  title: string;
  description: string;
  assigned_to: string;
  status: TaskStatusEnum;
  priority: TaskPriorityEnum;
  due_date: string | null;
  linked_prospect: string | null;
  linked_corridor: string | null;
  created_at: string;
  updated_at: string;
}

export interface TaskInsert {
  id?: string;
  title: string;
  description?: string;
  assigned_to: string;
  status?: TaskStatusEnum;
  priority?: TaskPriorityEnum;
  due_date?: string | null;
  linked_prospect?: string | null;
  linked_corridor?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface TaskUpdate {
  title?: string;
  description?: string;
  assigned_to?: string;
  status?: TaskStatusEnum;
  priority?: TaskPriorityEnum;
  due_date?: string | null;
  linked_prospect?: string | null;
  linked_corridor?: string | null;
  created_at?: string;
  updated_at?: string;
}

// ——— Governance Checks ———

export interface GovernanceCheckRow {
  id: string;
  checked_by: string;
  input_text: string;
  risk_score: number | null;
  flagged_phrases: Json;
  approval_status: string;
  recommended_disclaimer: string;
  summary: string;
  linked_prospect: string | null;
  created_at: string;
}

export interface GovernanceCheckInsert {
  id?: string;
  checked_by: string;
  input_text: string;
  risk_score?: number | null;
  flagged_phrases?: Json;
  approval_status?: string;
  recommended_disclaimer?: string;
  summary?: string;
  linked_prospect?: string | null;
  created_at?: string;
}

export interface GovernanceCheckUpdate {
  checked_by?: string;
  input_text?: string;
  risk_score?: number | null;
  flagged_phrases?: Json;
  approval_status?: string;
  recommended_disclaimer?: string;
  summary?: string;
  linked_prospect?: string | null;
  created_at?: string;
}

// ——— User Profiles ———

export interface UserProfileRow {
  id: string;
  full_name: string;
  role: UserRoleEnum;
  region: string | null;
  email: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface UserProfileInsert {
  id: string;
  full_name: string;
  role?: UserRoleEnum;
  region?: string | null;
  email?: string | null;
  avatar_url?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface UserProfileUpdate {
  full_name?: string;
  role?: UserRoleEnum;
  region?: string | null;
  email?: string | null;
  avatar_url?: string | null;
  created_at?: string;
  updated_at?: string;
}
