import { createClient } from '@supabase/supabase-js';
import * as fs from 'fs';
import * as path from 'path';

const envPath = path.resolve(__dirname, '../.env.local');
const envContent = fs.readFileSync(envPath, 'utf-8');
const envVars: Record<string, string> = {};
envContent.split('\n').forEach(line => {
  const trimmed = line.trim();
  if (trimmed && !trimmed.startsWith('#')) {
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx > 0) envVars[trimmed.slice(0, eqIdx).trim()] = trimmed.slice(eqIdx + 1).trim();
  }
});

const supabase = createClient(
  envVars.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || envVars.SUPABASE_SERVICE_ROLE_KEY!
);

const MOCK_PROSPECTS = [
  {
    prospect_name: 'New York Private Capital Group A',
    prospect_type: 'Single-Family Office',
    country: 'United States',
    city: 'New York',
    region: 'North America',
    website: 'https://example-nyfoa.com',
    source_quality: 'Public Reference',
    key_public_contacts: 'Principal / Founding Partner (publicly listed)',
    family_or_group_background: 'Third-generation family investment office with origins in industrial manufacturing and infrastructure.',
    investment_philosophy: 'Patient capital with 10-25 year horizons. Prefers direct ownership in hard infrastructure.',
    known_investment_themes: ['Infrastructure', 'Ports', 'Logistics', 'Emerging Markets', 'Trade'],
    sector_interests: ['Infrastructure', 'Ports', 'Logistics', 'Trade', 'Emerging Markets'],
    long_horizon_capital_indicators: 'High',
    permanent_capital_indicators: 'High',
    direct_investment_activity: 'High',
    infrastructure_exposure: 'High',
    energy_exposure: 'Medium',
    logistics_transport_exposure: 'High',
    real_estate_exposure: 'Medium',
    technology_digital_infrastructure_exposure: 'Low',
    emerging_markets_exposure: 'High',
    governance_stewardship_language: 'High',
    tbp_relevance_summary: 'Strong alignment with TBP neutral trade infrastructure thesis.',
    best_tbp_entry_point: 'TBP New York/Newark North America Neutral Trade Corridor',
    suggested_conversation_angle: 'Position TBP as the institutional formation layer for neutral global trade infrastructure.',
    recommended_contact_route: 'Direct professional introduction via family office network.',
    likely_diligence_questions: ['What is the governance structure of TBP?', 'What is the expected capital deployment timeline?'],
    diligence_flags: ['Requires full governance documentation'],
    suitability_score: 88,
    classification: 'Priority Founding Steward Prospect',
    pipeline_stage: 'Scored',
    assigned_owner: 'Irene',
    next_action: 'Prepare briefing pack and seek warm introduction',
    next_action_date: '2026-07-15',
    briefing_pack_status: 'In Progress',
  },
];

async function seed() {
  console.log('Seeding prospects...');
  const { error } = await supabase.from('prospects').upsert(MOCK_PROSPECTS);
  if (error) { console.error(error); process.exit(1); }
  console.log(`Seeded ${MOCK_PROSPECTS.length} prospects`);
}

seed();
