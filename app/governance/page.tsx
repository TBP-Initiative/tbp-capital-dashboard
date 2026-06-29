'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { checkGovernanceLanguage, APPROVED_PHRASES, rewriteWithApprovedLanguage } from '@/lib/ai/governance';
import type { GovernanceCheckResult } from '@/types';
import { Shield, AlertTriangle, CheckCircle, Copy, RefreshCw, XCircle } from 'lucide-react';

const GOVERNANCE_SAMPLE = `Dear [Name],

We are pleased to present you with an exclusive investment opportunity that guarantees strong returns and risk-free participation in our infrastructure fund. As a selected partner, you will receive guaranteed allocation and exclusive investment rights with assured exit within 5 years.

This opportunity provides guaranteed yield with no-risk passive income. We are offering access fee of $X for priority entitlement.

Please invest now to secure your guaranteed returns.`;

export default function GovernanceChecker() {
  const [text, setText] = useState('');
  const [result, setResult] = useState<GovernanceCheckResult | null>(null);
  const [showSample, setShowSample] = useState(false);

  const handleCheck = () => {
    if (!text.trim()) return;
    setResult(checkGovernanceLanguage(text));
  };

  const handleRewrite = () => {
    setText(rewriteWithApprovedLanguage(text));
    setResult(null);
  };

  const loadSample = () => {
    setText(GOVERNANCE_SAMPLE);
    setResult(null);
    setShowSample(true);
  };

  const STATUS_ICONS = {
    Safe: CheckCircle,
    'Needs Review': AlertTriangle,
    Blocked: XCircle,
  };

  const STATUS_COLORS = {
    Safe: 'text-green-400 bg-green-500/10 border-green-500/20',
    'Needs Review': 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
    Blocked: 'text-red-400 bg-red-500/10 border-red-500/20',
  };

  const StatusIcon = result ? STATUS_ICONS[result.approval_status] : Shield;

  return (
    <DashboardLayout title="Governance Language Checker" subtitle="Ensure all outreach language complies with TBP governance framework">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Input */}
        <div className="lg:col-span-2 space-y-4">
          <div className="tbp-card p-5">
            <div className="flex items-center justify-between mb-3">
              <label className="text-xs font-semibold text-[#F8F9FB]">Draft Text</label>
              <button onClick={loadSample} className="text-[10px] text-[#8492AB] hover:text-gold-400 underline">
                Load sample text
              </button>
            </div>
            <textarea
              value={text}
              onChange={e => { setText(e.target.value); setResult(null); }}
              placeholder="Paste your draft outreach text here for governance review..."
              rows={12}
              className="w-full bg-[#080C18] border border-[#1E2D4A] rounded-lg px-4 py-3 text-xs text-[#F8F9FB] placeholder-[#3A4A6B] focus:outline-none focus:border-[#C9A44C]/50 resize-y font-mono leading-relaxed"
            />
            <div className="flex items-center gap-3 mt-4">
              <button
                onClick={handleCheck}
                disabled={!text.trim()}
                className="flex items-center gap-2 px-5 py-2 bg-gold-500/15 border border-gold-500/30 rounded-lg text-xs font-medium text-gold-400 hover:bg-gold-500/20 transition-colors disabled:opacity-50"
              >
                <Shield size={14} /> Check Language
              </button>
              <button
                onClick={handleRewrite}
                disabled={!text.trim()}
                className="flex items-center gap-2 px-4 py-2 border border-[#1E2D4A] rounded-lg text-xs text-[#8492AB] hover:text-[#F8F9FB] transition-colors disabled:opacity-50"
              >
                <RefreshCw size={14} /> Auto-Rewrite
              </button>
              <span className="text-[10px] text-[#3A4A6B] ml-auto">{text.length} characters</span>
            </div>
          </div>

          {/* Results */}
          {result && (
            <div className="space-y-4">
              {/* Status */}
              <div className={`tbp-card p-5 border ${result.approval_status === 'Blocked' ? 'border-red-500/20' : result.approval_status === 'Needs Review' ? 'border-yellow-500/20' : 'border-green-500/20'}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <StatusIcon size={20} className={result.approval_status === 'Safe' ? 'text-green-400' : result.approval_status === 'Needs Review' ? 'text-yellow-400' : 'text-red-400'} />
                    <div>
                      <p className="text-sm font-semibold text-[#F8F9FB]">
                        {result.approval_status === 'Safe' ? 'Governance Safe' : result.approval_status === 'Needs Review' ? 'Needs Review' : 'Blocked'}
                      </p>
                      <p className="text-xs text-[#8492AB]">{result.summary}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-2xl font-bold ${result.approval_status === 'Safe' ? 'text-green-400' : result.approval_status === 'Needs Review' ? 'text-yellow-400' : 'text-red-400'}`}>
                      {result.risk_score}
                    </div>
                    <p className="text-[10px] text-[#8492AB]">Risk Score</p>
                  </div>
                </div>

                {/* Risk dial visual */}
                <div className="mt-4 score-bar-track h-2">
                  <div
                    className="score-bar-fill h-2 rounded-full"
                    style={{
                      width: `${result.risk_score}%`,
                      backgroundColor: result.risk_score >= 50 ? '#EF4444' : result.risk_score >= 20 ? '#F59E0B' : '#22C55E',
                    }}
                  />
                </div>
              </div>

              {/* Flagged Phrases */}
              {result.flagged_phrases.length > 0 && (
                <div className="tbp-card p-5">
                  <h3 className="text-xs font-semibold text-[#F8F9FB] mb-3">Flagged Phrases ({result.flagged_phrases.length})</h3>
                  <div className="space-y-2">
                    {result.flagged_phrases.map((fp, i) => (
                      <div key={i} className="bg-[#080C18] rounded-lg p-3 border border-[#1E2D4A]">
                        <div className="flex items-start justify-between mb-1">
                          <span className="text-xs font-mono text-[#F8F9FB] bg-red-500/10 px-1.5 py-0.5 rounded">"{fp.phrase}"</span>
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                            fp.risk_level === 'High' ? 'bg-red-500/10 text-red-400' :
                            fp.risk_level === 'Medium' ? 'bg-yellow-500/10 text-yellow-400' :
                            'bg-blue-500/10 text-blue-400'
                          }`}>{fp.risk_level}</span>
                        </div>
                        <p className="text-[10px] text-[#8492AB] mt-1">{fp.reason}</p>
                        <p className="text-[10px] text-green-400 mt-1">Suggested: <span className="italic">{fp.safer_alternative}</span></p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Required Disclaimer */}
              <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-4">
                <p className="text-[10px] text-yellow-400 uppercase tracking-wider mb-1.5">Required Disclaimer</p>
                <p className="text-xs text-yellow-200/70 leading-relaxed">{result.recommended_disclaimer}</p>
                <button
                  onClick={() => navigator.clipboard.writeText(result.recommended_disclaimer)}
                  className="flex items-center gap-1 mt-2 text-[10px] text-[#8492AB] hover:text-gold-400"
                ><Copy size={10} /> Copy disclaimer</button>
              </div>
            </div>
          )}
        </div>

        {/* Right: Approved Phrases */}
        <div className="space-y-4">
          <div className="tbp-card p-5">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle size={14} className="text-green-400" />
              <h3 className="text-xs font-semibold text-[#F8F9FB]">Approved Phrases</h3>
            </div>
            <div className="space-y-2">
              {APPROVED_PHRASES.map((phrase, i) => (
                <div
                  key={i}
                  className="bg-[#0D1628] rounded-lg px-3 py-2 text-xs text-[#8492AB] cursor-pointer hover:bg-[#111D36] hover:text-[#F8F9FB] transition-colors"
                  onClick={() => setText(prev => prev + (prev ? '\n\n' : '') + phrase)}
                >
                  {phrase}
                </div>
              ))}
            </div>
          </div>
          <div className="tbp-card p-5">
            <h3 className="text-xs font-semibold text-[#F8F9FB] mb-2">Governance Reminders</h3>
            <ul className="space-y-1.5 text-[10px] text-[#8492AB]">
              <li>• Never use flagged language</li>
              <li>• Always include required disclaimer</li>
              <li>• All outreach requires TBP Leadership approval</li>
              <li>• Source data from public info only</li>
              <li>• This is an internal intelligence tool</li>
            </ul>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
