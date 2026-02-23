import React, { useState, useMemo } from 'react';
import { useAppSelector } from '@/store/hooks';
import {
  ClipboardList, Search, CheckCircle, Calendar,
  ChevronDown, ChevronUp, AlertCircle, CircleDot, Circle, X
} from 'lucide-react';

/* ─── Types ──────────────────────────────────────────────────────────────── */
type TaskStatus = 'not-started' | 'ongoing' | 'completed';

interface Issue {
  id: string;
  title: string;
  description: string;
  raisedAt: string;
  resolved: boolean;
}

interface Task {
  id: string;
  title: string;
  description: string;
  project: string;
  assignedBy: string;
  priority: 'high' | 'medium' | 'low';
  status: TaskStatus;
  deadline: string;
  progress: number;
  issues: Issue[];
}

/* ─── Mock data ──────────────────────────────────────────────────────────── */
const initialTasks: Task[] = [
  {
    id: 't1', title: 'Review propulsion system docs', description: 'Go through all propulsion system documentation for PSLV C58 and validate technical accuracy.',
    project: 'PSLV C58', assignedBy: 'Dr. Ramesh Kumar', priority: 'high', status: 'ongoing', deadline: '2026-02-18', progress: 65,
    issues: [],
  },
  {
    id: 't2', title: 'Update avionics test report', description: 'Update the avionics integration test report with latest test results from Q1.',
    project: 'Gaganyaan Module Testing', assignedBy: 'Dr. Priya Sharma', priority: 'medium', status: 'not-started', deadline: '2026-02-22', progress: 0,
    issues: [],
  },
  {
    id: 't3', title: 'Compile structural analysis data', description: 'Collect and compile all structural stress test data for the stage-3 separation mechanism.',
    project: 'PSLV C58', assignedBy: 'Dr. Meera Iyer', priority: 'high', status: 'ongoing', deadline: '2026-02-10', progress: 40,
    issues: [{ id: 'i1', title: 'Missing test data from Lab-3', description: 'Lab-3 has not uploaded the stress test results for batch 4. Cannot proceed without it.', raisedAt: '2026-02-09', resolved: false }],
  },
  {
    id: 't4', title: 'Write NavIC signal processing summary', description: 'Summarize the signal processing pipeline changes for NavIC Phase-3 expansion.',
    project: 'NavIC Expansion Phase-3', assignedBy: 'Rajesh Yadav', priority: 'low', status: 'completed', deadline: '2026-02-05', progress: 100,
    issues: [],
  },
  {
    id: 't5', title: 'Prepare safety certification docs', description: 'Prepare all documentation required for the safety certification process.',
    project: 'Gaganyaan Module Testing', assignedBy: 'Dr. Vikram Shah', priority: 'medium', status: 'ongoing', deadline: '2026-02-25', progress: 30,
    issues: [],
  },
  {
    id: 't6', title: 'Validate engine specs spreadsheet', description: 'Cross-verify the engine specification spreadsheet against the latest design parameters.',
    project: 'PSLV C58', assignedBy: 'Eng. Rajesh Patel', priority: 'high', status: 'not-started', deadline: '2026-02-20', progress: 0,
    issues: [],
  },
  {
    id: 't7', title: 'Flight dynamics simulation review', description: 'Review the flight dynamics simulation output and validate trajectory calculations.',
    project: 'Chandrayaan-4 Rover', assignedBy: 'Dr. Anil Sharma', priority: 'medium', status: 'completed', deadline: '2026-01-30', progress: 100,
    issues: [],
  },
  {
    id: 't8', title: 'Integration test environment setup', description: 'Set up the integration testing environment for SSLV Mark II avionics subsystem.',
    project: 'SSLV Mark II', assignedBy: 'Vikram Patel', priority: 'low', status: 'ongoing', deadline: '2026-03-01', progress: 20,
    issues: [],
  },
];

