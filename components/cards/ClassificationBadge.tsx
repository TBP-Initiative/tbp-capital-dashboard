import type { ProspectClassification } from '@/types';

const STYLES: Record<ProspectClassification, string> = {
  'Priority Founding Steward Prospect': 'badge-priority',
  'Strong Potential Prospect': 'badge-strong',
  'Monitor / Secondary Prospect': 'badge-monitor',
  'Not Currently Suitable': 'badge-unsuitable',
};

export function ClassificationBadge({ classification }: { classification: ProspectClassification }) {
  return (
    <span className={STYLES[classification]}>
      {classification === 'Priority Founding Steward Prospect' ? 'Priority Steward' :
       classification === 'Strong Potential Prospect' ? 'Strong Potential' :
       classification === 'Monitor / Secondary Prospect' ? 'Monitor' : 'Not Suitable'}
    </span>
  );
}
