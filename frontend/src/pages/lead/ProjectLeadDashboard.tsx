import React from 'react';
import { useAppSelector } from '@/store/hooks';

const ProjectLeadDashboard: React.FC = () => {
  const { user } = useAppSelector((s) => s.auth);
  const { isDark } = useAppSelector((s) => s.theme);

  return (
    <div className="p-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>Project Lead Dashboard</h1>
            <p className={`mt-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Welcome, {user?.name}</p>
          </div>
        </div>
        <div className={`rounded-xl shadow p-6 border ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
          <p className={isDark ? 'text-gray-400' : 'text-gray-500'}>Project management overview.</p>
        </div>
      </div>
    </div>
  );
};

export default ProjectLeadDashboard;
