import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useAppSelector } from '@/store/hooks';
import { ClipboardList, Search, Send, User, Calendar, CheckCircle, Clock, AlertTriangle, ChevronDown, X, Briefcase } from 'lucide-react';
import { mockProjects } from '@/pages/shared/data/mockProjects';

/* ─── Mock team members ─────────────────────────────────────────────────── */
interface TeamMember {
    id: string;
    name: string;
    role: string;
    avatar: string;
    activeTasks: number;
}

const teamMembers: TeamMember[] = [
    { id: 'm1', name: 'Ananya Gupta', role: 'Software Engineer', avatar: 'AG', activeTasks: 3 },
    { id: 'm2', name: 'Rohan Mehta', role: 'QA Engineer', avatar: 'RM', activeTasks: 2 },
    { id: 'm3', name: 'Priya Joshi', role: 'Systems Analyst', avatar: 'PJ', activeTasks: 1 },
    { id: 'm4', name: 'Vikram Patel', role: 'DevOps Engineer', avatar: 'VP', activeTasks: 4 },
    { id: 'm5', name: 'Sneha Reddy', role: 'Data Analyst', avatar: 'SR', activeTasks: 2 },
    { id: 'm6', name: 'Karthik Nair', role: 'Frontend Developer', avatar: 'KN', activeTasks: 1 },
];

/* ─── Pending assignments ────────────────────────────────────────────────── */
interface PendingTask {
    id: string;
    title: string;
    assignee: string;
    project: string;
    priority: 'high' | 'medium' | 'low';
    deadline: string;
    status: 'pending' | 'accepted';
}

const initialPendingTasks: PendingTask[] = [
    { id: 'pt1', title: 'Review compliance documentation', assignee: 'Ananya Gupta', project: 'PSLV C58', priority: 'high', deadline: '2026-02-20', status: 'pending' },
    { id: 'pt2', title: 'Update test cases for module B', assignee: 'Rohan Mehta', project: 'Gaganyaan Module Testing', priority: 'medium', deadline: '2026-02-25', status: 'accepted' },
    { id: 'pt3', title: 'Prepare deployment checklist', assignee: 'Vikram Patel', project: 'NavIC Expansion Phase-3', priority: 'low', deadline: '2026-03-01', status: 'pending' },
];

