import React from 'react';
import { useAppSelector } from '@/store/hooks';
import type { DashboardProject } from '@/types';

interface OngoingProjectsWidgetProps {
  projects: DashboardProject[];
}

const OngoingProjectsWidget: React.FC<OngoingProjectsWidgetProps> = ({ projects }) => {
  const { isDark } = useAppSelector((s) => s.theme);

  return (
    <div
      className={`
        rounded-lg p-3 border transition-colors duration-150 h-full flex flex-col
        ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-[#E5E7EB] shadow-[0_1px_3px_0_rgba(0,0,0,0.06)]'}
      `}
    >
      <h2 className={`text-sm font-semibold mb-2 normal-case ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>
        Ongoing Projects
      </h2>

      <div className="space-y-3 flex-1 min-h-0 overflow-y-auto">
        {projects.map((project) => (
          <div key={project.id}>
            <div className="flex items-center justify-between mb-1">
              <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                {project.name}
              </span>
              <span className={`text-xs font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                {project.progress}%
              </span>
            </div>
            <div className={`h-2 rounded-full overflow-hidden ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`}>
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500"
                style={{ width: `${project.progress}%` }}
                role="progressbar"
                aria-valuenow={project.progress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${project.name} progress`}
              />
            </div>
          </div>
        ))}
      </div>

      <button
        className={`
          w-full mt-3 py-1.5 rounded-lg text-xs font-medium
          border transition-all duration-200
          ${isDark
            ? 'border-gray-600 text-gray-300 hover:bg-gray-700'
            : 'border-gray-300 text-gray-600 hover:bg-gray-50'
          }
        `}
      >
        Show All
      </button>
    </div>
  );
};

export default OngoingProjectsWidget;
