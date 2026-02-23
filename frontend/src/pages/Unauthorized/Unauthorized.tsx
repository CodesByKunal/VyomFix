import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '@/store/hooks';
import { ROLE_DEFAULT_ROUTE } from '@/types';

const Unauthorized: React.FC = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAppSelector((s) => s.auth);
  const { isDark } = useAppSelector((s) => s.theme);

  const handleGoBack = () => {
    if (isAuthenticated && user) {
      navigate(ROLE_DEFAULT_ROUTE[user.role]);
    } else {
      navigate('/login');
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center p-8 ${isDark ? 'bg-transparent' : 'bg-gray-50'}`}>
      <div className="text-center">
        <h1 className="text-6xl font-bold text-red-500 mb-4">403</h1>
        <h2 className={`text-2xl font-semibold mb-2 ${isDark ? 'text-white' : 'text-gray-800'}`}>Access Denied</h2>
        <p className={`mb-6 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>You don't have permission to view this page.</p>
        <button onClick={handleGoBack} className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          Go to Dashboard
        </button>
      </div>
    </div>
  );
};

export default Unauthorized;
