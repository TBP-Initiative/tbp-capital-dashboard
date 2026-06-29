import type { AIAgent } from '@/types';
import { Bot, Clock, ShieldCheck } from 'lucide-react';

const STATUS_STYLES: Record<string, string> = {
  Mock: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  Active: 'bg-green-500/10 text-green-400 border-green-500/20',
  'Needs API': 'bg-gray-500/10 text-gray-400 border-gray-500/20',
};

interface AgentCardProps {
  agent: AIAgent;
}

export function AgentCard({ agent }: AgentCardProps) {
  return (
    <div className="tbp-card p-4">
      <div className="flex items-start justify-between mb-3">
        <div className="w-8 h-8 rounded-lg bg-[#1E2D4A] flex items-center justify-center">
          <Bot size={16} className="text-[#C9A44C]" />
        </div>
        <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${STATUS_STYLES[agent.status]}`}>
          {agent.status}
        </span>
      </div>
      <h3 className="text-sm font-semibold text-[#F8F9FB] mb-1">{agent.name}</h3>
      <p className="text-[11px] text-[#8492AB] mb-3 line-clamp-2">{agent.purpose}</p>
      <div className="space-y-1.5 text-[10px] text-[#3A4A6B]">
        <div className="flex items-center gap-1.5">
          <span className="text-[#8492AB]">Input:</span>
          <span>{agent.input}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[#8492AB]">Output:</span>
          <span>{agent.output}</span>
        </div>
      </div>
      <div className="mt-3 pt-3 border-t border-[#1E2D4A] flex items-center justify-between text-[10px]">
        <div className="flex items-center gap-1.5 text-[#8492AB]">
          <Clock size={10} />
          <span>{agent.last_run ?? 'Never'}</span>
        </div>
        <div className="flex items-center gap-1.5 text-[#8492AB]">
          <ShieldCheck size={10} />
          <span>{agent.human_approval_required ? 'Approval required' : 'Auto'}</span>
        </div>
      </div>
    </div>
  );
}
