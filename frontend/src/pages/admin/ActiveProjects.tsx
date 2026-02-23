import React, { useState } from 'react';
import { Rocket, TrendingUp } from 'lucide-react';
import { useAppSelector } from '@/store/hooks';
import { Project, mockProjects } from '@/pages/shared/data/mockProjects';
import ProjectCard from '@/pages/shared/components/ProjectCard';

const ActiveProjectsContent: React.FC = () => {
  const { isDark } = useAppSelector((s) => s.theme);
  const [projects] = useState<Project[]>(mockProjects);
  const activeProjects = projects.filter(p => p.status === 'ongoing');

  const stats = [
    {
      label: 'Active Projects',
      value: activeProjects.length,
      valueColor: isDark ? 'text-indigo-400' : 'text-indigo-600',
      icon: <Rocket className={`w-5 h-5 ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`} />,
      iconBg: isDark ? 'bg-indigo-600/20' : 'bg-indigo-50'
    },
    {
      label: 'Avg Progress',
      value: activeProjects.length > 0
        ? Math.round(activeProjects.reduce((sum, p) => sum + p.progress, 0) / activeProjects.length) + '%'
        : '0%',
      valueColor: isDark ? 'text-purple-400' : 'text-purple-600',
      icon: <TrendingUp className={`w-5 h-5 ${isDark ? 'text-purple-400' : 'text-purple-600'}`} />,
      iconBg: isDark ? 'bg-purple-600/20' : 'bg-purple-50'
    },
  ];

  const cardGrid = 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4';

  return (
    <div className="px-8 py-4">
      <div className="ml-4">
        {/* Page Header */}
        <div className="mb-4">
          <h1 className={`text-2xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>Active Projects</h1>
          <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Browse all ongoing aerospace projects</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
          {stats.map(s => (
            <div key={s.label} className={`rounded-lg shadow-sm p-4 ${isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100'}`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-sm font-medium mb-0.5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{s.label}</p>
                  <p className={`text-3xl font-bold ${s.valueColor}`}>{s.value}</p>
                </div>
                <div className={`p-2 rounded-lg ${s.iconBg}`}>{s.icon}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Active Projects Grid */}
        <div>
          <SectionHeader label={`ALL ACTIVE PROJECTS (${activeProjects.length})`} isDark={isDark} />
          <div className={cardGrid}>
            {activeProjects.length > 0 ? (
              activeProjects.map(p => (
                <ProjectCard
                  key={p.id}
                  project={p}
                  navigateToDocuments={true}
                />
              ))
            ) : (
              <div className={`col-span-full p-8 text-center rounded-lg ${isDark ? 'bg-gray-800 border border-gray-700' : 'bg-gray-50 border border-gray-200'}`}>
                <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>No active projects found</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const SectionHeader: React.FC<{ label: string; isDark: boolean }> = ({ label, isDark }) => (
  <div className="flex items-center gap-3 mb-4">
    <h2 className={`text-sm font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{label}</h2>
    <div className={`flex-1 h-px ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`} />
  </div>
);

const ActiveProjects: React.FC = () => <ActiveProjectsContent />;

export default ActiveProjects;
