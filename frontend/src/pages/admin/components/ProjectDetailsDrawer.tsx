import React from 'react';
import { X, Users, DollarSign, FileText, AlertCircle, Calendar, Clock, Image as ImageIcon } from 'lucide-react';
import { useAppSelector } from '@/store/hooks';
import { Project } from '@/pages/shared/data/mockProjects';
import { formatDate } from '@/utils/formatters';

interface ProjectDetailsDrawerProps {
  project: Project;
  onClose: () => void;
}

const ProjectDetailsDrawer: React.FC<ProjectDetailsDrawerProps> = ({ project, onClose }) => {
  const { isDark } = useAppSelector((s) => s.theme);

  const budgetPercent = (project.spentTillNow / project.totalBudget) * 100;
  const participationPercent = (project.activeParticipants / project.teamSize) * 100;
  const isArchived = project.status === 'archived';

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 transition-opacity animate-fadeIn"
        onClick={onClose}
      />

      {/* Centered Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          className={`relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl transform transition-all animate-scaleIn ${isDark ? 'bg-gray-900' : 'bg-white'
            }`}
          style={{ fontFamily: 'Inter, sans-serif' }}
        >

          {/* Hero Image Section */}
          <div className="relative h-56 overflow-hidden rounded-t-2xl">
            {project.projectImage ? (
              <img
                src={project.projectImage}
                alt={project.name}
                className={`w-full h-full object-cover ${isArchived ? 'grayscale' : ''}`}
              />
            ) : (
              <div className={`w-full h-full flex items-center justify-center ${isDark ? 'bg-gray-800' : 'bg-gray-200'}`}>
                <ImageIcon className={`w-16 h-16 ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
              </div>
            )}
            {/* Gradient overlay */}
            <div className={`absolute inset-0 bg-gradient-to-t ${isDark ? 'from-gray-900 via-gray-900/60 to-transparent' : 'from-white via-white/60 to-transparent'}`} />

            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-3 rounded-full bg-white/90 hover:bg-white transition-colors shadow-lg"
            >
              <X className="w-6 h-6 text-purple-700" />
            </button>

            {/* Status badge */}
            <div className="absolute top-4 left-4">
              <span className={`text-sm font-bold px-3 py-1.5 rounded-full backdrop-blur-sm ${isArchived
                  ? 'bg-green-600/90 text-white'
                  : 'bg-indigo-600/90 text-white'
                }`}>
                {isArchived ? 'Completed' : `${project.progress}% Complete`}
              </span>
            </div>

            {/* Title overlaid at bottom of hero */}
            <div className="absolute bottom-4 left-6 right-6">
              <h3 className="text-2xl font-bold text-white drop-shadow-lg mb-1">
                {project.name}
              </h3>
              <div className="flex items-center gap-3 text-white/80">
                <span className="text-sm">{project.missionType}</span>
                <span className="w-1 h-1 rounded-full bg-white/60" />
                <span className="text-sm">{project.department}</span>
                <span className="w-1 h-1 rounded-full bg-white/60" />
                <div className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span className="text-sm">Updated 2h ago</span>
                </div>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="px-6 pt-4">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className={`font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Overall Progress</span>
              <span className={`font-bold ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`}>{project.progress}%</span>
            </div>
            <div className={`w-full h-3 rounded-full overflow-hidden ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`}>
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all rounded-full"
                style={{ width: `${project.progress}%` }}
              />
            </div>
          </div>

          {/* Content Grid — Two columns on larger sizes */}
          <div className="p-6 space-y-5">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Team Analytics */}
              <Cluster isDark={isDark} color="indigo" icon={<Users className="w-4 h-4" />} title="Team Analytics">
                <div className="space-y-3">
                  <LabelValue isDark={isDark} label="Project Lead" value={project.lead} />
                  <LabelValue isDark={isDark} label="Team Size" value={`${project.teamSize} members`} />
                  <div>
                    <p className={`text-sm mb-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Active Participants</p>
                    <div className="flex items-center gap-2">
                      <ProgressBar isDark={isDark} percent={participationPercent} color="green" />
                      <span className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{project.activeParticipants}</span>
                    </div>
                  </div>
                </div>
              </Cluster>

              {/* Project Health */}
              <Cluster isDark={isDark} color="amber" icon={<AlertCircle className="w-4 h-4" />} title="Project Health">
                <div className="space-y-3">
                  <div>
                    <p className={`text-sm mb-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Total Documents</p>
                    <div className="flex items-center gap-2">
                      <FileText className={`w-5 h-5 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
                      <p className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{project.totalDocuments}</p>
                    </div>
                  </div>
                  <div>
                    <p className={`text-sm mb-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Issues Remaining</p>
                    <div className="flex items-center gap-2">
                      <AlertCircle className={`w-5 h-5 ${project.issuesRemaining > 0 ? 'text-amber-500' : isDark ? 'text-green-400' : 'text-green-600'}`} />
                      <p className={`text-xl font-bold ${project.issuesRemaining > 0 ? 'text-amber-500' : isDark ? 'text-green-400' : 'text-green-600'}`}>
                        {project.issuesRemaining}
                      </p>
                    </div>
                  </div>
                </div>
              </Cluster>
            </div>

            {/* Financial Tracking — full width */}
            <Cluster isDark={isDark} color="green" icon={<DollarSign className="w-4 h-4" />} title="Financial Tracking">
              <div className="grid grid-cols-3 gap-4">
                <FinanceCard isDark={isDark} label="Total Budget" value={project.totalBudget} color="blue" />
                <FinanceCard isDark={isDark} label="Spent" value={project.spentTillNow} color="green" />
                <FinanceCard isDark={isDark} label="Expected" value={project.expectedCost} color="purple" />
              </div>
              <div className="mt-3">
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Budget Utilization</span>
                  <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{budgetPercent.toFixed(1)}%</span>
                </div>
                <ProgressBar isDark={isDark} percent={budgetPercent} color="green" />
              </div>
            </Cluster>

            {/* Timeline — full width */}
            <Cluster isDark={isDark} color="gray" icon={<Calendar className="w-4 h-4" />} title="Timeline & Milestones">
              <div className="space-y-3">
                {project.initiationDate && (
                  <div className={`flex items-center justify-between pb-3 border-b ${isDark ? 'border-gray-600' : 'border-gray-200'}`}>
                    <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Initiation Date</span>
                    <span className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {formatDate(project.initiationDate)}
                    </span>
                  </div>
                )}
                {project.completionDate && (
                  <div className={`flex items-center justify-between pb-3 border-b ${isDark ? 'border-gray-600' : 'border-gray-200'}`}>
                    <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Completion Date</span>
                    <span className={`text-sm font-semibold flex items-center gap-2 ${isDark ? 'text-green-400' : 'text-green-600'}`}>
                      <div className="w-2 h-2 bg-green-500 rounded-full" />
                      {formatDate(project.completionDate)}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Expected Completion</span>
                  <span className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {formatDate(project.expectedCompletionDate)}
                  </span>
                </div>
              </div>
            </Cluster>
          </div>
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes scaleIn { from { opacity: 0; transform: scale(0.92); } to { opacity: 1; transform: scale(1); } }
        .animate-fadeIn { animation: fadeIn 0.2s ease-out; }
        .animate-scaleIn { animation: scaleIn 0.3s cubic-bezier(0.16, 1, 0.3, 1); }
      `}</style>
    </>
  );
};

/* ── Reusable sub-components ─────────────────────────────────── */

const clusterColors: Record<string, { dark: string; light: string; textDark: string; textLight: string }> = {
  indigo: { dark: 'bg-indigo-900/20 border border-indigo-800/30', light: 'bg-indigo-50/50 border border-indigo-100', textDark: 'text-indigo-300', textLight: 'text-indigo-700' },
  green: { dark: 'bg-green-900/20 border border-green-800/30', light: 'bg-green-50/50 border border-green-100', textDark: 'text-green-300', textLight: 'text-green-700' },
  amber: { dark: 'bg-amber-900/20 border border-amber-800/30', light: 'bg-amber-50/50 border border-amber-100', textDark: 'text-amber-300', textLight: 'text-amber-700' },
  gray: { dark: 'bg-gray-700/50 border border-gray-600', light: 'bg-gray-50 border border-gray-200', textDark: 'text-gray-300', textLight: 'text-gray-700' },
};

const Cluster: React.FC<{ isDark: boolean; color: string; icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ isDark, color, icon, title, children }) => {
  const c = clusterColors[color];
  return (
    <div className={`rounded-lg p-5 ${isDark ? c.dark : c.light}`}>
      <h4 className={`text-sm font-bold tracking-wide uppercase mb-4 flex items-center gap-2 ${isDark ? c.textDark : c.textLight}`}>
        {icon} {title}
      </h4>
      {children}
    </div>
  );
};

const LabelValue: React.FC<{ isDark: boolean; label: string; value: string }> = ({ isDark, label, value }) => (
  <div>
    <p className={`text-sm mb-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{label}</p>
    <p className={`text-base font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{value}</p>
  </div>
);

const ProgressBar: React.FC<{ isDark: boolean; percent: number; color: string }> = ({ isDark, percent, color }) => (
  <div className={`w-full h-2 rounded-full overflow-hidden ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`}>
    <div
      className={`h-full bg-gradient-to-r ${color === 'green' ? 'from-green-500 to-emerald-500' : 'from-indigo-500 to-purple-500'}`}
      style={{ width: `${percent}%` }}
    />
  </div>
);

const FINANCE_COLOR_MAP: Record<string, { darkBg: string; lightBg: string; darkLabel: string; lightLabel: string; darkValue: string; lightValue: string }> = {
  green: { darkBg: 'bg-green-900/30', lightBg: 'bg-green-50', darkLabel: 'text-green-300', lightLabel: 'text-green-700', darkValue: 'text-green-400', lightValue: 'text-green-600' },
  red: { darkBg: 'bg-red-900/30', lightBg: 'bg-red-50', darkLabel: 'text-red-300', lightLabel: 'text-red-700', darkValue: 'text-red-400', lightValue: 'text-red-600' },
  blue: { darkBg: 'bg-blue-900/30', lightBg: 'bg-blue-50', darkLabel: 'text-blue-300', lightLabel: 'text-blue-700', darkValue: 'text-blue-400', lightValue: 'text-blue-600' },
  indigo: { darkBg: 'bg-indigo-900/30', lightBg: 'bg-indigo-50', darkLabel: 'text-indigo-300', lightLabel: 'text-indigo-700', darkValue: 'text-indigo-400', lightValue: 'text-indigo-600' },
};

const FinanceCard: React.FC<{ isDark: boolean; label: string; value: number; color: string }> = ({ isDark, label, value, color }) => {
  const c = FINANCE_COLOR_MAP[color] ?? FINANCE_COLOR_MAP.green;
  const bg = isDark ? c.darkBg : c.lightBg;
  const textLabel = isDark ? c.darkLabel : c.lightLabel;
  const textValue = isDark ? c.darkValue : c.lightValue;
  return (
    <div className={`rounded-lg p-3 ${bg}`}>
      <p className={`text-sm mb-1 ${textLabel}`}>{label}</p>
      <p className={`text-base font-bold ${textValue}`}>${value.toLocaleString()}</p>
    </div>
  );
};

export default ProjectDetailsDrawer;
