'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Search, List, Star, Map, Network, FileText,
  GitBranch, Archive, Shield, Bot, CheckSquare, Settings,
  ChevronRight, Bell, User
} from 'lucide-react';

const NAV_ITEMS = [
  { href: '/dashboard',           label: 'Executive Overview',       icon: LayoutDashboard },
  { href: '/discovery',           label: 'Global Prospect Discovery', icon: Search },
  { href: '/prospects',           label: 'Prospect Longlist',         icon: List },
  { href: '/shortlist',           label: 'Scored Shortlist',          icon: Star },
  { href: '/regional-mapping',    label: 'Regional Mapping',          icon: Map },
  { href: '/corridor-matching',   label: 'Corridor Matching',         icon: Network },
  { href: '/briefing-packs',      label: 'Briefing Pack Generator',   icon: FileText },
  { href: '/pipeline',            label: 'Pipeline Tracker',          icon: GitBranch },
  { href: '/documents',           label: 'Data Room / Documents',     icon: Archive },
  { href: '/governance',          label: 'Governance Language Checker',icon: Shield },
  { href: '/agents',              label: 'AI Agents',                  icon: Bot },
  { href: '/tasks',               label: 'Task Board',                 icon: CheckSquare },
  { href: '/settings',            label: 'Settings',                   icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 min-h-screen bg-[#080C18] border-r border-[#1E2D4A] flex flex-col shrink-0">
      {/* Logo / Brand */}
      <div className="px-5 pt-6 pb-5 border-b border-[#1E2D4A]">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-8 h-8 rounded bg-gold-gradient flex items-center justify-center shrink-0">
            <span className="text-navy-900 font-bold text-xs">TBP</span>
          </div>
          <div className="overflow-hidden">
            <p className="text-[#F8F9FB] font-semibold text-sm leading-tight truncate">TBP Capital Advisory</p>
            <p className="text-[#8492AB] text-[10px] truncate">Family Office Intelligence</p>
          </div>
        </div>
        <div className="mt-3 px-2 py-1.5 bg-[#0D1628] border border-[#C9A44C]/20 rounded text-[10px] text-[#C9A44C] text-center font-medium tracking-wider uppercase">
          Protocol Establishment Round
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto space-y-0.5">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href || (href !== '/dashboard' && pathname.startsWith(href));
          return (
            <Link key={href} href={href}>
              <div className={`nav-item ${isActive ? 'active' : ''}`}>
                <Icon size={15} className="shrink-0" />
                <span className="flex-1 leading-snug">{label}</span>
                {isActive && <ChevronRight size={12} className="text-[#C9A44C] shrink-0" />}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Footer user info */}
      <div className="px-3 py-4 border-t border-[#1E2D4A]">
        <div className="flex items-center gap-3 px-2 py-2 rounded-md hover:bg-[#111D36] cursor-pointer">
          <div className="w-7 h-7 rounded-full bg-gold-500/30 border border-gold-500/50 flex items-center justify-center shrink-0">
            <User size={13} className="text-gold-400" />
          </div>
          <div className="overflow-hidden flex-1 min-w-0">
            <p className="text-[#F8F9FB] text-xs font-medium truncate">TBP Leadership</p>
            <p className="text-[#8492AB] text-[10px] truncate">Capital Advisory Lead</p>
          </div>
          <Bell size={13} className="text-[#8492AB] shrink-0" />
        </div>
        <p className="text-[#3A4A6B] text-[9px] text-center mt-3 leading-tight">
          Internal use only · For discussion purposes
        </p>
      </div>
    </aside>
  );
}
