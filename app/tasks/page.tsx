'use client';

import { useState, useMemo } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { CheckSquare, Plus, User, Calendar, AlertCircle, ArrowUp, ArrowDown } from 'lucide-react';

interface TaskItem {
  id: string;
  title: string;
  description: string;
  assigned_to: string;
  status: 'To Do' | 'In Progress' | 'Under Review' | 'Done';
  priority: 'High' | 'Medium' | 'Low';
  due_date: string;
  linked_prospect?: string;
}

const MOCK_TASKS: TaskItem[] = [
  { id: 't-01', title: 'Prepare briefing pack — NY Private Capital Group A', description: 'Complete draft briefing pack for mock-001 with governance-approved language.', assigned_to: 'Irene', status: 'In Progress', priority: 'High', due_date: '2026-07-05', linked_prospect: 'NY Private Capital Group A' },
  { id: 't-02', title: 'Seek warm introduction — London Canary Wharf FO', description: 'Identify mutual connections for warm introduction to UK-based family office.', assigned_to: 'Irene', status: 'To Do', priority: 'High', due_date: '2026-07-10', linked_prospect: 'London Canary Wharf FO' },
  { id: 't-03', title: 'Review corridor match scores — Middle East prospects', description: 'Audit corridor matching for all Middle East & Gulf prospects.', assigned_to: 'Tharushi', status: 'To Do', priority: 'Medium', due_date: '2026-07-08' },
  { id: 't-04', title: 'Draft governance language update v2', description: 'Update flagged phrase list with new regulatory guidance from compliance.', assigned_to: 'Tharushi', status: 'In Progress', priority: 'Medium', due_date: '2026-07-03' },
  { id: 't-05', title: 'Score remaining prospects — batch 2', description: 'Run scoring engine on all prospects scored < 65.', assigned_to: 'AI / Data Intern', status: 'Done', priority: 'Low', due_date: '2026-06-30' },
  { id: 't-06', title: 'Schedule meeting — Southeast Asia corridor discussion', description: 'Coordinate with Global Strategist on Indonesia corridor outreach.', assigned_to: 'Global Strategist', status: 'To Do', priority: 'High', due_date: '2026-07-12' },
  { id: 't-07', title: 'Verify source quality — Central Asia prospects', description: 'Cross-reference public sources for all Central Asia prospects.', assigned_to: 'AI / Data Intern', status: 'Under Review', priority: 'Medium', due_date: '2026-07-02' },
  { id: 't-08', title: 'Finalize protocol establishment round document', description: 'Complete the master governance document for the founding circle.', assigned_to: 'TBP Leadership', status: 'In Progress', priority: 'High', due_date: '2026-07-01' },
];

const PRIORITY_COLORS: Record<string, string> = {
  High: 'bg-red-500/10 text-red-400 border-red-500/20',
  Medium: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  Low: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
};

const COLUMNS: TaskItem['status'][] = ['To Do', 'In Progress', 'Under Review', 'Done'];

export default function TaskBoard() {
  const [filterUser, setFilterUser] = useState('All');
  const [filterPriority, setFilterPriority] = useState('All');

  const users = useMemo(() => ['All', ...Array.from(new Set(MOCK_TASKS.map(t => t.assigned_to)))], []);

  const filtered = useMemo(() => {
    let list = MOCK_TASKS;
    if (filterUser !== 'All') list = list.filter(t => t.assigned_to === filterUser);
    if (filterPriority !== 'All') list = list.filter(t => t.priority === filterPriority);
    return list;
  }, [filterUser, filterPriority]);

  return (
    <DashboardLayout title="Task Board" subtitle={`${MOCK_TASKS.length} total · ${MOCK_TASKS.filter(t => t.status === 'To Do').length} to do · ${MOCK_TASKS.filter(t => t.status === 'Done').length} done`}>
      {/* Filters */}
      <div className="flex items-center gap-3 mb-5">
        <div className="flex items-center gap-2">
          <User size={13} className="text-[#8492AB]" />
          <select value={filterUser} onChange={e => setFilterUser(e.target.value)}
            className="bg-[#0D1628] border border-[#1E2D4A] rounded-lg px-2.5 py-2 text-[11px] text-[#F8F9FB] focus:outline-none focus:border-[#C9A44C]/50">
            {users.map(u => <option key={u} value={u}>{u === 'All' ? 'All Assignees' : u}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-2">
          <AlertCircle size={13} className="text-[#8492AB]" />
          <select value={filterPriority} onChange={e => setFilterPriority(e.target.value)}
            className="bg-[#0D1628] border border-[#1E2D4A] rounded-lg px-2.5 py-2 text-[11px] text-[#F8F9FB] focus:outline-none focus:border-[#C9A44C]/50">
            {['All', 'High', 'Medium', 'Low'].map(p => <option key={p} value={p}>{p === 'All' ? 'All Priorities' : p}</option>)}
          </select>
        </div>
        <button className="flex items-center gap-2 ml-auto px-4 py-2 bg-gold-500/15 border border-gold-500/30 rounded-lg text-xs font-medium text-gold-400 hover:bg-gold-500/20 transition-colors">
          <Plus size={14} /> New Task
        </button>
      </div>

      {/* Kanban Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {COLUMNS.map(status => {
          const tasks = filtered.filter(t => t.status === status);
          return (
            <div key={status} className="bg-[#0D1628] rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xs font-semibold text-[#F8F9FB]">{status}</h3>
                <span className="text-[10px] text-[#8492AB] bg-[#1E2D4A] px-2 py-0.5 rounded-full">{tasks.length}</span>
              </div>
              <div className="space-y-3">
                {tasks.length === 0 ? (
                  <p className="text-[10px] text-[#3A4A6B] text-center py-4">No tasks</p>
                ) : (
                  tasks.map(task => (
                    <div key={task.id} className="bg-[#080C18] rounded-lg p-3 border border-[#1E2D4A]">
                      <div className="flex items-start justify-between mb-2">
                        <span className={`text-[9px] px-1.5 py-0.5 rounded border font-medium ${PRIORITY_COLORS[task.priority]}`}>
                          {task.priority}
                        </span>
                        {task.linked_prospect && <span className="text-[9px] text-[#3A4A6B] truncate max-w-[100px]">{task.linked_prospect}</span>}
                      </div>
                      <p className="text-xs font-medium text-[#F8F9FB] mb-1">{task.title}</p>
                      <p className="text-[10px] text-[#8492AB] line-clamp-2 mb-2">{task.description}</p>
                      <div className="flex items-center justify-between text-[9px] text-[#3A4A6B]">
                        <span className="flex items-center gap-1"><User size={9} />{task.assigned_to}</span>
                        <span className="flex items-center gap-1"><Calendar size={9} />{task.due_date}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </DashboardLayout>
  );
}
