import React, { useState, useMemo } from 'react';
import { useAppSelector } from '@/store/hooks';
import { Users, Search, Mail, Phone, Briefcase, Activity, Star, MoreVertical } from 'lucide-react';

/* ─── Mock data ──────────────────────────────────────────────────────────── */
interface Member {
    id: string;
    name: string;
    role: string;
    email: string;
    phone: string;
    avatar: string;
    status: 'active' | 'away' | 'offline';
    skills: string[];
    activeTasks: number;
    completedTasks: number;
    rating: number;
    project: string;
}

const mockMembers: Member[] = [
    { id: '1', name: 'Ananya Gupta', role: 'Software Engineer', email: 'ananya.g@vyomfix.com', phone: '+91 98765 43210', avatar: 'AG', status: 'active', skills: ['React', 'TypeScript', 'Node.js'], activeTasks: 3, completedTasks: 28, rating: 4.8, project: 'PSLV C58' },
    { id: '2', name: 'Rohan Mehta', role: 'QA Engineer', email: 'rohan.m@vyomfix.com', phone: '+91 98765 43211', avatar: 'RM', status: 'active', skills: ['Selenium', 'Jest', 'Cypress'], activeTasks: 2, completedTasks: 34, rating: 4.6, project: 'Gaganyaan Module Testing' },
    { id: '3', name: 'Priya Joshi', role: 'Systems Analyst', email: 'priya.j@vyomfix.com', phone: '+91 98765 43212', avatar: 'PJ', status: 'away', skills: ['UML', 'SQL', 'Python'], activeTasks: 1, completedTasks: 19, rating: 4.9, project: 'NavIC Expansion Phase-3' },
    { id: '4', name: 'Vikram Patel', role: 'DevOps Engineer', email: 'vikram.p@vyomfix.com', phone: '+91 98765 43213', avatar: 'VP', status: 'active', skills: ['Docker', 'K8s', 'AWS'], activeTasks: 4, completedTasks: 42, rating: 4.7, project: 'PSLV C58' },
    { id: '5', name: 'Sneha Reddy', role: 'Data Analyst', email: 'sneha.r@vyomfix.com', phone: '+91 98765 43214', avatar: 'SR', status: 'offline', skills: ['Python', 'Tableau', 'R'], activeTasks: 2, completedTasks: 15, rating: 4.5, project: 'Chandrayaan-4 Rover' },
    { id: '6', name: 'Karthik Nair', role: 'Frontend Developer', email: 'karthik.n@vyomfix.com', phone: '+91 98765 43215', avatar: 'KN', status: 'active', skills: ['React', 'Vue', 'CSS'], activeTasks: 1, completedTasks: 22, rating: 4.4, project: 'Gaganyaan Module Testing' },
    { id: '7', name: 'Deepa Menon', role: 'Technical Writer', email: 'deepa.m@vyomfix.com', phone: '+91 98765 43216', avatar: 'DM', status: 'active', skills: ['Documentation', 'Markdown', 'Confluence'], activeTasks: 3, completedTasks: 31, rating: 4.6, project: 'SSLV Mark II' },
    { id: '8', name: 'Arjun Desai', role: 'Backend Developer', email: 'arjun.d@vyomfix.com', phone: '+91 98765 43217', avatar: 'AD', status: 'away', skills: ['Java', 'Spring', 'PostgreSQL'], activeTasks: 5, completedTasks: 38, rating: 4.8, project: 'Aditya-L2' },
];

const STATUS_MAP = {
    active: { label: 'Active', dot: 'bg-green-500', bg: 'bg-green-500/20' },
    away: { label: 'Away', dot: 'bg-yellow-500', bg: 'bg-yellow-500/20' },
    offline: { label: 'Offline', dot: 'bg-gray-500', bg: 'bg-gray-500/20' },
};

