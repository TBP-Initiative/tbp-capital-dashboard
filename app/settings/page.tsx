'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Settings as SettingsIcon, User, Key, Shield, Globe, CheckCircle, XCircle, AlertTriangle, ChevronRight } from 'lucide-react';

interface ApiKeyStatus {
  name: string;
  key: string;
  connected: boolean;
  provider: string;
}

const API_KEYS: ApiKeyStatus[] = [
  { name: 'Tavily Search API', key: 'TAVILY_API_KEY', connected: false, provider: 'tavily.com' },
  { name: 'Brave Search API', key: 'BRAVE_SEARCH_API_KEY', connected: false, provider: 'api.search.brave.com' },
  { name: 'SerpAPI', key: 'SERPAPI_KEY', connected: false, provider: 'serpapi.com' },
  { name: 'OpenAI API', key: 'OPENAI_API_KEY', connected: false, provider: 'openai.com' },
];

const TEAM_MEMBERS = [
  { name: 'Irene', role: 'Capital Advisory Lead', region: 'North America', email: 'irene@tbpcapitaladvisory.com' },
  { name: 'Tharushi', role: 'AI / Data Intern', region: 'Southeast Asia', email: 'tharushi@tbpcapitaladvisory.com' },
  { name: 'Global Strategist', role: 'Global Strategist', region: 'Global', email: 'strategist@tbpcapitaladvisory.com' },
  { name: 'TBP Leadership', role: 'TBP Leadership', region: 'Global', email: 'leadership@tbpcapitaladvisory.com' },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<'profile' | 'api' | 'team' | 'governance'>('profile');

  const TABS = [
    { id: 'profile' as const, label: 'Profile', icon: User },
    { id: 'api' as const, label: 'API Keys', icon: Key },
    { id: 'team' as const, label: 'Team', icon: Shield },
    { id: 'governance' as const, label: 'Governance', icon: Globe },
  ];

  return (
    <DashboardLayout title="Settings" subtitle="User profile, API connections, and governance preferences">
      {/* Tabs */}
      <div className="flex border-b border-[#1E2D4A] mb-6">
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-medium border-b-2 transition-colors ${
              activeTab === tab.id
                ? 'border-gold-500 text-gold-400'
                : 'border-transparent text-[#8492AB] hover:text-[#F8F9FB]'
            }`}
          >
            <tab.icon size={14} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Profile Tab */}
      {activeTab === 'profile' && (
        <div className="max-w-2xl space-y-5">
          <div className="tbp-card p-6">
            <h3 className="text-sm font-semibold text-[#F8F9FB] mb-4">User Profile</h3>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-full bg-gold-500/20 border border-gold-500/30 flex items-center justify-center">
                <User size={24} className="text-gold-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#F8F9FB]">TBP Leadership</p>
                <p className="text-xs text-[#8492AB]">Capital Advisory Lead</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Full Name', value: 'TBP Leadership' },
                { label: 'Email', value: 'leadership@tbpcapitaladvisory.com' },
                { label: 'Role', value: 'Capital Advisory Lead' },
                { label: 'Region', value: 'Global' },
                { label: 'Timezone', value: 'UTC / Local' },
                { label: 'Member Since', value: 'June 2026' },
              ].map(field => (
                <div key={field.label}>
                  <p className="text-[10px] text-[#8492AB] uppercase tracking-wider mb-1">{field.label}</p>
                  <p className="text-xs text-[#F8F9FB]">{field.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* API Keys Tab */}
      {activeTab === 'api' && (
        <div className="max-w-2xl space-y-4">
          {API_KEYS.map(api => (
            <div key={api.key} className="tbp-card p-5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-[#F8F9FB]">{api.name}</h3>
                  <p className="text-[10px] text-[#8492AB]">Environment variable: {api.key}</p>
                </div>
                <div className="flex items-center gap-3">
                  {api.connected ? (
                    <span className="flex items-center gap-1 text-[11px] text-green-400"><CheckCircle size={12} /> Connected</span>
                  ) : (
                    <span className="flex items-center gap-1 text-[11px] text-red-400"><XCircle size={12} /> Not connected</span>
                  )}
                  <button className="px-3 py-1.5 bg-gold-500/15 border border-gold-500/30 rounded text-[10px] font-medium text-gold-400 hover:bg-gold-500/20">
                    Configure
                  </button>
                </div>
              </div>
              <p className="text-[10px] text-[#3A4A6B] mt-2">Provider: {api.provider}</p>
            </div>
          ))}
          <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-4">
            <div className="flex items-start gap-2">
              <AlertTriangle size={14} className="text-yellow-400 shrink-0 mt-0.5" />
              <p className="text-xs text-yellow-200/70">All AI agents are currently running in <strong>Mock Mode</strong>. Connect API keys to enable live search and AI-powered generation.</p>
            </div>
          </div>
        </div>
      )}

      {/* Team Tab */}
      {activeTab === 'team' && (
        <div className="max-w-2xl space-y-4">
          {TEAM_MEMBERS.map(member => (
            <div key={member.name} className="tbp-card p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#1E2D4A] flex items-center justify-center">
                  <User size={14} className="text-[#8492AB]" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#F8F9FB]">{member.name}</p>
                  <p className="text-[10px] text-[#8492AB]">{member.role} · {member.region}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-[#3A4A6B]">{member.email}</span>
                <ChevronRight size={14} className="text-[#3A4A6B]" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Governance Tab */}
      {activeTab === 'governance' && (
        <div className="max-w-2xl space-y-5">
          <div className="tbp-card p-5">
            <h3 className="text-sm font-semibold text-[#F8F9FB] mb-3">Governance Preferences</h3>
            <div className="space-y-3">
              {[
                { label: 'Require approval for external communications', enabled: true },
                { label: 'Auto-check governance language on all drafts', enabled: true },
                { label: 'Include disclaimer on all external documents', enabled: true },
                { label: 'Log all governance checks to audit trail', enabled: true },
                { label: 'Notify TBP Leadership on high-risk flags', enabled: false },
              ].map((pref, i) => (
                <div key={i} className="flex items-center justify-between py-2">
                  <span className="text-xs text-[#F8F9FB]">{pref.label}</span>
                  <div className={`w-9 h-5 rounded-full transition-colors ${pref.enabled ? 'bg-gold-500' : 'bg-[#1E2D4A]'} relative cursor-pointer`}>
                    <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${pref.enabled ? 'left-4.5' : 'left-0.5'}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="tbp-card p-5">
            <h3 className="text-sm font-semibold text-[#F8F9FB] mb-3">Role Management</h3>
            <div className="overflow-x-auto">
              <table className="tbp-table">
                <thead>
                  <tr>
                    <th>Role</th>
                    <th>Can Approve</th>
                    <th>Can Edit</th>
                    <th>Can View</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { role: 'TBP Leadership', approve: true, edit: true, view: true },
                    { role: 'Capital Advisory Lead', approve: true, edit: true, view: true },
                    { role: 'Global Strategist', approve: false, edit: true, view: true },
                    { role: 'AI / Data Intern', approve: false, edit: true, view: true },
                    { role: 'Reviewer', approve: false, edit: false, view: true },
                    { role: 'Read-only Adviser', approve: false, edit: false, view: true },
                  ].map((r, i) => (
                    <tr key={i}>
                      <td className="text-xs text-[#F8F9FB]">{r.role}</td>
                      <td>{r.approve ? <CheckCircle size={12} className="text-green-400" /> : <XCircle size={12} className="text-red-400" />}</td>
                      <td>{r.edit ? <CheckCircle size={12} className="text-green-400" /> : <XCircle size={12} className="text-red-400" />}</td>
                      <td>{r.view ? <CheckCircle size={12} className="text-green-400" /> : <XCircle size={12} className="text-red-400" />}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
