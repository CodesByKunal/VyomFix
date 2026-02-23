import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '@/store/hooks';

export const NotFound: React.FC = () => {
  const navigate = useNavigate();
  const { isDark } = useAppSelector((s) => s.theme);

  return (
    <div className={`min-h-screen flex items-center justify-center p-8 ${isDark ? 'bg-transparent' : 'bg-gray-50'}`}>
      <div className="text-center">
        <h1 className={`text-6xl font-bold mb-4 ${isDark ? 'text-gray-600' : 'text-gray-300'}`}>404</h1>
        <h2 className={`text-2xl font-semibold mb-2 ${isDark ? 'text-white' : 'text-gray-800'}`}>Page Not Found</h2>
        <p className={`mb-6 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>The page you're looking for doesn't exist.</p>
        <button onClick={() => navigate('/login')} className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          Go Home
        </button>
      </div>
    </div>
  );
};

export default NotFound;