const PRIORITY_CONFIG = {
    high: { label: 'High', icon: AlertTriangle, dark: 'bg-red-500/15 text-red-400 border-red-500/40 shadow-red-500/5', light: 'bg-red-50 text-red-700 border-red-300' },
    medium: { label: 'Medium', icon: Clock, dark: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/40 shadow-yellow-500/5', light: 'bg-yellow-50 text-yellow-700 border-yellow-300' },
    low: { label: 'Low', icon: CheckCircle, dark: 'bg-green-500/15 text-green-400 border-green-500/40 shadow-green-500/5', light: 'bg-green-50 text-green-700 border-green-300' },
};

/* ─── Component ──────────────────────────────────────────────────────────── */
const AssignTask: React.FC = () => {
    const { isDark } = useAppSelector((s) => s.theme);

    const [selectedMember, setSelectedMember] = useState('');
    const [selectedProject, setSelectedProject] = useState('');
    const [taskTitle, setTaskTitle] = useState('');
    const [taskDescription, setTaskDescription] = useState('');
    const [priority, setPriority] = useState<'high' | 'medium' | 'low'>('medium');
    const [deadline, setDeadline] = useState('');
    const [pendingTasks, setPendingTasks] = useState<PendingTask[]>(initialPendingTasks);
    const [showSuccess, setShowSuccess] = useState(false);

    const [memberSearch, setMemberSearch] = useState('');
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const ongoingProjects = useMemo(() => mockProjects.filter(p => p.status === 'ongoing'), []);
    const filteredMembers = useMemo(
        () => teamMembers.filter(m =>
            m.name.toLowerCase().includes(memberSearch.toLowerCase()) ||
            m.role.toLowerCase().includes(memberSearch.toLowerCase())
        ),
        [memberSearch],
    );
    const selectedMemberObj = useMemo(() => teamMembers.find(m => m.id === selectedMember), [selectedMember]);

    useEffect(() => {
        const handleClick = (e: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClick);
        return () => document.removeEventListener('mousedown', handleClick);
    }, []);

    const isFormValid = selectedMember && selectedProject && taskTitle.trim() && deadline;

    const handleAssign = (e: React.FormEvent) => {
        e.preventDefault();
        if (!isFormValid) return;
        const member = teamMembers.find(m => m.id === selectedMember);
        const project = ongoingProjects.find(p => p.id === selectedProject);
        setPendingTasks(prev => [{
            id: `pt${Date.now()}`, title: taskTitle, assignee: member?.name || '',
            project: project?.name || '', priority, deadline, status: 'pending',
        }, ...prev]);
        setTaskTitle(''); setTaskDescription(''); setPriority('medium');
        setDeadline(''); setSelectedMember(''); setSelectedProject('');
        setMemberSearch(''); setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
    };

    const handleSelectMember = (id: string) => { setSelectedMember(id); setDropdownOpen(false); setMemberSearch(''); };
    const handleClearMember = () => { setSelectedMember(''); setMemberSearch(''); };

    /* ── Styles ────────────────────────────────────────────────────────────── */
    const inputCls = `w-full px-4 py-3.5 rounded-xl text-[15px] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/70 ${isDark
        ? 'bg-gray-800/80 border border-gray-600 text-gray-100 placeholder-gray-500 focus:border-indigo-500'
        : 'bg-gray-50 border border-gray-300 text-gray-900 placeholder-gray-400 focus:border-indigo-400'}`;
    const labelCls = `block text-sm font-medium mb-2 tracking-wide uppercase ${isDark ? 'text-gray-400' : 'text-gray-500'}`;

    return (
        <div className={`min-h-screen ${isDark ? 'bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950' : 'bg-gradient-to-br from-gray-50 via-white to-gray-50'}`}>
            <div className="w-full px-6 py-8 sm:px-8 lg:px-10">

                {/* ── Page Header ─────────────────────────────────────────────── */}
                <div className="flex items-center gap-4 mb-8">
                    <div className={`p-3.5 rounded-2xl ${isDark ? 'bg-indigo-500/10 border border-indigo-500/20' : 'bg-indigo-50 border border-indigo-200'}`}>
                        <ClipboardList className="h-8 w-8 text-indigo-500" />
                    </div>
                    <div>
                        <h1 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Assign Task</h1>
                        <p className={`text-sm mt-0.5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Create and assign tasks to your team members</p>
                    </div>
                </div>

                {/* Success Banner */}
                {showSuccess && (
                    <div className={`mb-6 px-5 py-4 rounded-xl flex items-center gap-3 animate-in fade-in ${isDark ? 'bg-green-500/10 border border-green-500/30' : 'bg-green-50 border border-green-200'}`}>
                        <CheckCircle className={`h-5 w-5 ${isDark ? 'text-green-400' : 'text-green-600'}`} />
                        <span className={`text-sm font-medium ${isDark ? 'text-green-300' : 'text-green-700'}`}>Task assigned successfully!</span>
                    </div>
                )}

                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

                    {/* ── LEFT: Form Card ─────────────────────────────────────────── */}
                    <div className={`xl:col-span-2 rounded-2xl border p-8 ${isDark ? 'bg-gray-900/60 border-gray-800' : 'bg-white border-gray-200 shadow-sm'}`}>

                        <div className="flex items-center gap-3 mb-8">
                            <div className={`w-1 h-7 rounded-full bg-indigo-500`} />
                            <h2 className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>New Task Assignment</h2>
                        </div>

                        <form onSubmit={handleAssign} className="space-y-6">

                            {/* ── Assign To (searchable dropdown) ────────────────────── */}
                            <div>
                                <label className={labelCls}>Assign To <span className="text-red-400">*</span></label>
                                {selectedMemberObj ? (
                                    <div className={`flex items-center justify-between px-4 py-3.5 rounded-xl border ${isDark ? 'bg-indigo-500/8 border-indigo-500/30' : 'bg-indigo-50/80 border-indigo-200'}`}>
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold bg-indigo-600 text-white">
                                                {selectedMemberObj.avatar}
                                            </div>
                                            <div>
                                                <p className={`text-[15px] font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>{selectedMemberObj.name}</p>
                                                <p className={`text-xs ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`}>{selectedMemberObj.role} · {selectedMemberObj.activeTasks} active tasks</p>
                                            </div>
                                        </div>
                                        <button type="button" onClick={handleClearMember} className={`p-1.5 rounded-lg transition-colors ${isDark ? 'hover:bg-gray-700 text-gray-400' : 'hover:bg-indigo-100 text-gray-500'}`}>
                                            <X className="h-4 w-4" />
                                        </button>
                                    </div>
                                ) : (
                                    <div className="relative" ref={dropdownRef}>
                                        <div className="relative">
                                            <Search className={`absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                                            <input
                                                placeholder="Search by name or role..."
                                                value={memberSearch}
                                                onChange={e => { setMemberSearch(e.target.value); setDropdownOpen(true); }}
                                                onFocus={() => setDropdownOpen(true)}
                                                className={`${inputCls} pl-10 pr-10`}
                                            />
                                            <ChevronDown className={`absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''} ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                                        </div>

                                        {dropdownOpen && (
                                            <div className={`absolute z-50 mt-1.5 w-full rounded-xl border shadow-xl max-h-64 overflow-y-auto ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
                                                {filteredMembers.length > 0 ? filteredMembers.map(m => (
                                                    <button
                                                        key={m.id}
                                                        type="button"
                                                        onClick={() => handleSelectMember(m.id)}
                                                        className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${isDark ? 'hover:bg-gray-700/60 border-b border-gray-700/40 last:border-0' : 'hover:bg-indigo-50/80 border-b border-gray-100 last:border-0'}`}
                                                    >
                                                        <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 ${isDark ? 'bg-indigo-600/20 text-indigo-400' : 'bg-indigo-100 text-indigo-700'}`}>
                                                            {m.avatar}
                                                        </div>
                                                        <div className="min-w-0 flex-1">
                                                            <p className={`text-sm font-medium truncate ${isDark ? 'text-white' : 'text-gray-900'}`}>{m.name}</p>
                                                            <p className={`text-xs truncate ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{m.role} · {m.activeTasks} tasks</p>
                                                        </div>
                                                    </button>
                                                )) : (
                                                    <div className={`px-4 py-5 text-center ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                                                        <User className="h-6 w-6 mx-auto mb-1.5 opacity-40" />
                                                        <p className="text-sm">No members found</p>
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* ── Project & Task Title ────────────────────────────────── */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div>
                                    <label className={labelCls}>Project <span className="text-red-400">*</span></label>
                                    <select value={selectedProject} onChange={e => setSelectedProject(e.target.value)} className={inputCls}>
                                        <option value="">Select project…</option>
                                        {ongoingProjects.map(p => (
                                            <option key={p.id} value={p.id}>{p.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className={labelCls}>Task Title <span className="text-red-400">*</span></label>
                                    <input placeholder="e.g. Review compliance docs" value={taskTitle} onChange={e => setTaskTitle(e.target.value)} className={inputCls} />
                                </div>
                            </div>

                            {/* ── Description ─────────────────────────────────────────── */}
                            <div>
                                <label className={labelCls}>Description</label>
                                <textarea
                                    placeholder="Provide additional details about the task…"
                                    value={taskDescription}
                                    onChange={e => setTaskDescription(e.target.value)}
                                    rows={3}
                                    className={`${inputCls} resize-none`}
                                />
                            </div>

                            {/* ── Priority & Deadline ────────────────────────────────── */}
                            <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
                                {/* Priority takes 3 cols */}
                                <div className="lg:col-span-3">
                                    <label className={labelCls}>Priority <span className="text-red-400">*</span></label>
                                    <div className="grid grid-cols-3 gap-3">
                                        {(['high', 'medium', 'low'] as const).map(p => {
                                            const cfg = PRIORITY_CONFIG[p];
                                            const isActive = priority === p;
                                            return (
                                                <button
                                                    key={p}
                                                    type="button"
                                                    onClick={() => setPriority(p)}
                                                    className={`flex items-center justify-center gap-2 px-3 py-3.5 rounded-xl text-sm font-medium border transition-all duration-200 ${isActive
                                                        ? isDark ? `${cfg.dark} shadow-lg` : `${cfg.light} shadow-md`
                                                        : isDark ? 'bg-gray-800/60 border-gray-700 text-gray-400 hover:border-gray-500' : 'bg-gray-50 border-gray-200 text-gray-500 hover:border-gray-300'
                                                        }`}
                                                >
                                                    <cfg.icon className="h-4 w-4" />
                                                    {cfg.label}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Deadline takes 2 cols */}
                                <div className="lg:col-span-2">
                                    <label className={labelCls}>Deadline <span className="text-red-400">*</span></label>
                                    <div className="relative">
                                        <Calendar className={`absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                                        <input type="date" value={deadline} onChange={e => setDeadline(e.target.value)} className={`${inputCls} pl-10`} />
                                    </div>
                                </div>
                            </div>

                            {/* ── Divider + Submit ────────────────────────────────────── */}
                            <div className={`pt-4 border-t ${isDark ? 'border-gray-800' : 'border-gray-100'}`}>
                                <button
                                    type="submit"
                                    disabled={!isFormValid}
                                    className={`w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl text-[15px] font-semibold transition-all duration-200 ${!isFormValid
                                        ? 'opacity-40 cursor-not-allowed'
                                        : 'hover:shadow-lg hover:shadow-indigo-500/20 active:scale-[0.98]'
                                        } bg-gradient-to-r from-indigo-600 to-blue-600 text-white`}
                                >
                                    <Send className="h-4 w-4" />
                                    Assign Task
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* ── RIGHT: Recent Assignments ─────────────────────────────────── */}
                    <div className={`rounded-2xl border p-6 h-fit ${isDark ? 'bg-gray-900/60 border-gray-800' : 'bg-white border-gray-200 shadow-sm'}`}>

                        <div className="flex items-center gap-3 mb-6">
                            <div className={`w-1 h-6 rounded-full bg-purple-500`} />
                            <h2 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Recent Assignments</h2>
                        </div>

                        <div className="space-y-3">
                            {pendingTasks.map(task => {
                                const cfg = PRIORITY_CONFIG[task.priority];
                                return (
                                    <div
                                        key={task.id}
                                        className={`p-4 rounded-xl border transition-all ${isDark ? 'bg-gray-800/30 border-gray-800 hover:border-gray-700' : 'bg-gray-50/80 border-gray-100 hover:border-gray-200'}`}
                                    >
                                        {/* Title + Priority */}
                                        <div className="flex items-start justify-between gap-3 mb-3">
                                            <p className={`text-sm font-medium leading-snug ${isDark ? 'text-white' : 'text-gray-900'}`}>{task.title}</p>
                                            <span className={`shrink-0 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${isDark ? cfg.dark : cfg.light}`}>
                                                {cfg.label}
                                            </span>
                                        </div>

                                        {/* Assignee */}
                                        <div className="flex items-center gap-2 mb-2">
                                            <User className={`h-3.5 w-3.5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                                            <span className={`text-xs font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{task.assignee}</span>
                                        </div>

                                        {/* Project + Status */}
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <Briefcase className={`h-3.5 w-3.5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                                                <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{task.project}</span>
                                            </div>
                                            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${task.status === 'accepted'
                                                ? isDark ? 'bg-green-500/15 text-green-400' : 'bg-green-100 text-green-700'
                                                : isDark ? 'bg-yellow-500/15 text-yellow-400' : 'bg-yellow-100 text-yellow-700'
                                                }`}>
                                                {task.status === 'accepted' ? '✓ Accepted' : '⏳ Pending'}
                                            </span>
                                        </div>

                                        {/* Deadline */}
                                        <div className={`flex items-center gap-2 mt-2.5 pt-2.5 border-t ${isDark ? 'border-gray-700/50' : 'border-gray-200/80'}`}>
                                            <Calendar className={`h-3.5 w-3.5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                                            <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Due {task.deadline}</span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AssignTask;
