-- ============================================================
-- TBP Capital Advisory Dashboard — Supabase Schema
-- ============================================================
-- Run this in your Supabase SQL Editor (Settings → SQL Editor)
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ——————————————————————————————————————————
-- ENUM TYPES (safe re-runnable)
-- ——————————————————————————————————————————

DO $$ BEGIN
  CREATE TYPE prospect_type_enum AS ENUM (
    'Single-Family Office',
    'Multi-Family Office',
    'Family-Controlled Investment Company',
    'Family Holding Company',
    'Founder-Led Conglomerate',
    'Private Investment Group',
    'HNWI Investment Entity',
    'Permanent-Capital Private Group',
    'Strategic Private Capital Group',
    'Private Bank Family Office Desk',
    'Adviser / Introducer Channel',
    'Family Business Network',
    'Family Office Event / Forum'
  );
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE region_enum AS ENUM (
    'North America',
    'United Kingdom & Europe',
    'Middle East & Gulf',
    'Southeast Asia',
    'South Asia',
    'Central Asia',
    'East Asia',
    'Africa',
    'Latin America',
    'Oceania'
  );
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE exposure_level_enum AS ENUM (
    'High', 'Medium', 'Low', 'None', 'Unknown'
  );
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE source_quality_enum AS ENUM (
    'Verified Public', 'Public Reference', 'Inferred', 'Unverified'
  );
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE classification_enum AS ENUM (
    'Priority Founding Steward Prospect',
    'Strong Potential Prospect',
    'Monitor / Secondary Prospect',
    'Not Currently Suitable'
  );
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE pipeline_stage_enum AS ENUM (
    'Identified',
    'Profiled',
    'Scored',
    'Reviewed',
    'Approved for Approach',
    'Warm Introduction Sought',
    'Contacted',
    'Meeting Proposed',
    'Meeting Scheduled',
    'Briefing Pack Sent',
    'Follow-Up Required',
    'Diligence / Review',
    'Commitment Discussion',
    'Joined Circle',
    'Not Suitable / Parked'
  );
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE briefing_pack_status_enum AS ENUM (
    'Not Started', 'In Progress', 'Draft', 'Reviewed', 'Approved'
  );
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE user_role_enum AS ENUM (
    'TBP Leadership',
    'Capital Advisory Lead',
    'Global Strategist',
    'AI / Data Intern',
    'Reviewer',
    'Read-only Adviser'
  );
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE document_status_enum AS ENUM (
    'Draft', 'In Review', 'Approved Internal', 'Approved External', 'Archived'
  );
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE task_status_enum AS ENUM (
    'To Do', 'In Progress', 'Under Review', 'Done'
  );
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE task_priority_enum AS ENUM (
    'High', 'Medium', 'Low'
  );
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

-- ——————————————————————————————————————————
-- PROSPECTS TABLE
-- ——————————————————————————————————————————

CREATE TABLE IF NOT EXISTS prospects (
  id                                      UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  prospect_name                           TEXT NOT NULL,
  prospect_type                           prospect_type_enum NOT NULL,
  country                                 TEXT NOT NULL,
  city                                    TEXT NOT NULL,
  region                                  region_enum NOT NULL,
  website                                 TEXT,
  public_source_url                       TEXT,
  source_quality                          source_quality_enum DEFAULT 'Public Reference',

  -- Profile
  key_public_contacts                     TEXT,
  family_or_group_background              TEXT NOT NULL DEFAULT '',
  investment_philosophy                   TEXT NOT NULL DEFAULT '',
  known_investment_themes                 TEXT[] DEFAULT '{}',
  sector_interests                        TEXT[] DEFAULT '{}',

  -- Capital orientation
  long_horizon_capital_indicators         exposure_level_enum DEFAULT 'Unknown',
  permanent_capital_indicators            exposure_level_enum DEFAULT 'Unknown',
  direct_investment_activity              exposure_level_enum DEFAULT 'Unknown',
  infrastructure_exposure                 exposure_level_enum DEFAULT 'Unknown',
  energy_exposure                         exposure_level_enum DEFAULT 'Unknown',
  logistics_transport_exposure            exposure_level_enum DEFAULT 'Unknown',
  real_estate_exposure                    exposure_level_enum DEFAULT 'Unknown',
  technology_digital_infrastructure_exposure exposure_level_enum DEFAULT 'Unknown',
  emerging_markets_exposure               exposure_level_enum DEFAULT 'Unknown',
  governance_stewardship_language         exposure_level_enum DEFAULT 'Unknown',

  -- TBP relevance
  tbp_relevance_summary                   TEXT DEFAULT '',
  best_tbp_entry_point                    TEXT DEFAULT '',
  suggested_conversation_angle            TEXT DEFAULT '',
  recommended_contact_route               TEXT DEFAULT '',
  likely_diligence_questions              TEXT[] DEFAULT '{}',
  diligence_flags                         TEXT[] DEFAULT '{}',

  -- Scoring
  suitability_score                       INTEGER DEFAULT 0 CHECK (suitability_score >= 0 AND suitability_score <= 100),
  classification                          classification_enum DEFAULT 'Not Currently Suitable',
  scoring_breakdown                       JSONB DEFAULT '{}',

  -- Pipeline
  pipeline_stage                          pipeline_stage_enum DEFAULT 'Identified',
  assigned_owner                          TEXT DEFAULT 'Unassigned',
  next_action                             TEXT DEFAULT '',
  next_action_date                        DATE,
  briefing_pack_status                    briefing_pack_status_enum DEFAULT 'Not Started',

  created_at                              TIMESTAMPTZ DEFAULT NOW(),
  updated_at                              TIMESTAMPTZ DEFAULT NOW()
);

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_prospects_updated_at ON prospects;
CREATE TRIGGER update_prospects_updated_at
  BEFORE UPDATE ON prospects
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ——————————————————————————————————————————
-- BRIEFING PACKS TABLE
-- ——————————————————————————————————————————

