import React from 'react';
import { useAppSelector } from '@/store/hooks';

const OrganizationOverview: React.FC = () => {
  const { isDark } = useAppSelector((s) => s.theme);
  return (
    <div className={`min-h-screen p-8 ${isDark ? 'bg-transparent' : 'bg-gray-50'}`}>
      <div className="max-w-5xl mx-auto">
        <h1 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-800'}`}>Organization Overview</h1>
        <div className={`rounded-xl shadow p-6 border ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
          <p className={isDark ? 'text-gray-400' : 'text-gray-500'}>Organization overview will appear here.</p>
        </div>
      </div>
    </div>
  );
};

export default OrganizationOverview;
