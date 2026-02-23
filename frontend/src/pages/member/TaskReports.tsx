import React, { useState, useMemo } from 'react';
import { useAppSelector } from '@/store/hooks';
import { FileBarChart, Search, CheckCircle, XCircle, Clock } from 'lucide-react';

/* ─── Types ──────────────────────────────────────────────────────────────── */
interface TaskReport {
    id: string;
    taskTitle: string;
    project: string;
    submittedDate: string;
    status: 'approved' | 'not-approved' | 'pending';
    reviewer: string;
    remarks: string;
}

/* ─── Mock data ──────────────────────────────────────────────────────────── */
const mockReports: TaskReport[] = [
    { id: 'r1', taskTitle: 'Propulsion System Documentation Review', project: 'PSLV C58', submittedDate: '2026-02-10', status: 'approved', reviewer: 'Dr. Ramesh Kumar', remarks: 'All documents reviewed and verified. Good work.' },
    { id: 'r2', taskTitle: 'Avionics Test Case Execution Report', project: 'Gaganyaan Module Testing', submittedDate: '2026-02-08', status: 'not-approved', reviewer: 'Dr. Priya Sharma', remarks: '2 test cases need re-validation. Please resubmit.' },
    { id: 'r3', taskTitle: 'NavIC Signal Processing Analysis', project: 'NavIC Expansion Phase-3', submittedDate: '2026-02-06', status: 'approved', reviewer: 'Rajesh Yadav', remarks: 'Analysis is thorough and complete.' },
    { id: 'r4', taskTitle: 'Flight Dynamics Simulation Summary', project: 'Chandrayaan-4 Rover', submittedDate: '2026-02-04', status: 'pending', reviewer: 'Dr. Anil Sharma', remarks: 'Awaiting lead review.' },
    { id: 'r5', taskTitle: 'Structural Integrity Assessment', project: 'PSLV C58', submittedDate: '2026-02-02', status: 'approved', reviewer: 'Dr. Meera Iyer', remarks: 'Stress test data is accurate. Approved.' },
    { id: 'r6', taskTitle: 'Safety Certification Checklist', project: 'Gaganyaan Module Testing', submittedDate: '2026-01-30', status: 'not-approved', reviewer: 'Dr. Vikram Shah', remarks: 'Missing 3 safety checkpoints. Please complete and resubmit.' },
];

/* ─── Stat card configs ───────────────────────────────────────────────────── */
const STAT_CARDS = [
    { key: 'approved', label: 'Approved', darkColor: 'text-green-400', lightColor: 'text-green-700', darkBg: 'bg-gray-800/60 border-gray-700/60', lightBg: 'bg-gradient-to-br from-green-50 to-emerald-50 border-green-200', iconColor: 'text-green-500', icon: CheckCircle },
    { key: 'notApproved', label: 'Not Approved', darkColor: 'text-red-400', lightColor: 'text-red-700', darkBg: 'bg-gray-800/60 border-gray-700/60', lightBg: 'bg-gradient-to-br from-red-50 to-rose-50 border-red-200', iconColor: 'text-red-500', icon: XCircle },
    { key: 'pending', label: 'Pending', darkColor: 'text-yellow-400', lightColor: 'text-yellow-700', darkBg: 'bg-gray-800/60 border-gray-700/60', lightBg: 'bg-gradient-to-br from-amber-50 to-yellow-50 border-amber-200', iconColor: 'text-amber-500', icon: Clock },
] as const;

/* ─── Report card accent colors per status ────────────────────────────────── */
const CARD_ACCENT = {
    approved: { light: 'border-l-green-500 bg-white', dark: 'border-l-green-500 bg-gray-900/60 border-gray-800' },
    'not-approved': { light: 'border-l-red-500 bg-white', dark: 'border-l-red-500 bg-gray-900/60 border-gray-800' },
    pending: { light: 'border-l-amber-500 bg-white', dark: 'border-l-amber-500 bg-gray-900/60 border-gray-800' },
};

