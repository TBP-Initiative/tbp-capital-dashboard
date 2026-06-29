// ============================================================
// TBP Capital Advisory — Corridor Matching Engine
// ============================================================

import type { Prospect, CorridorMatchResult, TBPCorridor } from '@/types';

// ——————————————————————————————————————————
// CORRIDOR DEFINITIONS
// ——————————————————————————————————————————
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

// ——————————————————————————————————————————
// CORRIDOR SCORING RULES
// ——————————————————————————————————————————
function scoreCorridorFit(prospect: Prospect, corridor: TBPCorridor): number {
  let score = 0;

  switch (corridor) {
    case 'TBP New York/Newark North America Neutral Trade Corridor':
      if (['North America'].includes(prospect.region)) score += 40;
      if (['Trade', 'Logistics', 'Ports', 'Infrastructure'].some(s => prospect.sector_interests.includes(s as any))) score += 30;
      if (prospect.logistics_transport_exposure === 'High') score += 20;
      if (prospect.infrastructure_exposure === 'High') score += 10;
      break;

    case 'TBP London Canary Wharf Neutral Trade City / Corridor':
      if (['United Kingdom & Europe'].includes(prospect.region)) score += 40;
      if (['Trade', 'Financial Services', 'Infrastructure'].some(s => prospect.sector_interests.includes(s as any))) score += 30;
      if (prospect.governance_stewardship_language === 'High') score += 20;
      if (prospect.emerging_markets_exposure === 'High') score += 10;
      break;

    case 'TBP Indonesia Southeast Asia Neutral Trade Corridor':
      if (['Southeast Asia', 'East Asia', 'South Asia'].includes(prospect.region)) score += 40;
      if (['Trade', 'Maritime', 'Logistics', 'Ports', 'Infrastructure'].some(s => prospect.sector_interests.includes(s as any))) score += 30;
      if (prospect.logistics_transport_exposure === 'High') score += 20;
      if (prospect.emerging_markets_exposure === 'High') score += 10;
      break;

    case 'TBP Saudi Red Sea Corridor':
      if (['Middle East & Gulf'].includes(prospect.region)) score += 40;
      if (['Ports', 'Maritime', 'Energy', 'Trade', 'Logistics'].some(s => prospect.sector_interests.includes(s as any))) score += 30;
      if (prospect.energy_exposure === 'High') score += 15;
      if (prospect.infrastructure_exposure === 'High') score += 15;
      break;

    case 'TBP Global Nomadic Trader Ecosystem':
      if (['Central Asia', 'Africa', 'Latin America', 'South Asia'].includes(prospect.region)) score += 30;
      if (['Trade', 'Technology', 'Financial Services'].some(s => prospect.sector_interests.includes(s as any))) score += 30;
      if (prospect.emerging_markets_exposure === 'High') score += 25;
      if (prospect.technology_digital_infrastructure_exposure === 'High') score += 15;
      break;

    case 'ASMOFP™ Offshore Energy / Data Infrastructure':
      if (prospect.energy_exposure === 'High') score += 40;
      if (prospect.technology_digital_infrastructure_exposure === 'High') score += 30;
      if (['Energy', 'Data Infrastructure', 'Maritime', 'Infrastructure'].some(s => prospect.sector_interests.includes(s as any))) score += 30;
      break;

    case 'TBP Capital Advisory & Coordination Office':
      if (prospect.permanent_capital_indicators === 'High') score += 35;
      if (prospect.governance_stewardship_language === 'High') score += 35;
      if (['Financial Services', 'Infrastructure', 'Trade'].some(s => prospect.sector_interests.includes(s as any))) score += 20;
      if (prospect.long_horizon_capital_indicators === 'High') score += 10;
      break;

    case 'TBP Corridor Trust Bank concept':
      if (prospect.prospect_type === 'Private Bank Family Office Desk') score += 40;
      if (['Financial Services', 'Trade'].some(s => prospect.sector_interests.includes(s as any))) score += 30;
      if (prospect.governance_stewardship_language === 'High') score += 30;
      break;

    case 'TBP Neutral Trade Cities':
      if (prospect.infrastructure_exposure === 'High') score += 30;
      if (['Real Estate', 'Infrastructure', 'Technology', 'Trade'].some(s => prospect.sector_interests.includes(s as any))) score += 30;
      if (prospect.permanent_capital_indicators === 'High') score += 20;
      if (prospect.emerging_markets_exposure === 'High') score += 20;
      break;

    case 'TBP Global Offshore Energy Corridor':
      if (prospect.energy_exposure === 'High') score += 40;
      if (['Energy', 'Maritime', 'Infrastructure', 'Logistics'].some(s => prospect.sector_interests.includes(s as any))) score += 35;
      if (prospect.infrastructure_exposure === 'High') score += 25;
      break;
  }

  return Math.min(score, 100);
}

