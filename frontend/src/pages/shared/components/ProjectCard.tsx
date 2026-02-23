import React from 'react';
import { Calendar, Rocket, Users, Image as ImageIcon, FileText } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAppSelector } from '@/store/hooks';
import { Project } from '@/pages/shared/data/mockProjects';
import { formatDate } from '@/utils/formatters';

interface ProjectCardProps {
  project: Project;
  onClick?: (project: Project) => void;
  showViewDocsButton?: boolean;
  navigateToDocuments?: boolean;
}

const InfoRow: React.FC<{ icon: React.ReactNode; label: string; value: string }> = ({ icon, label, value }) => {
  const { isDark } = useAppSelector((s) => s.theme);
  return (
    <div className="flex items-center gap-2 text-sm">
      {icon}
      <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>{label}</span>
      <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{value}</span>
    </div>
  );
};

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick, showViewDocsButton = false, navigateToDocuments = false }) => {
  const { isDark } = useAppSelector((s) => s.theme);
  const navigate = useNavigate();
  const location = useLocation();
  const isArchived = project.status === 'archived';

  // Detect role prefix from current URL path
  const rolePrefix = location.pathname.startsWith('/lead') ? '/lead' : location.pathname.startsWith('/member') ? '/member' : '/admin';

  const handleViewDocs = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(`${rolePrefix}/project-documents/${project.id}`, { state: { project } });
  };

  return (
    <div
      className={`group relative h-[280px] rounded-lg shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md overflow-hidden ${isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100'
        }`}
    >
      <button
        onClick={() => {
          if (onClick) onClick(project);
        }}
        title={project.name}
        className="w-full text-left"
      >
        {/* Project Image */}
        <div className="relative h-32 overflow-hidden">
          {project.projectImage ? (
            <img
              src={project.projectImage}
              alt={project.name}
              className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ${isArchived ? 'grayscale' : ''}`}
            />
          ) : (
            <div className={`w-full h-full flex items-center justify-center ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`}>
              <ImageIcon className={`w-12 h-12 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
            </div>
          )}
          <div className="absolute top-2 right-2">
            <span className={`text-sm font-bold px-3 py-1.5 rounded-full backdrop-blur-sm ${isArchived
              ? (isDark ? 'bg-green-600/90 text-white' : 'bg-green-100/90 text-green-700')
              : (isDark ? 'bg-indigo-600/90 text-white' : 'bg-indigo-100/90 text-indigo-700')
              }`}>
              {isArchived ? 'Completed' : `${project.progress}%`}
            </span>
          </div>
        </div>

        {/* Card Content */}
        <div className="p-4 flex flex-col h-[calc(280px-128px)]">
          <h3 className={`text-base font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`} title={project.name}>
            <span className="block overflow-hidden text-ellipsis" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
              {project.name}
            </span>
          </h3>

          <div className="space-y-2 mb-3 flex-1">
            <InfoRow
              icon={<Calendar className={`w-3.5 h-3.5 flex-shrink-0 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />}
              label={isArchived ? 'Started:' : 'Start:'}
              value={project.initiationDate ? formatDate(project.initiationDate, !isArchived ? { month: 'short', day: 'numeric', year: 'numeric' } : { month: 'short', year: 'numeric' }) : 'N/A'}
            />
            <InfoRow
              icon={<Rocket className={`w-3.5 h-3.5 flex-shrink-0 ${isDark ? 'text-green-400' : 'text-green-600'}`} />}
              label={isArchived ? 'Completed:' : 'Launch:'}
              value={
                isArchived
                  ? (project.completionDate ? formatDate(project.completionDate, { month: 'short', year: 'numeric' }) : 'N/A')
                  : formatDate(project.expectedCompletionDate)
              }
            />
            <InfoRow
              icon={<Users className={`w-3.5 h-3.5 flex-shrink-0 ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`} />}
              label="Team:"
              value={`${project.teamSize} members`}
            />
          </div>

          {/* Progress / Completion Bar */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {isArchived ? 'Status' : 'Progress'}
              </span>
              <span className={`text-sm font-semibold ${isArchived
                ? (isDark ? 'text-green-400' : 'text-green-600')
                : (isDark ? 'text-indigo-400' : 'text-indigo-600')
                }`}>
                {isArchived ? '100%' : `${project.progress}%`}
              </span>
            </div>
            <div className={`w-full h-2 rounded-full overflow-hidden ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`}>
              {isArchived ? (
                <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 w-full" />
              ) : (
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500 relative"
                  style={{ width: `${project.progress}%` }}
                >
                  <div className="absolute inset-0 bg-white/20 animate-pulse" />
                </div>
              )}
            </div>
          </div>
        </div>
      </button>

      {/* View Docs Button - Prominent CTA */}
      {navigateToDocuments && (
        <button
          onClick={handleViewDocs}
          className={`w-full py-2 px-4 font-semibold text-white flex items-center justify-center gap-2 transition-colors ${isDark ? 'bg-indigo-600 hover:bg-indigo-700 text-white' : 'bg-indigo-600 hover:bg-indigo-700 text-white'
            }`}
        >
          <FileText className="w-4 h-4" />
          View All Docs
        </button>
      )}

      {/* View All Docs Button - Shows on hover */}
      {showViewDocsButton && (
        <div
          className={`absolute inset-0 hidden group-hover:flex items-center justify-center gap-2 font-semibold text-white rounded-lg transition-all duration-300 ${isDark ? 'bg-indigo-600/95 hover:bg-indigo-700' : 'bg-indigo-600/95 hover:bg-indigo-700'
            }`}
        >
          <FileText className="w-5 h-5" />
          View All Docs
        </div>
      )}
    </div>
  );
};

export default ProjectCard;
