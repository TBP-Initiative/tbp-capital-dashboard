import type { Prospect } from '@/types';
import { ClassificationBadge } from './ClassificationBadge';
import { ScoreBar } from './ScoreBar';
import { MapPin, Building2, User, ArrowRight } from 'lucide-react';

interface ProspectCardProps {
  prospect: Prospect;
  onSelect?: (prospect: Prospect) => void;
}

export function ProspectCard({ prospect, onSelect }: ProspectCardProps) {
  return (
    <div
      className="tbp-card p-4 cursor-pointer hover:border-[#C9A44C]/30 transition-all"
      onClick={() => onSelect?.(prospect)}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-sm font-semibold text-[#F8F9FB]">{prospect.prospect_name}</h3>
          <div className="flex items-center gap-2 mt-1 text-[10px] text-[#8492AB]">
            <MapPin size={10} />
            <span>{prospect.city}, {prospect.country}</span>
            <Building2 size={10} />
            <span>{prospect.prospect_type}</span>
          </div>
        </div>
        <ClassificationBadge classification={prospect.classification} />
      </div>
      <div className="space-y-1.5 mb-3">
        <ScoreBar score={prospect.suitability_score} />
        <div className="flex items-center gap-2 text-[10px] text-[#8492AB]">
          <User size={10} />
          <span>{prospect.assigned_owner}</span>
          <span className="text-[#3A4A6B]">|</span>
          <span>Stage: {prospect.pipeline_stage}</span>
        </div>
      </div>
      <div className="flex items-center gap-2 text-[10px]">
        {prospect.sector_interests.slice(0, 3).map(s => (
          <span key={s} className="px-2 py-0.5 bg-[#1E2D4A] rounded text-[#8492AB]">{s}</span>
        ))}
        {prospect.sector_interests.length > 3 && (
          <span className="text-[#3A4A6B]">+{prospect.sector_interests.length - 3}</span>
        )}
      </div>
      {onSelect && (
        <div className="mt-3 pt-3 border-t border-[#1E2D4A] flex justify-end">
          <span className="text-[10px] text-[#C9A44C] flex items-center gap-1">
            View Details <ArrowRight size={10} />
          </span>
        </div>
      )}
    </div>
  );
}
