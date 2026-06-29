'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { Shield, Mail, Lock, Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const supabase = createClient();
    const { error: authError } = mode === 'login'
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${location.origin}/auth/callback` } });
    if (authError) {
      setError(authError.message);
      setLoading(false);
    } else {
      router.push('/dashboard');
      router.refresh();
    }
  };

  return (
    <div className="min-h-screen bg-[#080C18] flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-gold-500/15 border border-gold-500/30 flex items-center justify-center mx-auto mb-4">
            <Shield size={24} className="text-gold-400" />
          </div>
          <h1 className="text-lg font-display font-semibold text-[#F8F9FB]">TBP Capital Advisory</h1>
          <p className="text-xs text-[#8492AB] mt-1">Family Office Intelligence Engine</p>
        </div>

        <form onSubmit={handleSubmit} className="tbp-card p-6 space-y-4">
          <div>
            <label className="text-[10px] text-[#8492AB] uppercase tracking-wider mb-1.5 block">Email</label>
            <div className="relative">
              <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#3A4A6B]" />
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="you@example.com"
                className="w-full bg-[#0D1628] border border-[#1E2D4A] rounded-lg pl-9 pr-3 py-2 text-xs text-[#F8F9FB] placeholder-[#3A4A6B] focus:outline-none focus:border-[#C9A44C]/50" />
            </div>
          </div>
          <div>
            <label className="text-[10px] text-[#8492AB] uppercase tracking-wider mb-1.5 block">Password</label>
            <div className="relative">
              <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#3A4A6B]" />
              <input type={showPw ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} required placeholder="••••••••"
                className="w-full bg-[#0D1628] border border-[#1E2D4A] rounded-lg pl-9 pr-9 py-2 text-xs text-[#F8F9FB] placeholder-[#3A4A6B] focus:outline-none focus:border-[#C9A44C]/50" />
              <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#3A4A6B] hover:text-[#8492AB]">
                {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>

          {error && <p className="text-xs text-red-400 bg-red-500/10 rounded-lg px-3 py-2">{error}</p>}

          <button type="submit" disabled={loading}
            className="w-full py-2.5 bg-gold-500/15 border border-gold-500/30 rounded-lg text-xs font-medium text-gold-400 hover:bg-gold-500/20 transition-colors disabled:opacity-50">
            {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>

          <p className="text-[10px] text-[#3A4A6B] text-center">
            {mode === 'login' ? (
              <>No account? <button type="button" onClick={() => { setMode('signup'); setError(''); }} className="text-gold-400 hover:underline">Sign up</button></>
            ) : (
              <>Already have an account? <button type="button" onClick={() => { setMode('login'); setError(''); }} className="text-gold-400 hover:underline">Sign in</button></>
            )}
          </p>
        </form>

        <p className="text-[9px] text-[#3A4A6B] text-center mt-6">
          TBP Capital Advisory & Coordination Office — Internal platform. Authorized access only.
        </p>
      </div>
    </div>
  );
}