CREATE TABLE IF NOT EXISTS briefing_packs (
  id                              UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  prospect_id                     UUID REFERENCES prospects(id) ON DELETE CASCADE,
  prospect_name                   TEXT NOT NULL,
  generated_at                    TIMESTAMPTZ DEFAULT NOW(),
  generated_by                    TEXT DEFAULT 'System',
  background_note                 TEXT DEFAULT '',
  why_prospect_fits_tbp           TEXT DEFAULT '',
  relevant_tbp_themes             TEXT[] DEFAULT '{}',
  suggested_conversation_angle    TEXT DEFAULT '',
  potential_tbp_entry_point       TEXT DEFAULT '',
  likely_questions_or_concerns    TEXT[] DEFAULT '{}',
  recommended_contact_route       TEXT DEFAULT '',
  draft_introductory_email        JSONB DEFAULT '{}',
  draft_follow_up_email           JSONB DEFAULT '{}',
  suggested_meeting_agenda        JSONB DEFAULT '[]',
  post_meeting_action_template    JSONB DEFAULT '[]',
  governance_warning              TEXT DEFAULT '',
  approved_for_use                BOOLEAN DEFAULT FALSE,
  approved_by                     TEXT,
  approval_date                   TIMESTAMPTZ,
  created_at                      TIMESTAMPTZ DEFAULT NOW(),
  updated_at                      TIMESTAMPTZ DEFAULT NOW()
);

DROP TRIGGER IF EXISTS update_briefing_packs_updated_at ON briefing_packs;
CREATE TRIGGER update_briefing_packs_updated_at
  BEFORE UPDATE ON briefing_packs
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ——————————————————————————————————————————
-- DATA ROOM DOCUMENTS TABLE
-- ——————————————————————————————————————————

CREATE TABLE IF NOT EXISTS data_room_documents (
  id                      UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title                   TEXT NOT NULL,
  category                TEXT DEFAULT 'General',
  status                  document_status_enum DEFAULT 'Draft',
  owner                   TEXT DEFAULT 'TBP Leadership',
  version                 TEXT DEFAULT 'v1.0',
  last_updated            TIMESTAMPTZ DEFAULT NOW(),
  approved_for_internal   BOOLEAN DEFAULT FALSE,
  approved_for_external   BOOLEAN DEFAULT FALSE,
  linked_prospects        UUID[] DEFAULT '{}',
  notes                   TEXT DEFAULT '',
  file_url                TEXT,
  created_at              TIMESTAMPTZ DEFAULT NOW(),
  updated_at              TIMESTAMPTZ DEFAULT NOW()
);

DROP TRIGGER IF EXISTS update_documents_updated_at ON data_room_documents;
CREATE TRIGGER update_documents_updated_at
  BEFORE UPDATE ON data_room_documents
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ——————————————————————————————————————————
-- TASKS TABLE
-- ——————————————————————————————————————————

