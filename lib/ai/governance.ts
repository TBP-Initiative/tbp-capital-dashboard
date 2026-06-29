// ============================================================
// TBP Capital Advisory — Governance Language Checker
// ============================================================

import type { GovernanceCheckResult, FlaggedPhrase, GovernanceApprovalStatus } from '@/types';

// ——————————————————————————————————————————
// BANNED / RISKY PHRASES
// ——————————————————————————————————————————
const RISKY_PHRASES: Array<{ phrase: string; risk: 'High' | 'Medium' | 'Low'; replacement: string; reason: string }> = [
  { phrase: 'guaranteed return', risk: 'High', replacement: 'long-duration institutional formation participation', reason: 'Implies financial guarantee — not permitted in any context.' },
  { phrase: 'guaranteed returns', risk: 'High', replacement: 'long-duration institutional formation participation', reason: 'Implies financial guarantee — not permitted.' },
  { phrase: 'guaranteed allocation', risk: 'High', replacement: 'priority consideration subject to eligibility and due diligence', reason: 'Allocation cannot be guaranteed under TBP governance framework.' },
  { phrase: 'guaranteed project access', risk: 'High', replacement: 'potential project-level adjacency subject to governance approval', reason: 'Project access is subject to separate documentation and approval.' },
  { phrase: 'guaranteed liquidity', risk: 'High', replacement: 'long-horizon permanent-capital commitment', reason: 'No liquidity can be guaranteed in TBP infrastructure formation.' },
  { phrase: 'guaranteed yield', risk: 'High', replacement: 'infrastructure formation participation', reason: 'Implies guaranteed financial return — prohibited.' },
  { phrase: 'guaranteed upside', risk: 'High', replacement: 'long-horizon strategic adjacency', reason: 'Speculative promise — not compliant with TBP governance language.' },
  { phrase: 'risk-free', risk: 'High', replacement: 'governance-aligned, long-duration', reason: 'No investment is risk-free. Must not be used.' },
  { phrase: 'risk free', risk: 'High', replacement: 'governance-aligned, long-duration', reason: 'No investment is risk-free. Must not be used.' },
  { phrase: 'investment certainty', risk: 'High', replacement: 'institutional governance clarity', reason: 'Certainty cannot be implied for any investment or formation commitment.' },
  { phrase: 'assured exit', risk: 'High', replacement: 'long-horizon, permanent-capital orientation', reason: 'Exit cannot be assured in permanent capital formation structures.' },
  { phrase: 'exclusive entitlement', risk: 'High', replacement: 'priority consideration subject to eligibility and governance review', reason: 'Exclusivity cannot be implied without proper legal structuring.' },
  { phrase: 'exclusive investment rights', risk: 'High', replacement: 'founding stewardship positioning, subject to governance and eligibility', reason: 'Investment rights exclusivity requires formal legal documentation.' },
  { phrase: 'control rights', risk: 'High', replacement: 'governance participation and stewardship dialogue', reason: 'Control rights require separate formal legal agreement.' },
  { phrase: 'no-risk', risk: 'High', replacement: 'governance-led, institutionally structured', reason: 'Risk cannot be excluded from any investment or formation commitment.' },
  { phrase: 'access fee', risk: 'High', replacement: 'founding stewardship commitment', reason: 'Access fee language implies a transactional model incompatible with TBP framework.' },
  { phrase: 'invest now', risk: 'Medium', replacement: 'engage in governance dialogue', reason: 'Solicitation language — not appropriate for TBP outreach.' },
  { phrase: 'opportunity for investment', risk: 'Medium', replacement: 'institutional formation opportunity, subject to eligibility and due diligence', reason: 'Regulated solicitation language — requires qualification.' },
  { phrase: 'returns', risk: 'Low', replacement: 'long-term institutional value', reason: 'Standalone use of "returns" without qualification may imply promises.' },
  { phrase: 'profit', risk: 'Low', replacement: 'long-horizon institutional value creation', reason: 'Unqualified profit language may trigger regulated investment advice rules.' },
  { phrase: 'passive income', risk: 'High', replacement: 'long-duration institutional stewardship participation', reason: 'Passive income language implies regulated financial product.' },
];

// ——————————————————————————————————————————
// REQUIRED DISCLAIMER
// ——————————————————————————————————————————
export const REQUIRED_DISCLAIMER =
  'Participation does not guarantee future project allocation, returns, liquidity, exclusivity or control rights. Future opportunities remain subject to eligibility, due diligence, governance approval, project-level documentation and applicable legal and regulatory requirements.';

// ——————————————————————————————————————————
// APPROVED PHRASES (for positive reinforcement)
// ——————————————————————————————————————————
export const APPROVED_PHRASES = [
  'Founding Stewardship Commitment',
  'Institutional formation round',
  'Governance dialogue',
  'Strategic adjacency',
  'Priority consideration subject to eligibility and due diligence',
  'Permanent-capital alignment',
  'Long-duration infrastructure formation',
  'Family-office stewardship layer',
  'Project-level opportunities subject to separate documentation',
  'Subject to legal, regulatory, tax, governance and diligence review',
  'Internal discussion purposes only',
];

// ——————————————————————————————————————————
// MAIN CHECKER FUNCTION
// ——————————————————————————————————————————
export function checkGovernanceLanguage(text: string): GovernanceCheckResult {
  const lowerText = text.toLowerCase();
  const flaggedPhrases: FlaggedPhrase[] = [];

  for (const item of RISKY_PHRASES) {
    if (lowerText.includes(item.phrase.toLowerCase())) {
      flaggedPhrases.push({
        phrase: item.phrase,
        risk_level: item.risk,
        safer_alternative: item.replacement,
        reason: item.reason,
      });
    }
  }

  // Calculate risk score
  const highRiskCount = flaggedPhrases.filter(f => f.risk_level === 'High').length;
  const medRiskCount = flaggedPhrases.filter(f => f.risk_level === 'Medium').length;
  const lowRiskCount = flaggedPhrases.filter(f => f.risk_level === 'Low').length;

  let riskScore = 0;
  riskScore += highRiskCount * 30;
  riskScore += medRiskCount * 15;
  riskScore += lowRiskCount * 5;
  riskScore = Math.min(riskScore, 100);

  // Approval status
  let approval_status: GovernanceApprovalStatus;
  if (highRiskCount > 0 || riskScore >= 50) {
    approval_status = 'Blocked';
  } else if (medRiskCount > 0 || riskScore >= 20) {
    approval_status = 'Needs Review';
  } else {
    approval_status = 'Safe';
  }

  // Summary
  const summary =
    flaggedPhrases.length === 0
      ? 'No risky phrases detected. Language appears governance-safe for internal review.'
      : `${flaggedPhrases.length} phrase(s) flagged (${highRiskCount} high, ${medRiskCount} medium, ${lowRiskCount} low risk). Review and replace flagged language before external use.`;

  return {
    risk_score: riskScore,
    flagged_phrases: flaggedPhrases,
    recommended_disclaimer: REQUIRED_DISCLAIMER,
    approval_status,
    summary,
  };
}

// ——————————————————————————————————————————
// REWRITE WITH APPROVED LANGUAGE
// ——————————————————————————————————————————
export function rewriteWithApprovedLanguage(text: string): string {
  let result = text;
  for (const item of RISKY_PHRASES) {
    const regex = new RegExp(item.phrase, 'gi');
    result = result.replace(regex, `[REPLACED: ${item.replacement}]`);
  }
  return result;
}
