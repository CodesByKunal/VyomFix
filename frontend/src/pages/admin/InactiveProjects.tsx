import React, { useState } from 'react';
import { Archive, CheckCircle } from 'lucide-react';
import { useAppSelector } from '@/store/hooks';
import { Project, mockProjects } from '@/pages/shared/data/mockProjects';
import ProjectCard from '@/pages/shared/components/ProjectCard';

const InactiveProjectsContent: React.FC = () => {
  const { isDark } = useAppSelector((s) => s.theme);
  const [projects] = useState<Project[]>(mockProjects);
  const inactiveProjects = projects.filter(p => p.status === 'archived');

  const stats = [
    {
      label: 'Completed Projects',
      value: inactiveProjects.length,
      valueColor: isDark ? 'text-green-400' : 'text-green-600',
      icon: <CheckCircle className={`w-5 h-5 ${isDark ? 'text-green-400' : 'text-green-600'}`} />,
      iconBg: isDark ? 'bg-green-600/20' : 'bg-green-50'
    },
    {
      label: 'Total Documents',
      value: inactiveProjects.reduce((sum, p) => sum + p.totalDocuments, 0),
      valueColor: isDark ? 'text-blue-400' : 'text-blue-600',
      icon: <Archive className={`w-5 h-5 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />,
      iconBg: isDark ? 'bg-blue-600/20' : 'bg-blue-50'
    },
  ];

  const cardGrid = 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4';

  return (
    <div className="px-8 py-4">
      <div className="ml-4">
        {/* Page Header */}
        <div className="mb-4">
          <h1 className={`text-2xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>Inactive Projects</h1>
          <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>View all completed and archived aerospace projects</p>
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

        {/* Inactive Projects Grid */}
        <div>
          <SectionHeader label={`ALL COMPLETED PROJECTS (${inactiveProjects.length})`} isDark={isDark} />
          <div className={cardGrid}>
            {inactiveProjects.length > 0 ? (
              inactiveProjects.map(p => (
                <ProjectCard
                  key={p.id}
                  project={p}
                  navigateToDocuments={true}
                />
              ))
            ) : (
              <div className={`col-span-full p-8 text-center rounded-lg ${isDark ? 'bg-gray-800 border border-gray-700' : 'bg-gray-50 border border-gray-200'}`}>
                <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>No completed projects found</p>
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

const InactiveProjects: React.FC = () => <InactiveProjectsContent />;

export default InactiveProjects;
