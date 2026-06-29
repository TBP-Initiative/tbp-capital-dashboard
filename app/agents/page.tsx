'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';
import { AgentCard } from '@/components/cards/AgentCard';
import type { AIAgent } from '@/types';
import { Bot, Info } from 'lucide-react';

const MOCK_AGENTS: AIAgent[] = [
  { id: 'agent-01', name: 'Family Office Discovery Agent', purpose: 'Scans public sources to identify and profile new family office prospects globally.', input: 'Region, sector, search depth', output: 'List of prospect profiles with source links', status: 'Mock', last_run: '2026-06-28 14:30', human_approval_required: true, description: 'Automated discovery of family offices matching TBP criteria.' },
  { id: 'agent-02', name: 'Suitability Scoring Agent', purpose: 'Scores prospects across 6 TBP-aligned dimensions (100-point model).', input: 'Prospect profile data', output: 'Score breakdown, classification, confidence level', status: 'Mock', last_run: '2026-06-28 14:30', human_approval_required: false, description: 'Multi-dimensional scoring engine.' },
  { id: 'agent-03', name: 'Sector Interest Classifier', purpose: 'Analyzes investment themes and classifies sector interests.', input: 'Prospect investment description', output: 'Sector tags with confidence scores', status: 'Mock', last_run: '2026-06-27 09:15', human_approval_required: false, description: 'NLP-based sector classification.' },
  { id: 'agent-04', name: 'TBP Corridor Matcher', purpose: 'Maps prospects to the most relevant TBP neutral trade corridor.', input: 'Prospect profile + corridor data', output: 'Best corridor match + conversation angle', status: 'Mock', last_run: '2026-06-28 10:00', human_approval_required: true, description: 'Corridor fit scoring engine.' },
  { id: 'agent-05', name: 'Briefing Pack Generator', purpose: 'Generates comprehensive internal briefing packs for prospects.', input: 'Prospect profile', output: 'Full briefing pack with emails, agenda, actions', status: 'Mock', last_run: '2026-06-26 16:45', human_approval_required: true, description: 'Automated briefing pack creation.' },
  { id: 'agent-06', name: 'Governance Language Checker', purpose: 'Scans text for non-compliant governance language.', input: 'Draft text', output: 'Risk score, flagged phrases, suggested rewrites', status: 'Mock', last_run: '2026-06-28 11:20', human_approval_required: false, description: 'Governance compliance checking.' },
  { id: 'agent-07', name: 'Due Diligence Question Generator', purpose: 'Generates likely DD questions based on prospect profile.', input: 'Prospect profile + corridor', output: 'List of diligence questions with priority rankings', status: 'Mock', last_run: '2026-06-25 08:30', human_approval_required: false, description: 'Automated DD question generation.' },
  { id: 'agent-08', name: 'Meeting Agenda Designer', purpose: 'Creates tailored meeting agendas for prospect meetings.', input: 'Prospect profile, stage, corridor match', output: '60-min meeting agenda with talking points', status: 'Mock', last_run: '2026-06-24 14:00', human_approval_required: false, description: 'Custom agenda creation.' },
  { id: 'agent-09', name: 'Next Action Recommender', purpose: 'Suggests optimal next actions for each prospect based on pipeline stage.', input: 'Prospect with pipeline stage', output: 'Ranked next actions with rationale', status: 'Mock', last_run: '2026-06-28 12:00', human_approval_required: true, description: 'Pipeline optimization agent.' },
  { id: 'agent-10', name: 'Regional Intelligence Agent', purpose: 'Aggregates regional market intelligence for discovery targeting.', input: 'Region, sector', output: 'Market overview, trends, top prospects', status: 'Needs API', human_approval_required: false, description: 'Regional market analysis.' },
  { id: 'agent-11', name: 'Network Mapping Agent', purpose: 'Maps connections between prospects, corridors, and TBP network.', input: 'All prospect data', output: 'Relationship graph, network density metrics', status: 'Needs API', human_approval_required: true, description: 'Network analysis agent.' },
  { id: 'agent-12', name: 'Prospect Research Agent', purpose: 'Deep-dive prospect research using web search APIs.', input: 'Company/FO name', output: 'Comprehensive research report', status: 'Needs API', human_approval_required: true, description: 'Deep research via web APIs.' },
];

export default function AIAgents() {
  const mockCount = MOCK_AGENTS.filter(a => a.status === 'Mock').length;
  const activeCount = MOCK_AGENTS.filter(a => a.status === 'Active').length;
  const needsApiCount = MOCK_AGENTS.filter(a => a.status === 'Needs API').length;

  return (
    <DashboardLayout title="AI Agents" subtitle={`${MOCK_AGENTS.length} agents · ${mockCount} Mock · ${activeCount} Active · ${needsApiCount} Needs API`}>
      {/* Summary */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="tbp-card p-4 text-center">
          <p className="text-2xl font-bold text-yellow-400">{mockCount}</p>
          <p className="text-[10px] text-[#8492AB]">Mock Mode</p>
        </div>
        <div className="tbp-card p-4 text-center">
          <p className="text-2xl font-bold text-green-400">{activeCount}</p>
          <p className="text-[10px] text-[#8492AB]">Active</p>
        </div>
        <div className="tbp-card p-4 text-center">
          <p className="text-2xl font-bold text-gray-400">{needsApiCount}</p>
          <p className="text-[10px] text-[#8492AB]">Needs API Key</p>
        </div>
      </div>

      {/* Agent Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {MOCK_AGENTS.map(agent => (
          <AgentCard key={agent.id} agent={agent} />
        ))}
      </div>

      {/* Note */}
      <div className="mt-6 flex items-start gap-2 text-[10px] text-[#8492AB]">
        <Info size={12} className="shrink-0 mt-0.5" />
        <p>Mock agents use pre-computed data. Connect real API keys in Settings to enable live AI-powered agents.</p>
      </div>
    </DashboardLayout>
  );
}
