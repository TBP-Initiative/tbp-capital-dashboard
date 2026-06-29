import type { Prospect } from '@/types';

function escapeCSV(val: unknown): string {
  const s = String(val ?? '');
  if (s.includes(',') || s.includes('"') || s.includes('\n')) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export function exportProspectsToCSV(prospects: Prospect[], filename: string) {
  const headers = [
    'Name', 'Type', 'Country', 'City', 'Region', 'Score', 'Classification',
    'Pipeline Stage', 'Owner', 'Status', 'Next Action', 'Next Action Date',
    'Source Quality', 'Best TBP Entry Point', 'Sector Interests',
  ];

  const rows = prospects.map(p => [
    p.prospect_name, p.prospect_type, p.country, p.city, p.region,
    p.suitability_score, p.classification, p.pipeline_stage,
    p.assigned_owner, p.briefing_pack_status, p.next_action, p.next_action_date,
    p.source_quality, p.best_tbp_entry_point,
    p.sector_interests.join('; '),
  ].map(escapeCSV));

  const csv = headers.join(',') + '\n' + rows.join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${filename}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