// ——————————————————————————————————————————
// CONVERSATION ANGLE BY CORRIDOR
// ——————————————————————————————————————————
function getConversationAngle(corridor: TBPCorridor, prospect: Prospect): string {
  const angles: Record<TBPCorridor, string> = {
    'TBP New York/Newark North America Neutral Trade Corridor':
      `Position TBP's New York/Newark corridor as the neutral North American gateway for global trade infrastructure — aligning ${prospect.prospect_name}'s capital with the institutional formation of a new trade protocol layer.`,
    'TBP London Canary Wharf Neutral Trade City / Corridor':
      `TBP London Canary Wharf as the European institutional anchor of a globally neutral trade city model — inviting ${prospect.prospect_name} as a governance dialogue participant in the Founding Strategic Family Office Circle.`,
    'TBP Indonesia Southeast Asia Neutral Trade Corridor':
      `Indonesia as TBP's Southeast Asian neutral trade corridor activation zone — aligning ${prospect.prospect_name}'s corridor expertise with the institutional formation layer of TBP's SEA architecture.`,
    'TBP Saudi Red Sea Corridor':
      `The TBP Saudi Red Sea Corridor as a Vision 2030-aligned neutral trade infrastructure initiative — inviting ${prospect.prospect_name} to participate in the founding stewardship layer of this strategic corridor.`,
    'TBP Global Nomadic Trader Ecosystem':
      `TBP's Nomadic Trader Ecosystem as the global institutional framework for borderless trade — connecting ${prospect.prospect_name}'s emerging market exposure with TBP's neutral global trade architecture.`,
    'ASMOFP™ Offshore Energy / Data Infrastructure':
      `ASMOFP™ as TBP's offshore energy and digital infrastructure layer — aligning ${prospect.prospect_name}'s energy and data infrastructure capital with a long-duration institutional stewardship role.`,
    'TBP Capital Advisory & Coordination Office':
      `TBP Capital Advisory & Coordination Office as the institutional formation layer bridging New York, Riyadh and Johannesburg — positioning ${prospect.prospect_name} at the governance heart of TBP's capital coordination architecture.`,
    'TBP Corridor Trust Bank concept':
      `TBP Corridor Trust Bank as the financial infrastructure backbone of neutral global trade corridors — inviting ${prospect.prospect_name} to explore a founding governance dialogue role.`,
    'TBP Neutral Trade Cities':
      `TBP Neutral Trade Cities as the permanent-capital urban infrastructure layer of the TBP ecosystem — aligning ${prospect.prospect_name}'s real asset and infrastructure capital with city-level trade corridor development.`,
    'TBP Global Offshore Energy Corridor':
      `TBP Global Offshore Energy Corridor as the energy and maritime infrastructure layer of TBP's neutral trade system — inviting ${prospect.prospect_name} as a founding energy corridor steward.`,
  };
  return angles[corridor];
}

// ——————————————————————————————————————————
// MAIN MATCHING FUNCTION
// ——————————————————————————————————————————
export function matchProspectToCorridor(prospect: Prospect): CorridorMatchResult {
  const scored = CORRIDORS.map(corridor => ({
    corridor,
    score: scoreCorridorFit(prospect, corridor),
  })).sort((a, b) => b.score - a.score);

  const best = scored[0];
  const secondary = scored.slice(1, 4).filter(s => s.score >= 30).map(s => s.corridor);

  const reasoning = `Based on ${prospect.prospect_name}'s regional location (${prospect.region}), sector interests (${prospect.sector_interests.slice(0, 3).join(', ')}), and capital orientation, the best TBP corridor match is ${best.corridor} with a fit score of ${best.score}/100.`;

  const investor_relevance = `${prospect.prospect_name} shows ${prospect.long_horizon_capital_indicators === 'High' ? 'strong' : 'moderate'} long-horizon capital orientation and ${prospect.infrastructure_exposure === 'High' ? 'significant' : 'some'} infrastructure exposure, making them relevant to TBP's institutional formation objectives.`;

  return {
    best_entry_point: best.corridor,
    secondary_entry_points: secondary,
    reasoning,
    investor_relevance,
    suggested_conversation_angle: getConversationAngle(best.corridor, prospect),
  };
}

// ——————————————————————————————————————————
// BATCH CORRIDOR MATCHING
// ——————————————————————————————————————————
export function getCorridorSummary(prospects: Prospect[]) {
  const counts: Record<string, number> = {};
  for (const p of prospects) {
    const match = matchProspectToCorridor(p);
    counts[match.best_entry_point] = (counts[match.best_entry_point] ?? 0) + 1;
  }
  return Object.entries(counts)
    .map(([corridor, count]) => ({ corridor, count }))
    .sort((a, b) => b.count - a.count);
}
