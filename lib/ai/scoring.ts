// ============================================================
// TBP Capital Advisory — Suitability Scoring Engine
// ============================================================
// Scoring model: 100 points across 6 dimensions
// This module can later be replaced with a real AI/LLM call
// ============================================================

import type { Prospect, ScoringResult, ScoringBreakdown, ProspectClassification, ConfidenceLevel } from '@/types';

// ——————————————————————————————————————————
// SCORING WEIGHTS
// ——————————————————————————————————————————
const MAX_SCORES: ScoringBreakdown = {
  family_office_fit: 20,
  permanent_capital_orientation: 20,
  sector_alignment: 20,
  governance_institutional_mindset: 15,
  strategic_adjacency_to_tbp: 15,
  engagement_readiness: 10,
};

const TOTAL_MAX = Object.values(MAX_SCORES).reduce((a, b) => a + b, 0); // 100

// ——————————————————————————————————————————
// HELPERS
// ——————————————————————————————————————————
type ExposureLevel = 'High' | 'Medium' | 'Low' | 'None' | 'Unknown';

function exposureScore(level: ExposureLevel, max: number): number {
  const map: Record<ExposureLevel, number> = {
    High: 1.0,
    Medium: 0.65,
    Low: 0.3,
    None: 0.0,
    Unknown: 0.25,
  };
  return Math.round(map[level] * max);
}

function avgExposure(levels: ExposureLevel[]): ExposureLevel {
  const map: Record<ExposureLevel, number> = { High: 4, Medium: 3, Low: 2, None: 1, Unknown: 2 };
  const avg = levels.reduce((a, b) => a + map[b], 0) / levels.length;
  if (avg >= 3.5) return 'High';
  if (avg >= 2.5) return 'Medium';
  if (avg >= 1.5) return 'Low';
  return 'None';
}

function getClassification(score: number): ProspectClassification {
  if (score >= 80) return 'Priority Founding Steward Prospect';
  if (score >= 65) return 'Strong Potential Prospect';
  if (score >= 50) return 'Monitor / Secondary Prospect';
  return 'Not Currently Suitable';
}

// ——————————————————————————————————————————
// DIMENSION 1: Family Office Fit (max 20)
// ——————————————————————————————————————————
function scoreFamilyOfficeFit(prospect: Prospect): number {
  const typeTierMap: Record<string, number> = {
    'Single-Family Office': 20,
    'Multi-Family Office': 18,
    'Family Holding Company': 17,
    'Family-Controlled Investment Company': 17,
    'Permanent-Capital Private Group': 16,
    'Strategic Private Capital Group': 15,
    'Founder-Led Conglomerate': 14,
    'HNWI Investment Entity': 13,
    'Private Investment Group': 12,
    'Private Bank Family Office Desk': 14,
    'Adviser / Introducer Channel': 10,
    'Family Business Network': 8,
    'Family Office Event / Forum': 5,
  };
  return typeTierMap[prospect.prospect_type] ?? 10;
}

// ——————————————————————————————————————————
// DIMENSION 2: Permanent Capital Orientation (max 20)
// ——————————————————————————————————————————
function scorePermanentCapital(prospect: Prospect): number {
  let score = 0;
  score += exposureScore(prospect.permanent_capital_indicators, 10);
  score += exposureScore(prospect.long_horizon_capital_indicators, 7);
  score += exposureScore(prospect.direct_investment_activity, 3);
  return Math.min(score, MAX_SCORES.permanent_capital_orientation);
}

// ——————————————————————————————————————————
// DIMENSION 3: Sector Alignment (max 20)
// ——————————————————————————————————————————
const TBP_PRIORITY_SECTORS = new Set([
  'Trade', 'Logistics', 'Ports', 'Maritime', 'Energy',
  'Infrastructure', 'Data Infrastructure', 'Emerging Markets',
]);

function scoreSectorAlignment(prospect: Prospect): number {
  const relevantExposures: ExposureLevel[] = [
    prospect.infrastructure_exposure,
    prospect.energy_exposure,
    prospect.logistics_transport_exposure,
    prospect.technology_digital_infrastructure_exposure,
    prospect.emerging_markets_exposure,
  ];

  const sectorMatchCount = prospect.sector_interests.filter(s =>
    TBP_PRIORITY_SECTORS.has(s)
  ).length;

  const exposureAvg = avgExposure(relevantExposures);
  let base = exposureScore(exposureAvg, 12);
  base += Math.min(sectorMatchCount * 2, 8);
  return Math.min(base, MAX_SCORES.sector_alignment);
}

