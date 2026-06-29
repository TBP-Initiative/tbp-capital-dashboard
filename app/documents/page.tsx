'use client';

import { useState, useMemo } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Archive, Upload, FileText, CheckCircle, AlertTriangle, Clock, Download, Search } from 'lucide-react';

interface DataDoc {
  id: string;
  title: string;
  category: string;
  status: 'Draft' | 'In Review' | 'Approved Internal' | 'Approved External' | 'Archived';
  owner: string;
  version: string;
  last_updated: string;
  approved_internal: boolean;
  approved_external: boolean;
  linked_prospects: string[];
  notes: string;
}

const MOCK_DOCUMENTS: DataDoc[] = [
  { id: 'doc-01', title: 'TBP Capital Advisory — Protocol Overview', category: 'Governance', status: 'Approved Internal', owner: 'TBP Leadership', version: 'v2.1', last_updated: '2026-06-20', approved_internal: true, approved_external: false, linked_prospects: [], notes: 'Master governance document for protocol establishment round.' },
  { id: 'doc-02', title: 'Neutral Trade Corridor — White Paper', category: 'Research', status: 'Approved External', owner: 'Global Strategist', version: 'v3.0', last_updated: '2026-06-15', approved_internal: true, approved_external: true, linked_prospects: [], notes: 'Public-facing white paper on neutral trade infrastructure.' },
  { id: 'doc-03', title: 'Family Office Discovery Methodology', category: 'Operations', status: 'Approved Internal', owner: 'Capital Advisory Lead', version: 'v1.2', last_updated: '2026-06-10', approved_internal: true, approved_external: false, linked_prospects: [], notes: 'Internal SOP for prospect discovery and profiling.' },
  { id: 'doc-04', title: 'Governance Language Framework v2', category: 'Governance', status: 'In Review', owner: 'Irene', version: 'v1.8', last_updated: '2026-06-22', approved_internal: false, approved_external: false, linked_prospects: [], notes: 'Updated flagged phrase list with new regulatory guidance.' },
  { id: 'doc-05', title: 'Briefing Pack Template', category: 'Templates', status: 'Approved Internal', owner: 'AI / Data Intern', version: 'v2.0', last_updated: '2026-06-18', approved_internal: true, approved_external: false, linked_prospects: [], notes: 'Standard template for all briefing packs.' },
  { id: 'doc-06', title: 'Prospect Scoring Model Documentation', category: 'Methodology', status: 'Draft', owner: 'Tharushi', version: 'v0.4', last_updated: '2026-06-25', approved_internal: false, approved_external: false, linked_prospects: [], notes: 'Technical documentation for 100-point scoring model.' },
  { id: 'doc-07', title: 'TBP Corridor Summary — Internal Deck', category: 'Presentations', status: 'Approved Internal', owner: 'TBP Leadership', version: 'v1.0', last_updated: '2026-06-12', approved_internal: true, approved_external: false, linked_prospects: [], notes: 'Internal presentation on all 10 TBP corridors.' },
  { id: 'doc-08', title: 'Data Room Access Protocol', category: 'Governance', status: 'Archived', owner: 'Capital Advisory Lead', version: 'v1.0', last_updated: '2026-05-30', approved_internal: true, approved_external: false, linked_prospects: [], notes: 'Superseded by v2.0.' },
];

const CATEGORIES = ['All', ...Array.from(new Set(MOCK_DOCUMENTS.map(d => d.category)))];

const STATUS_COLORS: Record<string, string> = {
  Draft: 'bg-gray-500/10 text-gray-400',
  'In Review': 'bg-yellow-500/10 text-yellow-400',
  'Approved Internal': 'bg-blue-500/10 text-blue-400',
  'Approved External': 'bg-green-500/10 text-green-400',
  Archived: 'bg-red-500/10 text-red-400',
};

export default function DataRoom() {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    let list = MOCK_DOCUMENTS;
    if (category !== 'All') list = list.filter(d => d.category === category);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(d => d.title.toLowerCase().includes(q) || d.owner.toLowerCase().includes(q));
    }
    return list;
  }, [category, search]);

  return (
    <DashboardLayout title="Data Room / Documents" subtitle={`${MOCK_DOCUMENTS.length} documents · ${MOCK_DOCUMENTS.filter(d => d.approved_external).length} externally approved`}>
      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#3A4A6B]" />
          <input type="text" placeholder="Search documents..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full bg-[#0D1628] border border-[#1E2D4A] rounded-lg pl-9 pr-3 py-2 text-xs text-[#F8F9FB] placeholder-[#3A4A6B] focus:outline-none focus:border-[#C9A44C]/50" />
        </div>
        <div className="flex items-center gap-2">
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setCategory(c)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-medium border transition-colors ${
                category === c ? 'bg-gold-500/15 border-gold-500/30 text-gold-400' : 'bg-[#0D1628] border-[#1E2D4A] text-[#8492AB] hover:border-[#C9A44C]/30'
              }`}>{c}</button>
          ))}
        </div>
        <button className="flex items-center gap-2 ml-auto px-4 py-2 bg-gold-500/15 border border-gold-500/30 rounded-lg text-xs font-medium text-gold-400 hover:bg-gold-500/20 transition-colors">
          <Upload size={14} /> Upload Document
        </button>
      </div>

      {/* Table */}
      <div className="tbp-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="tbp-table">
            <thead>
              <tr>
                <th>Document</th>
                <th>Category</th>
                <th>Status</th>
                <th>Version</th>
                <th>Owner</th>
                <th>Updated</th>
                <th>Approvals</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(doc => (
                <tr key={doc.id}>
                  <td>
                    <div className="flex items-center gap-2">
                      <FileText size={13} className="text-[#8492AB] shrink-0" />
                      <span className="text-xs font-medium text-[#F8F9FB]">{doc.title}</span>
                    </div>
                  </td>
                  <td><span className="text-[11px] text-[#8492AB]">{doc.category}</span></td>
                  <td>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${STATUS_COLORS[doc.status]}`}>
                      {doc.status}
                    </span>
                  </td>
                  <td className="text-[11px] text-[#8492AB]">{doc.version}</td>
                  <td className="text-[11px] text-[#8492AB]">{doc.owner}</td>
                  <td className="text-[11px] text-[#8492AB]">{doc.last_updated}</td>
                  <td>
                    <div className="flex items-center gap-1.5">
                    <span title={doc.approved_internal ? 'Internal approved' : 'Pending internal'}>
                      {doc.approved_internal ? <CheckCircle size={12} className="text-green-400" /> : <Clock size={12} className="text-yellow-400" />}
                    </span>
                    {doc.approved_external ? <span title="External approved"><CheckCircle size={12} className="text-green-400" /></span> : doc.approved_internal ? <span title="Pending external"><AlertTriangle size={12} className="text-yellow-400" /></span> : null}
                    </div>
                  </td>
                  <td><button className="text-[#8492AB] hover:text-gold-400"><Download size={13} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upload placeholder */}
      <div className="tbp-card p-8 mt-4 text-center border-dashed border-[#1E2D4A]">
        <Upload size={24} className="text-[#3A4A6B] mx-auto mb-2" />
        <p className="text-xs text-[#8492AB]">Upload a document — drag & drop or click to browse</p>
        <p className="text-[10px] text-[#3A4A6B] mt-1">PDF, DOCX, XLSX up to 25MB (placeholder — real upload in production)</p>
      </div>
    </DashboardLayout>
  );
}
