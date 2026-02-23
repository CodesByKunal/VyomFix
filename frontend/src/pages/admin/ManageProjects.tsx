import React, { useState } from 'react';
import { Plus, Rocket, FileText, TrendingUp } from 'lucide-react';
import { useAppSelector } from '@/store/hooks';
import { Project, mockProjects } from '@/pages/shared/data/mockProjects';
import ProjectCard from '@/pages/shared/components/ProjectCard';
import ProjectDetailsDrawer from './components/ProjectDetailsDrawer';
import CreateProjectModal from './components/CreateProjectModal';

const ManageProjectsContent: React.FC = () => {
  const { isDark } = useAppSelector((s) => s.theme);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDetailsDrawer, setShowDetailsDrawer] = useState(false);
  const [projects] = useState<Project[]>(mockProjects);
  const ongoingProjects = projects.filter(p => p.status === 'ongoing');
  const archivedProjects = projects.filter(p => p.status === 'archived');

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setShowDetailsDrawer(true);
  };

  const stats = [
    { label: 'Ongoing Projects', value: ongoingProjects.length, valueColor: isDark ? 'text-indigo-400' : 'text-indigo-600', icon: <Rocket className={`w-5 h-5 ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`} />, iconBg: isDark ? 'bg-indigo-600/20' : 'bg-indigo-50' },
    { label: 'Archived Projects', value: archivedProjects.length, valueColor: isDark ? 'text-gray-400' : 'text-gray-500', icon: <FileText className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />, iconBg: isDark ? 'bg-gray-700' : 'bg-gray-100' },
    { label: 'Total Projects', value: projects.length, valueColor: isDark ? 'text-white' : 'text-gray-900', icon: <TrendingUp className={`w-5 h-5 ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`} />, iconBg: isDark ? 'bg-indigo-600/20' : 'bg-indigo-50' },
  ];

  const cardGrid = 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4';

  return (
    <div className="px-8 py-4">
      <div className="ml-4">
        {/* Page Header */}
        <div className="mb-4">
          <h1 className={`text-2xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>Manage Projects</h1>
          <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Create and manage aerospace projects</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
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

        {/* Ongoing Projects */}
        <div className="mb-6">
          <SectionHeader label={`ONGOING PROJECTS (${ongoingProjects.length})`} isDark={isDark} />
          <div className={cardGrid}>
            {/* Create Button */}
            <button
              onClick={() => setShowCreateModal(true)}
              className={`group relative h-[280px] rounded-lg border-2 border-dashed transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${isDark ? 'border-gray-600 bg-gray-800 hover:bg-indigo-900/20 hover:border-indigo-500' : 'border-gray-300 bg-white hover:bg-indigo-50 hover:border-indigo-400'
                }`}
            >
              <div className="flex flex-col items-center justify-center h-full gap-3">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${isDark ? 'bg-gray-700 group-hover:bg-indigo-600 group-hover:scale-110' : 'bg-gray-100 group-hover:bg-indigo-600 group-hover:scale-110'
                  }`}>
                  <Plus className={`w-6 h-6 transition-colors ${isDark ? 'text-gray-400 group-hover:text-white' : 'text-gray-600 group-hover:text-white'}`} />
                </div>
                <span className={`text-sm font-semibold transition-colors ${isDark ? 'text-gray-300 group-hover:text-indigo-400' : 'text-gray-700 group-hover:text-indigo-600'}`}>
                  Create Project
                </span>
              </div>
            </button>
            {ongoingProjects.map(p => <ProjectCard key={p.id} project={p} onClick={handleProjectClick} />)}
          </div>
        </div>

        {/* Archived Projects */}
        <div>
          <SectionHeader label={`ARCHIVED PROJECTS (${archivedProjects.length})`} isDark={isDark} />
          <div className={cardGrid}>
            {archivedProjects.map(p => <ProjectCard key={p.id} project={p} onClick={handleProjectClick} />)}
          </div>
        </div>
      </div>

      {showDetailsDrawer && selectedProject && (
        <ProjectDetailsDrawer project={selectedProject} onClose={() => setShowDetailsDrawer(false)} />
      )}

      {showCreateModal && (
        <CreateProjectModal onClose={() => setShowCreateModal(false)} />
      )}
    </div>
  );
};

const SectionHeader: React.FC<{ label: string; isDark: boolean }> = ({ label, isDark }) => (
  <div className="flex items-center gap-3 mb-4">
    <h2 className={`text-sm font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{label}</h2>
    <div className={`flex-1 h-px ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`} />
  </div>
);

const ManageProjects: React.FC = () => <ManageProjectsContent />;

export default ManageProjects;