// ——————————————————————————————————————————
// DIMENSION 4: Governance & Institutional Mindset (max 15)
// ——————————————————————————————————————————
function scoreGovernance(prospect: Prospect): number {
  let score = 0;
  score += exposureScore(prospect.governance_stewardship_language, 8);
  // Bonus for verified/high-quality source
  if (prospect.source_quality === 'Verified Public') score += 4;
  else if (prospect.source_quality === 'Public Reference') score += 2;
  // Bonus for institutional type
  const institutionalTypes = ['Single-Family Office', 'Multi-Family Office', 'Permanent-Capital Private Group'];
  if (institutionalTypes.includes(prospect.prospect_type)) score += 3;
  return Math.min(score, MAX_SCORES.governance_institutional_mindset);
}

// ——————————————————————————————————————————
// DIMENSION 5: Strategic Adjacency to TBP (max 15)
// ——————————————————————————————————————————
const CORRIDOR_REGION_MAP: Record<string, string[]> = {
  'North America': ['TBP New York/Newark North America Neutral Trade Corridor'],
  'United Kingdom & Europe': ['TBP London Canary Wharf Neutral Trade City / Corridor'],
  'Southeast Asia': ['TBP Indonesia Southeast Asia Neutral Trade Corridor'],
  'Middle East & Gulf': ['TBP Saudi Red Sea Corridor'],
  'Africa': ['TBP Capital Advisory & Coordination Office'],
  'Central Asia': ['TBP Global Nomadic Trader Ecosystem'],
  'South Asia': ['TBP Indonesia Southeast Asia Neutral Trade Corridor'],
  'East Asia': ['TBP Indonesia Southeast Asia Neutral Trade Corridor'],
  'Latin America': ['TBP Global Nomadic Trader Ecosystem'],
};

function scoreStrategicAdjacency(prospect: Prospect): number {
  let score = 0;
  const relevantCorridors = CORRIDOR_REGION_MAP[prospect.region] ?? [];

  if (relevantCorridors.includes(prospect.best_tbp_entry_point)) score += 8;
  else if (prospect.best_tbp_entry_point) score += 4;

  // Relevance from TBP summary
  if (prospect.tbp_relevance_summary && prospect.tbp_relevance_summary.length > 100) score += 4;
  else if (prospect.tbp_relevance_summary && prospect.tbp_relevance_summary.length > 50) score += 2;

  // Diligence flags reduce score
  score -= Math.min(prospect.diligence_flags.length * 1, 3);

  return Math.max(0, Math.min(score, MAX_SCORES.strategic_adjacency_to_tbp));
}

// ——————————————————————————————————————————
// DIMENSION 6: Engagement Readiness (max 10)
// ——————————————————————————————————————————
function scoreEngagementReadiness(prospect: Prospect): number {
  let score = 0;
  if (prospect.key_public_contacts) score += 4;
  if (prospect.website) score += 2;
  if (prospect.recommended_contact_route && prospect.recommended_contact_route.length > 20) score += 2;
  if (prospect.public_source_url) score += 1;
  if (prospect.source_quality === 'Verified Public') score += 1;
  return Math.min(score, MAX_SCORES.engagement_readiness);
}

// ——————————————————————————————————————————
// CONFIDENCE LEVEL
// ——————————————————————————————————————————
function getConfidenceLevel(prospect: Prospect): ConfidenceLevel {
  const unknownFields = [
    prospect.permanent_capital_indicators,
    prospect.long_horizon_capital_indicators,
    prospect.infrastructure_exposure,
    prospect.governance_stewardship_language,
  ].filter(v => v === 'Unknown').length;

  if (prospect.source_quality === 'Verified Public' && unknownFields === 0) return 'High';
  if (prospect.source_quality === 'Inferred' || unknownFields >= 2) return 'Low';
  return 'Medium';
}

// ——————————————————————————————————————————
// MISSING INFORMATION FLAGS
// ——————————————————————————————————————————
function getMissingFlags(prospect: Prospect): string[] {
  const flags: string[] = [];
  if (!prospect.key_public_contacts) flags.push('No public key contacts identified');
  if (!prospect.website) flags.push('No website confirmed');
  if (prospect.permanent_capital_indicators === 'Unknown') flags.push('Permanent-capital orientation not confirmed');
  if (prospect.governance_stewardship_language === 'Unknown') flags.push('Governance/stewardship language not assessed');
  if (!prospect.tbp_relevance_summary || prospect.tbp_relevance_summary.length < 50) flags.push('TBP relevance summary incomplete');
  if (prospect.source_quality === 'Inferred' || prospect.source_quality === 'Unverified') flags.push('Source quality unverified — requires cross-referencing');
  if (!prospect.recommended_contact_route) flags.push('No contact route identified');
  return flags;
}