/* ─── Component ──────────────────────────────────────────────────────────── */
const Team: React.FC = () => {
    const { isDark } = useAppSelector((s) => s.theme);
    const [query, setQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'away' | 'offline'>('all');

    const filtered = useMemo(() => {
        return mockMembers.filter(m => {
            const matchSearch = m.name.toLowerCase().includes(query.toLowerCase()) ||
                m.role.toLowerCase().includes(query.toLowerCase()) ||
                m.project.toLowerCase().includes(query.toLowerCase());
            const matchStatus = statusFilter === 'all' || m.status === statusFilter;
            return matchSearch && matchStatus;
        });
    }, [query, statusFilter]);

    const stats = useMemo(() => ({
        total: mockMembers.length,
        active: mockMembers.filter(m => m.status === 'active').length,
        totalTasks: mockMembers.reduce((sum, m) => sum + m.activeTasks, 0),
    }), []);

    return (
        <div className={`min-h-screen ${isDark ? 'bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950' : 'bg-gradient-to-br from-gray-50 via-white to-gray-50'}`}>
            <div className="w-full px-6 py-10 sm:px-8 lg:px-10">
                {/* Header */}
                <div className="mb-10">
                    <div className="flex items-center gap-4 mb-2">
                        <div className={`p-3 rounded-2xl ${isDark ? 'bg-purple-600/10 border border-purple-600/20' : 'bg-purple-100/50 border border-purple-200'}`}>
                            <Users className="h-9 w-9 text-purple-500" />
                        </div>
                        <div>
                            <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-purple-500 to-indigo-500 bg-clip-text text-transparent">Team</h1>
                            <p className={`text-lg mt-1 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Manage and collaborate with your team members</p>
                        </div>
                    </div>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
                    {[
                        { label: 'Total Members', value: stats.total, color: isDark ? 'text-purple-400' : 'text-purple-700', icon: <Users className="h-6 w-6" />, iconBg: isDark ? 'bg-purple-600/20' : 'bg-purple-100' },
                        { label: 'Active Now', value: stats.active, color: isDark ? 'text-green-400' : 'text-green-700', icon: <Activity className="h-6 w-6" />, iconBg: isDark ? 'bg-green-600/20' : 'bg-green-100' },
                        { label: 'Active Tasks', value: stats.totalTasks, color: isDark ? 'text-indigo-400' : 'text-indigo-700', icon: <Briefcase className="h-6 w-6" />, iconBg: isDark ? 'bg-indigo-600/20' : 'bg-indigo-100' },
                    ].map(s => (
                        <div key={s.label} className={`rounded-2xl p-6 border-2 transition-all ${isDark ? 'bg-gray-900/80 border-gray-700' : 'bg-white border-gray-200'}`}>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className={`text-base font-semibold mb-1 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{s.label}</p>
                                    <p className={`text-4xl font-bold ${s.color}`}>{s.value}</p>
                                </div>
                                <div className={`p-3 rounded-xl ${s.iconBg} ${s.color}`}>{s.icon}</div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Search & Filters */}
                <div className="flex flex-col sm:flex-row gap-4 mb-10">
                    <div className="relative flex-1">
                        <Search className={`absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
                        <input
                            placeholder="Search members by name, role, or project..."
                            value={query}
                            onChange={e => setQuery(e.target.value)}
                            className={`w-full pl-12 pr-4 py-4 rounded-xl text-base transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 shadow-sm ${isDark ? 'bg-gray-800/60 border-2 border-gray-600 text-gray-100 placeholder-gray-400 focus:ring-offset-gray-900' : 'bg-white border-2 border-gray-300 text-gray-900 placeholder-gray-500 focus:ring-offset-white'}`}
                        />
                    </div>
                    <div className="flex gap-2">
                        {(['all', 'active', 'away', 'offline'] as const).map(s => (
                            <button
                                key={s}
                                onClick={() => setStatusFilter(s)}
                                className={`px-5 py-3 rounded-xl text-base font-bold transition-all border-2 ${statusFilter === s
                                    ? 'bg-purple-600 text-white border-purple-600'
                                    : isDark ? 'bg-gray-800 border-gray-600 text-gray-300 hover:border-purple-500' : 'bg-white border-gray-300 text-gray-700 hover:border-purple-300'
                                    }`}
                            >
                                {s.charAt(0).toUpperCase() + s.slice(1)}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Team Members Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
                    {filtered.map(member => {
                        const statusCfg = STATUS_MAP[member.status];
                        return (
                            <div
                                key={member.id}
                                className={`group rounded-2xl border-2 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${isDark ? 'bg-gray-900/80 border-gray-700 hover:border-purple-600/50' : 'bg-white border-gray-200 hover:border-purple-300'}`}
                            >
                                {/* Top row: avatar, name, status */}
                                <div className="flex items-start justify-between mb-5">
                                    <div className="flex items-center gap-3">
                                        <div className="relative">
                                            <div className={`w-14 h-14 rounded-full flex items-center justify-center text-lg font-bold ${isDark ? 'bg-gradient-to-br from-purple-600 to-indigo-600 text-white' : 'bg-gradient-to-br from-purple-500 to-indigo-500 text-white'}`}>
                                                {member.avatar}
                                            </div>
                                            <div className={`absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full border-2 ${isDark ? 'border-gray-900' : 'border-white'} ${statusCfg.dot}`} />
                                        </div>
                                        <div>
                                            <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{member.name}</h3>
                                            <p className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{member.role}</p>
                                        </div>
                                    </div>
                                    <button className={`p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-all ${isDark ? 'hover:bg-gray-800 text-gray-400' : 'hover:bg-gray-100 text-gray-500'}`}>
                                        <MoreVertical className="h-5 w-5" />
                                    </button>
                                </div>

                                {/* Project badge */}
                                <div className="mb-4">
                                    <span className={`inline-block px-4 py-1.5 rounded-full text-sm font-bold ${isDark ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30' : 'bg-indigo-50 text-indigo-700 border border-indigo-200'}`}>
                                        {member.project}
                                    </span>
                                </div>

                                {/* Skills */}
                                <div className="flex flex-wrap gap-2 mb-5">
                                    {member.skills.map(skill => (
                                        <span key={skill} className={`px-3 py-1 rounded-lg text-sm font-semibold ${isDark ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-gray-700'}`}>
                                            {skill}
                                        </span>
                                    ))}
                                </div>

                                {/* Stats row */}
                                <div className={`grid grid-cols-3 gap-2 mb-5 p-4 rounded-xl ${isDark ? 'bg-gray-800/50' : 'bg-gray-50'}`}>
                                    <div className="text-center">
                                        <p className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{member.activeTasks}</p>
                                        <p className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Active</p>
                                    </div>
                                    <div className="text-center">
                                        <p className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{member.completedTasks}</p>
                                        <p className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Done</p>
                                    </div>
                                    <div className="text-center flex flex-col items-center">
                                        <div className="flex items-center gap-1">
                                            <Star className={`h-4 w-4 ${isDark ? 'text-yellow-400' : 'text-yellow-500'}`} fill="currentColor" />
                                            <p className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{member.rating}</p>
                                        </div>
                                        <p className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Rating</p>
                                    </div>
                                </div>

                                {/* Contact */}
                                <div className={`flex gap-3 pt-4 border-t-2 ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
                                    <a href={`mailto:${member.email}`} className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${isDark ? 'bg-gray-800 text-gray-300 hover:bg-indigo-600/20 hover:text-indigo-400' : 'bg-gray-100 text-gray-700 hover:bg-indigo-50 hover:text-indigo-700'}`}>
                                        <Mail className="h-4 w-4" /> Email
                                    </a>
                                    <a href={`tel:${member.phone}`} className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${isDark ? 'bg-gray-800 text-gray-300 hover:bg-purple-600/20 hover:text-purple-400' : 'bg-gray-100 text-gray-700 hover:bg-purple-50 hover:text-purple-700'}`}>
                                        <Phone className="h-4 w-4" /> Call
                                    </a>
                                </div>
                            </div>
                        );
                    })}

                    {filtered.length === 0 && (
                        <div className={`col-span-full rounded-2xl p-16 text-center ${isDark ? 'bg-gray-900/50 border-2 border-gray-700' : 'bg-white/50 border-2 border-gray-200'}`}>
                            <Users className={`h-14 w-14 mx-auto mb-4 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                            <p className={`text-lg font-bold ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>No members found</p>
                            <p className={`text-base ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Try adjusting your search or filter</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Team;
