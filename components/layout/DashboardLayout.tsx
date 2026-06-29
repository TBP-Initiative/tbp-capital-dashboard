'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from './Sidebar';
import { createClient } from '@/lib/supabase/client';
import { Bell, Search, LogOut, User } from 'lucide-react';
import { useToast } from '@/components/ui/Toast';
import type { User as SupabaseUser } from '@supabase/supabase-js';

interface DashboardLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}

export default function DashboardLayout({ children, title, subtitle, actions }: DashboardLayoutProps) {
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => setUser(data.user ?? null));
  }, []);

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    toast('info', 'Signed out');
    router.push('/login');
    router.refresh();
  };

  return (
    <div className="flex min-h-screen bg-[#080C18]">
      <Sidebar />
      <main className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="sticky top-0 z-20 bg-[#080C18]/95 backdrop-blur border-b border-[#1E2D4A] px-6 py-3 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-display font-semibold text-[#F8F9FB] leading-tight">{title}</h1>
            {subtitle && <p className="text-xs text-[#8492AB] mt-0.5">{subtitle}</p>}
          </div>
          <div className="flex items-center gap-3">
            {actions}
            <button className="p-2 rounded-md hover:bg-[#111D36] text-[#8492AB] hover:text-[#F8F9FB] transition-colors">
              <Search size={16} />
            </button>
            <button className="relative p-2 rounded-md hover:bg-[#111D36] text-[#8492AB] hover:text-[#F8F9FB] transition-colors">
              <Bell size={16} />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-gold-500 rounded-full" />
            </button>
            <div className="h-5 w-px bg-[#1E2D4A]" />
            {user && (
              <div className="flex items-center gap-2">
                <div className="hidden md:flex items-center gap-1.5 text-[10px] text-[#8492AB]">
                  <User size={10} />
                  <span>{user.email?.split('@')[0]}</span>
                </div>
                <button onClick={handleLogout} className="p-1.5 rounded-md hover:bg-[#111D36] text-[#8492AB] hover:text-red-400 transition-colors" title="Sign out">
                  <LogOut size={14} />
                </button>
              </div>
            )}
            <div className="text-xs text-[#8492AB]">
              <span className="text-[#C9A44C] font-medium">INTERNAL</span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <div className="flex-1 p-6 overflow-auto">
          {children}
        </div>

        {/* Footer disclaimer */}
        <footer className="px-6 py-3 border-t border-[#1E2D4A] text-[10px] text-[#3A4A6B] text-center">
          TBP Capital Advisory & Coordination Office — Internal Intelligence Platform — For discussion, onboarding and strategic coordination purposes only.
          Participation does not guarantee future project allocation, returns, liquidity, exclusivity or control rights.
        </footer>
      </main>
    </div>
  );
}