CREATE TABLE IF NOT EXISTS tasks (
  id                  UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title               TEXT NOT NULL,
  description         TEXT DEFAULT '',
  assigned_to         TEXT NOT NULL,
  status              task_status_enum DEFAULT 'To Do',
  priority            task_priority_enum DEFAULT 'Medium',
  due_date            DATE,
  linked_prospect     UUID REFERENCES prospects(id) ON DELETE SET NULL,
  linked_corridor     TEXT,
  created_at          TIMESTAMPTZ DEFAULT NOW(),
  updated_at          TIMESTAMPTZ DEFAULT NOW()
);

DROP TRIGGER IF EXISTS update_tasks_updated_at ON tasks;
CREATE TRIGGER update_tasks_updated_at
  BEFORE UPDATE ON tasks
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ——————————————————————————————————————————
-- GOVERNANCE LANGUAGE CHECKS (AUDIT LOG)
-- ——————————————————————————————————————————

CREATE TABLE IF NOT EXISTS governance_checks (
  id                      UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  checked_by              TEXT NOT NULL,
  input_text              TEXT NOT NULL,
  risk_score              INTEGER CHECK (risk_score >= 0 AND risk_score <= 100),
  flagged_phrases         JSONB DEFAULT '[]',
  approval_status         TEXT DEFAULT 'Needs Review',
  recommended_disclaimer  TEXT DEFAULT '',
  summary                 TEXT DEFAULT '',
  linked_prospect         UUID REFERENCES prospects(id) ON DELETE SET NULL,
  created_at              TIMESTAMPTZ DEFAULT NOW()
);

-- ——————————————————————————————————————————
-- USER PROFILES TABLE
-- ——————————————————————————————————————————

CREATE TABLE IF NOT EXISTS user_profiles (
  id          UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  full_name   TEXT NOT NULL,
  role        user_role_enum DEFAULT 'Read-only Adviser',
  region      TEXT,
  email       TEXT,
  avatar_url  TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ——————————————————————————————————————————
-- ROW LEVEL SECURITY
-- ——————————————————————————————————————————

ALTER TABLE prospects ENABLE ROW LEVEL SECURITY;
ALTER TABLE briefing_packs ENABLE ROW LEVEL SECURITY;
ALTER TABLE data_room_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE governance_checks ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

-- Authenticated users can read all records
DROP POLICY IF EXISTS "authenticated_read_prospects" ON prospects;
CREATE POLICY "authenticated_read_prospects"
  ON prospects FOR SELECT
  TO authenticated
  USING (true);

DROP POLICY IF EXISTS "authenticated_read_briefing_packs" ON briefing_packs;
CREATE POLICY "authenticated_read_briefing_packs"
  ON briefing_packs FOR SELECT
  TO authenticated
  USING (true);

DROP POLICY IF EXISTS "authenticated_read_documents" ON data_room_documents;
CREATE POLICY "authenticated_read_documents"
  ON data_room_documents FOR SELECT
  TO authenticated
  USING (true);

DROP POLICY IF EXISTS "authenticated_read_tasks" ON tasks;
CREATE POLICY "authenticated_read_tasks"
  ON tasks FOR SELECT
  TO authenticated
  USING (true);

-- Write operations (restrict in production by role check)
DROP POLICY IF EXISTS "authenticated_write_prospects" ON prospects;
CREATE POLICY "authenticated_write_prospects"
  ON prospects FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "authenticated_write_tasks" ON tasks;
CREATE POLICY "authenticated_write_tasks"
  ON tasks FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Users can see their own profile
DROP POLICY IF EXISTS "users_own_profile" ON user_profiles;
CREATE POLICY "users_own_profile"
  ON user_profiles FOR ALL
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- ——————————————————————————————————————————
-- USEFUL INDEXES
-- ——————————————————————————————————————————

CREATE INDEX IF NOT EXISTS idx_prospects_region ON prospects(region);
CREATE INDEX IF NOT EXISTS idx_prospects_classification ON prospects(classification);
CREATE INDEX IF NOT EXISTS idx_prospects_pipeline_stage ON prospects(pipeline_stage);
CREATE INDEX IF NOT EXISTS idx_prospects_suitability_score ON prospects(suitability_score DESC);
CREATE INDEX IF NOT EXISTS idx_prospects_country ON prospects(country);
CREATE INDEX IF NOT EXISTS idx_tasks_assigned_to ON tasks(assigned_to);
CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status);
CREATE INDEX IF NOT EXISTS idx_briefing_packs_prospect_id ON briefing_packs(prospect_id);