// ——————————————————————————————————————————
// GENERATE EXPLANATION
// ——————————————————————————————————————————
function generateExplanation(prospect: Prospect, breakdown: ScoringBreakdown, total: number): string {
  const cls = getClassification(total);
  const parts: string[] = [
    `${prospect.prospect_name} scores ${total}/100 — classified as: ${cls}.`,
  ];

  if (breakdown.family_office_fit >= 17) {
    parts.push(`Family office fit is strong (${breakdown.family_office_fit}/20) — the entity type aligns well with TBP's stewardship profile.`);
  } else if (breakdown.family_office_fit < 13) {
    parts.push(`Family office fit is moderate (${breakdown.family_office_fit}/20) — entity type is adjacent but not a direct family office match.`);
  }

  if (breakdown.permanent_capital_orientation >= 17) {
    parts.push(`Permanent-capital orientation is high (${breakdown.permanent_capital_orientation}/20) — long-horizon and patient capital indicators confirmed.`);
  } else if (breakdown.permanent_capital_orientation < 12) {
    parts.push(`Permanent-capital orientation is limited (${breakdown.permanent_capital_orientation}/20) — insufficient evidence of multi-generational or stewardship capital.`);
  }

  if (breakdown.sector_alignment >= 17) {
    parts.push(`Sector alignment is excellent (${breakdown.sector_alignment}/20) — strong exposure to TBP-priority sectors.`);
  } else if (breakdown.sector_alignment < 12) {
    parts.push(`Sector alignment is weak (${breakdown.sector_alignment}/20) — limited overlap with TBP corridor sectors.`);
  }

  if (breakdown.governance_institutional_mindset >= 12) {
    parts.push(`Governance mindset is strong (${breakdown.governance_institutional_mindset}/15) — institutional formation language present.`);
  }

  if (breakdown.strategic_adjacency_to_tbp >= 12) {
    parts.push(`Strategic adjacency to TBP is high (${breakdown.strategic_adjacency_to_tbp}/15) — strong corridor alignment.`);
  }

  if (breakdown.engagement_readiness < 5) {
    parts.push(`Engagement readiness is limited (${breakdown.engagement_readiness}/10) — contact pathway needs development.`);
  }

  return parts.join(' ');
}

// ——————————————————————————————————————————
// MAIN SCORING FUNCTION
// ——————————————————————————————————————————
export function scoreProspect(prospect: Prospect): ScoringResult {
  const breakdown: ScoringBreakdown = {
    family_office_fit: scoreFamilyOfficeFit(prospect),
    permanent_capital_orientation: scorePermanentCapital(prospect),
    sector_alignment: scoreSectorAlignment(prospect),
    governance_institutional_mindset: scoreGovernance(prospect),
    strategic_adjacency_to_tbp: scoreStrategicAdjacency(prospect),
    engagement_readiness: scoreEngagementReadiness(prospect),
  };

  const total = Object.values(breakdown).reduce((a, b) => a + b, 0);
  const classification = getClassification(total);
  const confidence_level = getConfidenceLevel(prospect);
  const missing_information_flags = getMissingFlags(prospect);
  const explanation = generateExplanation(prospect, breakdown, total);

  return {
    total_score: total,
    classification,
    scoring_breakdown: breakdown,
    confidence_level,
    missing_information_flags,
    explanation,
  };
}

// ——————————————————————————————————————————
// BATCH SCORING
// ——————————————————————————————————————————
export function scoreAllProspects(prospects: Prospect[]): Map<string, ScoringResult> {
  const results = new Map<string, ScoringResult>();
  for (const prospect of prospects) {
    results.set(prospect.id, scoreProspect(prospect));
  }
  return results;
}

// ——————————————————————————————————————————
// GET TOP N PROSPECTS
// ——————————————————————————————————————————
export function getTopProspects(prospects: Prospect[], n = 10): Prospect[] {
  return [...prospects]
    .sort((a, b) => b.suitability_score - a.suitability_score)
    .slice(0, n);
}

// ——————————————————————————————————————————
// SCORE DISTRIBUTION FOR CHARTS
// ——————————————————————————————————————————
export function getScoreDistribution(prospects: Prospect[]) {
  return [
    { range: '80-100 Priority', count: prospects.filter(p => p.suitability_score >= 80).length, color: '#C9A44C' },
    { range: '65-79 Strong', count: prospects.filter(p => p.suitability_score >= 65 && p.suitability_score < 80).length, color: '#4C9AC9' },
    { range: '50-64 Monitor', count: prospects.filter(p => p.suitability_score >= 50 && p.suitability_score < 65).length, color: '#6B8CAE' },
    { range: 'Below 50', count: prospects.filter(p => p.suitability_score < 50).length, color: '#3A4A6B' },
  ];
}