/* ─── Config maps ─────────────────────────────────────────────────────────── */
const PRIORITY_CONFIG = {
  high: { label: 'High', dark: 'bg-red-500/15 text-red-400 border-red-500/30', light: 'bg-red-100 text-red-800 border-red-300', accent: 'border-l-red-500' },
  medium: { label: 'Medium', dark: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30', light: 'bg-amber-100 text-amber-800 border-amber-300', accent: 'border-l-amber-500' },
  low: { label: 'Low', dark: 'bg-green-500/15 text-green-400 border-green-500/30', light: 'bg-green-100 text-green-800 border-green-300', accent: 'border-l-emerald-500' },
};

const STATUS_OPTIONS: { value: TaskStatus; label: string; icon: typeof Circle; darkBg: string; lightBg: string }[] = [
  { value: 'not-started', label: 'Not Yet Started', icon: Circle, darkBg: 'bg-gray-500/15 border-gray-500/30 text-gray-400', lightBg: 'bg-slate-100 border-slate-300 text-slate-700' },
  { value: 'ongoing', label: 'Ongoing', icon: CircleDot, darkBg: 'bg-blue-500/15 border-blue-500/30 text-blue-400', lightBg: 'bg-blue-100 border-blue-300 text-blue-800' },
  { value: 'completed', label: 'Completed', icon: CheckCircle, darkBg: 'bg-green-500/15 border-green-500/30 text-green-400', lightBg: 'bg-green-100 border-green-300 text-green-800' },
];

/* ─── Component ──────────────────────────────────────────────────────────── */
const MyTasks: React.FC = () => {
  const { isDark } = useAppSelector((s) => s.theme);

  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [expandedTaskId, setExpandedTaskId] = useState<string | null>(null);
  const [issueModal, setIssueModal] = useState<string | null>(null);
  const [issueTitle, setIssueTitle] = useState('');
  const [issueDesc, setIssueDesc] = useState('');
  const [statusToast, setStatusToast] = useState<string | null>(null);

  /* ── Stats ────────────────────────────────────────────────────────────── */
  const stats = useMemo(() => ({
    total: tasks.length,
    ongoing: tasks.filter(t => t.status === 'ongoing').length,
    completed: tasks.filter(t => t.status === 'completed').length,
    notStarted: tasks.filter(t => t.status === 'not-started').length,
  }), [tasks]);

  /* ── Filtering ────────────────────────────────────────────────────────── */
  const filteredTasks = useMemo(() => {
    return tasks.filter(t => {
      const matchSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.project.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.assignedBy.toLowerCase().includes(searchQuery.toLowerCase());
      const matchStatus = statusFilter === 'all' || t.status === statusFilter;
      const matchPriority = priorityFilter === 'all' || t.priority === priorityFilter;
      return matchSearch && matchStatus && matchPriority;
    });
  }, [tasks, searchQuery, statusFilter, priorityFilter]);

  /* ── Handlers ─────────────────────────────────────────────────────────── */
  const handleStatusChange = (taskId: string, newStatus: TaskStatus) => {
    setTasks(prev => prev.map(t =>
      t.id === taskId ? { ...t, status: newStatus, progress: newStatus === 'completed' ? 100 : newStatus === 'not-started' ? 0 : t.progress } : t
    ));
    const label = STATUS_OPTIONS.find(s => s.value === newStatus)?.label || newStatus;
    setStatusToast(`Status updated to "${label}" — Lead has been notified`);
    setTimeout(() => setStatusToast(null), 3000);
  };

  const handleRaiseIssue = (taskId: string) => {
    if (!issueTitle.trim() || !issueDesc.trim()) return;
    const newIssue: Issue = { id: `i${Date.now()}`, title: issueTitle.trim(), description: issueDesc.trim(), raisedAt: new Date().toLocaleDateString(), resolved: false };
    setTasks(prev => prev.map(t =>
      t.id === taskId ? { ...t, issues: [...t.issues, newIssue] } : t
    ));
    setIssueTitle('');
    setIssueDesc('');
    setIssueModal(null);
    setStatusToast('Issue raised — Lead has been notified');
    setTimeout(() => setStatusToast(null), 3000);
  };

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className={`min-h-screen ${isDark ? 'bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950' : 'bg-gradient-to-br from-slate-50 via-indigo-50/30 to-blue-50/20'}`}>
      <div className="w-full px-6 py-8 sm:px-8 lg:px-10">

        {/* Header */}
        <div className="flex items-center gap-5 mb-10">
          <div className={`p-4 rounded-2xl ${isDark ? 'bg-indigo-500/10 border border-indigo-500/20' : 'bg-gradient-to-br from-indigo-100 to-blue-100 border-2 border-indigo-200 shadow-sm'}`}>
            <ClipboardList className={`h-10 w-10 ${isDark ? 'text-indigo-500' : 'text-indigo-600'}`} />
          </div>
          <div>
            <h1 className={`text-4xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>My Tasks</h1>
            <p className={`text-lg mt-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Track, update status, and raise issues to your lead</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-5 mb-8">
          {[
            { label: 'Ongoing', value: stats.ongoing, darkColor: 'text-blue-400', lightColor: 'text-blue-700', darkBg: 'bg-gray-800/60 border-gray-700/60', lightBg: 'bg-gradient-to-br from-blue-50 to-sky-50 border-blue-200', icon: CircleDot, iconColor: 'text-blue-500' },
            { label: 'Completed', value: stats.completed, darkColor: 'text-green-400', lightColor: 'text-green-700', darkBg: 'bg-gray-800/60 border-gray-700/60', lightBg: 'bg-gradient-to-br from-green-50 to-emerald-50 border-green-200', icon: CheckCircle, iconColor: 'text-green-500' },
            { label: 'Not Started', value: stats.notStarted, darkColor: 'text-gray-300', lightColor: 'text-slate-700', darkBg: 'bg-gray-800/60 border-gray-700/60', lightBg: 'bg-gradient-to-br from-slate-50 to-gray-100 border-slate-200', icon: Circle, iconColor: 'text-slate-400' },
          ].map(s => {
            const Icon = s.icon;
            return (
              <div key={s.label} className={`rounded-2xl p-5 border-2 ${isDark ? s.darkBg : s.lightBg}`}>
                <div className="flex items-center justify-between mb-2">
                  <p className={`text-sm font-semibold uppercase tracking-wide ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{s.label}</p>
                  <Icon className={`h-6 w-6 ${s.iconColor}`} />
                </div>
                <p className={`text-4xl font-bold ${isDark ? s.darkColor : s.lightColor}`}>{s.value}</p>
              </div>
            );
          })}
        </div>

        {/* Search & Filters */}
        <div className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-4 p-5 mb-6 rounded-2xl border-2 ${isDark ? 'bg-gray-900/60 border-gray-800' : 'bg-white/80 border-indigo-100 shadow-sm'}`}>
          <div className="relative flex-1">
            <Search className={`absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 ${isDark ? 'text-gray-500' : 'text-indigo-400'}`} />
            <input
              placeholder="Search tasks, projects, or assigners..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className={`w-full pl-12 pr-5 py-4 rounded-xl text-base transition-all focus:outline-none focus:ring-2 ${isDark
                ? 'bg-gray-800 border-2 border-gray-700 text-gray-100 placeholder-gray-500 focus:ring-indigo-500/50'
                : 'bg-indigo-50/50 border-2 border-indigo-100 text-gray-900 placeholder-gray-400 focus:ring-indigo-400/50 focus:border-indigo-300'}`}
            />
          </div>
          <div className="flex gap-3">
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className={`px-5 py-4 rounded-xl text-base font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/50 appearance-none cursor-pointer ${isDark ? 'bg-gray-800 border-2 border-gray-700 text-gray-200' : 'bg-indigo-50/50 border-2 border-indigo-100 text-gray-700'}`}>
              <option value="all">All Status</option>
              <option value="not-started">Not Started</option>
              <option value="ongoing">Ongoing</option>
              <option value="completed">Completed</option>
            </select>
            <select value={priorityFilter} onChange={e => setPriorityFilter(e.target.value)} className={`px-5 py-4 rounded-xl text-base font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/50 appearance-none cursor-pointer ${isDark ? 'bg-gray-800 border-2 border-gray-700 text-gray-200' : 'bg-indigo-50/50 border-2 border-indigo-100 text-gray-700'}`}>
              <option value="all">All Priority</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>

        {/* Task Cards */}
        <div className="space-y-4">
          {filteredTasks.length > 0 ? filteredTasks.map(task => {
            const priorityCfg = PRIORITY_CONFIG[task.priority];
            const currentStatus = STATUS_OPTIONS.find(s => s.value === task.status)!;
            const isExpanded = expandedTaskId === task.id;
            const openIssues = task.issues.filter(i => !i.resolved).length;

            return (
              <div
                key={task.id}
                className={`rounded-2xl border-2 border-l-[5px] transition-all hover:shadow-md ${isDark
                  ? `bg-gray-900/60 border-gray-800 ${priorityCfg.accent}`
                  : `bg-white ${priorityCfg.accent} border-gray-200 shadow-sm`}`}
              >
                {/* ── Top row (always visible) ──────────────────────────── */}
                <div
                  className="p-6 cursor-pointer"
                  onClick={() => setExpandedTaskId(isExpanded ? null : task.id)}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{task.title}</h3>
                        {openIssues > 0 && (
                          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-bold bg-red-500/15 text-red-400 border-2 border-red-500/30">
                            <AlertCircle className="h-4 w-4" /> {openIssues} Issue{openIssues > 1 ? 's' : ''}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-base">
                        <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>
                          <span className={`font-semibold ${isDark ? '' : 'text-gray-900'}`}>Project:</span> {task.project}
                        </span>
                        <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>
                          <span className={`font-semibold ${isDark ? '' : 'text-gray-900'}`}>Assigned by:</span> {task.assignedBy}
                        </span>
                        <span className="flex items-center gap-2">
                          <Calendar className={`h-4 w-4 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                          <span className={`font-medium ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{formatDate(task.deadline)}</span>
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className={`px-4 py-2 rounded-xl text-sm font-bold border-2 ${isDark ? priorityCfg.dark : priorityCfg.light}`}>
                        {priorityCfg.label}
                      </span>
                      <span className={`px-4 py-2 rounded-xl text-sm font-bold border-2 ${isDark ? currentStatus.darkBg : currentStatus.lightBg}`}>
                        {currentStatus.label}
                      </span>
                      {isExpanded
                        ? <ChevronUp className={`h-6 w-6 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
                        : <ChevronDown className={`h-6 w-6 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
                      }
                    </div>
                  </div>
                </div>

                {/* ── Expanded panel ────────────────────────────────────── */}
                {isExpanded && (
                  <div className={`px-6 pb-6 space-y-6 border-t-2 ${isDark ? 'border-gray-800' : 'border-indigo-50'}`}>

                    {/* Description */}
                    <div className="pt-5">
                      <p className={`text-base leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{task.description}</p>
                    </div>

                    {/* ── Update Status ──────────────────────────────────── */}
                    <div>
                      <h4 className={`text-sm font-bold uppercase tracking-wide mb-4 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Update Status</h4>
                      <div className="flex flex-wrap gap-3">
                        {STATUS_OPTIONS.map(opt => {
                          const Icon = opt.icon;
                          const isActive = task.status === opt.value;
                          return (
                            <button
                              key={opt.value}
                              onClick={() => handleStatusChange(task.id, opt.value)}
                              className={`flex items-center gap-2.5 px-5 py-3.5 rounded-xl text-base font-semibold border-2 transition-all ${isActive
                                ? opt.value === 'not-started'
                                  ? isDark ? 'bg-gray-600/20 border-gray-500 text-gray-200' : 'bg-gray-100 border-gray-400 text-gray-800'
                                  : opt.value === 'ongoing'
                                    ? isDark ? 'bg-blue-600/20 border-blue-500 text-blue-300' : 'bg-blue-50 border-blue-400 text-blue-800'
                                    : isDark ? 'bg-green-600/20 border-green-500 text-green-300' : 'bg-green-50 border-green-400 text-green-800'
                                : isDark ? 'bg-gray-800/50 border-gray-700 text-gray-400 hover:border-gray-600' : 'bg-white border-gray-200 text-gray-500 hover:border-gray-300'
                                }`}
                            >
                              <Icon className="h-5 w-5" />
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* ── Issues ─────────────────────────────────────────── */}
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h4 className={`text-sm font-bold uppercase tracking-wide ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                          Issues {openIssues > 0 && <span className="text-red-400">({openIssues} open)</span>}
                        </h4>
                        <button
                          onClick={() => setIssueModal(task.id)}
                          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-colors ${isDark ? 'bg-red-500/10 text-red-400 hover:bg-red-500/20 border-2 border-red-500/30' : 'bg-red-50 text-red-600 hover:bg-red-100 border-2 border-red-200'}`}
                        >
                          <AlertCircle className="h-4 w-4" />
                          Raise Issue
                        </button>
                      </div>
                      {task.issues.length > 0 ? (
                        <div className="space-y-3">
                          {task.issues.map(issue => (
                            <div key={issue.id} className={`p-4 rounded-xl border-2 ${isDark ? 'bg-red-500/5 border-red-500/20' : 'bg-red-50/50 border-red-100'}`}>
                              <div className="flex items-center justify-between mb-2">
                                <p className={`text-base font-bold ${isDark ? 'text-red-300' : 'text-red-700'}`}>{issue.title}</p>
                                <span className={`text-sm px-3 py-1 rounded-full font-bold ${issue.resolved
                                  ? isDark ? 'bg-green-500/15 text-green-400' : 'bg-green-100 text-green-700'
                                  : isDark ? 'bg-red-500/15 text-red-400' : 'bg-red-100 text-red-700'
                                  }`}>
                                  {issue.resolved ? 'Resolved' : 'Open'}
                                </span>
                              </div>
                              <p className={`text-base ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{issue.description}</p>
                              <p className={`text-sm mt-2 font-medium ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Raised on {issue.raisedAt}</p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className={`text-base ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>No issues raised yet</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          }) : (
            <div className={`flex flex-col items-center justify-center py-20 rounded-2xl ${isDark ? 'bg-gray-900/40 border-2 border-gray-800' : 'bg-gray-50 border-2 border-gray-200'}`}>
              <ClipboardList className={`w-12 h-12 mb-4 ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
              <p className={`text-xl font-semibold mb-1 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>No tasks found</p>
              <p className={`text-base ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Try adjusting your filters</p>
            </div>
          )}
        </div>
      </div>

      {/* ── Raise Issue Modal ──────────────────────────────────────────── */}
      {issueModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setIssueModal(null)}>
          <div
            className={`w-full max-w-lg rounded-2xl border-2 p-7 ${isDark ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200 shadow-xl'}`}
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className={`p-3 rounded-xl ${isDark ? 'bg-red-500/10' : 'bg-red-50'}`}>
                  <AlertCircle className="h-6 w-6 text-red-500" />
                </div>
                <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Raise Issue</h3>
              </div>
              <button onClick={() => setIssueModal(null)} className={`p-2 rounded-lg transition-colors ${isDark ? 'hover:bg-gray-800 text-gray-400' : 'hover:bg-gray-100 text-gray-500'}`}>
                <X className="h-6 w-6" />
              </button>
            </div>

            <p className={`text-base mb-5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              This issue will be sent to your team lead for review.
            </p>

            <div className="space-y-5">
              <div>
                <label className={`block text-sm font-bold uppercase tracking-wide mb-2.5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Issue Title</label>
                <input
                  value={issueTitle}
                  onChange={e => setIssueTitle(e.target.value)}
                  placeholder="Brief title of the issue..."
                  className={`w-full px-5 py-4 rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-red-500/50 ${isDark
                    ? 'bg-gray-800 border-2 border-gray-700 text-gray-100 placeholder-gray-500'
                    : 'bg-gray-50 border-2 border-gray-200 text-gray-900 placeholder-gray-400'}`}
                />
              </div>
              <div>
                <label className={`block text-sm font-bold uppercase tracking-wide mb-2.5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Description</label>
                <textarea
                  value={issueDesc}
                  onChange={e => setIssueDesc(e.target.value)}
                  placeholder="Describe the issue in detail..."
                  rows={4}
                  className={`w-full px-5 py-4 rounded-xl text-base resize-none focus:outline-none focus:ring-2 focus:ring-red-500/50 ${isDark
                    ? 'bg-gray-800 border-2 border-gray-700 text-gray-100 placeholder-gray-500'
                    : 'bg-gray-50 border-2 border-gray-200 text-gray-900 placeholder-gray-400'}`}
                />
              </div>
            </div>

            <div className={`flex justify-end gap-3 mt-7 pt-5 border-t-2 ${isDark ? 'border-gray-800' : 'border-gray-100'}`}>
              <button
                onClick={() => setIssueModal(null)}
                className={`px-6 py-3 rounded-xl text-base font-semibold transition-colors ${isDark ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-700 hover:bg-gray-100'}`}
              >
                Cancel
              </button>
              <button
                onClick={() => handleRaiseIssue(issueModal)}
                disabled={!issueTitle.trim() || !issueDesc.trim()}
                className="px-6 py-3 rounded-xl text-base font-bold bg-red-600 hover:bg-red-500 text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Submit Issue
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Toast notification ─────────────────────────────────────────── */}
      {statusToast && (
        <div className="fixed bottom-6 right-6 z-50 animate-slide-in-up">
          <div className={`flex items-center gap-3 px-6 py-4 rounded-xl shadow-lg border-2 ${isDark ? 'bg-gray-800 border-gray-700 text-gray-100' : 'bg-white border-gray-200 text-gray-800'}`}>
            <CheckCircle className="h-6 w-6 text-green-500 shrink-0" />
            <span className="text-base font-semibold">{statusToast}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyTasks;