/* ─── Component ──────────────────────────────────────────────────────────── */
const TaskReports: React.FC = () => {
    const { isDark } = useAppSelector((s) => s.theme);
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState<string>('all');

    const stats = useMemo(() => ({
        approved: mockReports.filter(r => r.status === 'approved').length,
        notApproved: mockReports.filter(r => r.status === 'not-approved').length,
        pending: mockReports.filter(r => r.status === 'pending').length,
    }), []);

    const filteredReports = useMemo(() => {
        return mockReports.filter(r => {
            const matchSearch = r.taskTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
                r.project.toLowerCase().includes(searchQuery.toLowerCase()) ||
                r.reviewer.toLowerCase().includes(searchQuery.toLowerCase());
            const matchStatus = statusFilter === 'all' || r.status === statusFilter;
            return matchSearch && matchStatus;
        });
    }, [searchQuery, statusFilter]);

    const formatDate = (dateStr: string) =>
        new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

    const getStatusConfig = (status: TaskReport['status']) => {
        switch (status) {
            case 'approved':
                return { label: 'APPROVED', icon: CheckCircle, dark: 'bg-green-500/15 text-green-400 border-green-500/30', light: 'bg-green-100 text-green-800 border-green-300' };
            case 'not-approved':
                return { label: 'NOT APPROVED', icon: XCircle, dark: 'bg-red-500/15 text-red-400 border-red-500/30', light: 'bg-red-100 text-red-800 border-red-300' };
            case 'pending':
                return { label: 'PENDING', icon: Clock, dark: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30', light: 'bg-amber-100 text-amber-800 border-amber-300' };
        }
    };

    return (
        <div className={`min-h-screen ${isDark ? 'bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950' : 'bg-gradient-to-br from-slate-50 via-purple-50/30 to-indigo-50/20'}`}>
            <div className="w-full px-6 py-8 sm:px-8 lg:px-10">

                {/* Header */}
                <div className="flex items-center gap-5 mb-10">
                    <div className={`p-4 rounded-2xl ${isDark ? 'bg-purple-500/10 border border-purple-500/20' : 'bg-gradient-to-br from-purple-100 to-indigo-100 border-2 border-purple-200 shadow-sm'}`}>
                        <FileBarChart className={`h-10 w-10 ${isDark ? 'text-purple-500' : 'text-purple-600'}`} />
                    </div>
                    <div>
                        <h1 className={`text-4xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Task Reports</h1>
                        <p className={`text-lg mt-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>See which reports your lead has approved</p>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-5 mb-8">
                    {STAT_CARDS.map(card => {
                        const Icon = card.icon;
                        const val = stats[card.key as keyof typeof stats];
                        return (
                            <div key={card.key} className={`rounded-2xl p-5 border-2 ${isDark ? card.darkBg : card.lightBg}`}>
                                <div className="flex items-center justify-between mb-2">
                                    <p className={`text-sm font-semibold uppercase tracking-wide ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{card.label}</p>
                                    <Icon className={`h-6 w-6 ${card.iconColor}`} />
                                </div>
                                <p className={`text-4xl font-bold ${isDark ? card.darkColor : card.lightColor}`}>{val}</p>
                            </div>
                        );
                    })}
                </div>

                {/* Search & Filter */}
                <div className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-4 p-5 mb-6 rounded-2xl border-2 ${isDark ? 'bg-gray-900/60 border-gray-800' : 'bg-white/80 border-purple-100 shadow-sm'}`}>
                    <div className="relative flex-1">
                        <Search className={`absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 ${isDark ? 'text-gray-500' : 'text-purple-400'}`} />
                        <input
                            placeholder="Search reports by task, project, or reviewer..."
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                            className={`w-full pl-12 pr-5 py-4 rounded-xl text-base transition-all focus:outline-none focus:ring-2 ${isDark
                                ? 'bg-gray-800 border-2 border-gray-700 text-gray-100 placeholder-gray-500 focus:ring-purple-500/50'
                                : 'bg-purple-50/50 border-2 border-purple-100 text-gray-900 placeholder-gray-400 focus:ring-purple-400/50 focus:border-purple-300'}`}
                        />
                    </div>
                    <select
                        value={statusFilter}
                        onChange={e => setStatusFilter(e.target.value)}
                        className={`px-5 py-4 rounded-xl text-base font-semibold transition-all focus:outline-none focus:ring-2 appearance-none cursor-pointer ${isDark
                            ? 'bg-gray-800 border-2 border-gray-700 text-gray-200 focus:ring-purple-500/50'
                            : 'bg-purple-50/50 border-2 border-purple-100 text-gray-700 focus:ring-purple-400/50'}`}
                    >
                        <option value="all">All Status</option>
                        <option value="approved">Approved</option>
                        <option value="not-approved">Not Approved</option>
                        <option value="pending">Pending</option>
                    </select>
                </div>

                {/* Report Cards */}
                <div className="space-y-4">
                    {filteredReports.length > 0 ? filteredReports.map(report => {
                        const statusCfg = getStatusConfig(report.status);
                        const StatusIcon = statusCfg.icon;
                        const accent = CARD_ACCENT[report.status];

                        return (
                            <div
                                key={report.id}
                                className={`p-6 rounded-2xl border-2 border-l-[5px] transition-all hover:shadow-md ${isDark ? accent.dark : accent.light}`}
                            >
                                {/* Row 1: Title + Large Status Badge */}
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                                    <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{report.taskTitle}</h3>
                                    <div className={`flex items-center gap-3 px-5 py-3 rounded-xl border-2 text-base font-bold shrink-0 ${isDark ? statusCfg.dark : statusCfg.light}`}>
                                        <StatusIcon className="h-6 w-6" />
                                        <span className="tracking-wide">{statusCfg.label}</span>
                                    </div>
                                </div>

                                {/* Row 2: Meta info */}
                                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-4">
                                    <span className={`text-base ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                                        <span className={`font-semibold ${isDark ? '' : 'text-gray-900'}`}>Project:</span> {report.project}
                                    </span>
                                    <span className={`text-base ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                                        <span className={`font-semibold ${isDark ? '' : 'text-gray-900'}`}>Submitted:</span> {formatDate(report.submittedDate)}
                                    </span>
                                    <span className={`text-base ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                                        <span className={`font-semibold ${isDark ? '' : 'text-gray-900'}`}>Reviewed by:</span> {report.reviewer}
                                    </span>
                                </div>

                                {/* Row 3: Remarks */}
                                <div className={`p-4 rounded-xl border-2 ${isDark ? 'bg-gray-800/40 border-gray-700/50' : 'bg-slate-50 border-slate-200'}`}>
                                    <p className={`text-sm font-semibold uppercase tracking-wide mb-1.5 ${isDark ? 'text-gray-500' : 'text-slate-500'}`}>Lead's Remarks</p>
                                    <p className={`text-base leading-relaxed ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>{report.remarks}</p>
                                </div>
                            </div>
                        );
                    }) : (
                        <div className={`flex flex-col items-center justify-center py-20 rounded-2xl ${isDark ? 'bg-gray-900/40 border-2 border-gray-800' : 'bg-white border-2 border-purple-100'}`}>
                            <FileBarChart className={`w-12 h-12 mb-4 ${isDark ? 'text-gray-600' : 'text-purple-300'}`} />
                            <p className={`text-xl font-semibold mb-1 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>No reports found</p>
                            <p className={`text-base ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Try adjusting your search or filter</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TaskReports;
