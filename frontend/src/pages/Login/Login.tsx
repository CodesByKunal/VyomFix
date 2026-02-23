import React, { useState } from 'react';
import { User, Lock, Eye, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { loginAttempt, validateLogin, roleForUserId } from '@/store/slices/authSlice';
import { ROLE_DEFAULT_ROUTE } from '@/types';

const MAX_ATTEMPTS = 3;

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { isDark } = useAppSelector((s) => s.theme);
  const [formData, setFormData] = useState({ userId: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [error, setError] = useState('');
  const [shake, setShake] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLocked) return;

    if (!formData.userId.trim() || formData.userId.length < 3) {
      setError('User ID must be at least 3 characters');
      triggerShake();
      return;
    }
    if (!formData.password || formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      triggerShake();
      return;
    }  

    const result = validateLogin(formData);
    if (result.success) {
      dispatch(loginAttempt(formData));
      const role = roleForUserId(formData.userId);
      navigate(role ? ROLE_DEFAULT_ROUTE[role] : '/login');
    } else {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);

      if (newAttempts >= MAX_ATTEMPTS) {
        setIsLocked(true);
        setError('Maximum login attempts exceeded. Please contact administration.');
      } else {
        setError(`Incorrect credentials. ${MAX_ATTEMPTS - newAttempts} attempt${MAX_ATTEMPTS - newAttempts > 1 ? 's' : ''} remaining.`);
      }
      triggerShake();
    }
  };

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  return (
    <div className={`min-h-[calc(100vh-4rem)] flex flex-col ${isDark ? 'bg-gray-950' : 'bg-gray-50'}`}>
      <div className="flex flex-1">
        {/* LEFT SIDE - Rocket Image - ALWAYS VISIBLE */}
        <div 
          className="w-1/2 relative bg-top bg-cover bg-contain"
          style={{ backgroundImage: 'url("/assets/images/login.jpg")' }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-purple-600/10"></div>
        </div>

        {/* RIGHT SIDE - Login Form */}
        <div className="w-1/2 flex items-center justify-center p-12">
          <div className={`w-full max-w-2xl max-h-2xl rounded-2xl shadow-xl border p-10 space-y-8 ${
            isDark
              ? 'bg-gray-900 border-gray-700'
              : 'bg-white border-gray-100'
          }`}>
            {/* Logo */}
            <img 
              src="/assets/images/logo.png"
              alt="Vyomfix Logo" 
              className="h-20 w-auto object-contain mx-auto mb-8"
            />

            <h1 className={`text-4xl font-semibold text-center mb-3 ${isDark ? 'text-white' : 'text-gray-800'}`}>Welcome Back</h1>
            <p className={`text-lg text-center ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Please login to continue</p>

            <form onSubmit={handleSubmit} className={`${shake ? 'animate-shake' : ''} space-y-7`}>
              {/* User ID */}
              <div className="mb-6">
                <label htmlFor="userId" className={`block text-base font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  User ID
                </label>
                <div className="relative">
                  <User className={`absolute left-4 top-19 -translate-y-1/2 h-6 w-6 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                  <input
                    id="userId"
                    name="userId"
                    type="text"
                    value={formData.userId}
                    onChange={handleChange}
                    disabled={isLocked}
                    placeholder="Enter your user ID"
                    className={`w-full h-20 pl-14 pr-4 border rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:cursor-not-allowed ${
                      isDark
                        ? 'bg-gray-800 border-gray-600 text-white placeholder:text-gray-500 disabled:bg-gray-700'
                        : 'bg-white border-gray-300 text-gray-900 placeholder:text-gray-400 disabled:bg-gray-100'
                    }`}
                  />
                </div>
              </div>

              {/* Password */}
              <div className="mb-6">
                <label htmlFor="password" className={`block text-base font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Password
                </label>
                <div className="relative">
                  <Lock className={`absolute left-4 top-19 -translate-y-1/2 h-6 w-6 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={handleChange}
                    disabled={isLocked}
                    placeholder="Enter your password"
                    className={`w-full h-20 pl-14 pr-12 border rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:cursor-not-allowed ${
                      isDark
                        ? 'bg-gray-800 border-gray-600 text-white placeholder:text-gray-500 disabled:bg-gray-700'
                        : 'bg-white border-gray-300 text-gray-900 placeholder:text-gray-400 disabled:bg-gray-100'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={isLocked}
                    className={`absolute right-4 top-19 -translate-y-1/2 disabled:cursor-not-allowed ${
                      isDark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {showPassword ? <EyeOff className="h-8 w-6" /> : <Eye className="h-8 w-6" />}
                  </button>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className={`text-lg mb-4 p-3 rounded-lg text-base ${
                  isLocked
                    ? isDark
                      ? 'bg-red-900/40 text-red-300 border border-red-700'
                      : 'bg-red-50 text-red-800 border border-red-200'
                    : isDark
                      ? 'bg-yellow-900/40 text-yellow-300 border border-yellow-700'
                      : 'bg-yellow-50 text-yellow-800 border border-yellow-200'
                }`}>
                  {error}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLocked}
                className="w-full h-18 bg-blue-600 hover:bg-blue-700 text-white text-base font-semibold rounded-lg transition-all hover:shadow-lg disabled:bg-gray-400 disabled:cursor-not-allowed disabled:hover:shadow-none"
              >
                {isLocked ? 'Account Locked' : 'Sign In'}
              </button>

              {/* Attempts Counter */}
              {attempts > 0 && !isLocked && (
                <div className={`mt-4 text-lg text-center text-base ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  Login attempts: <span className="font-semibold text-red-600">{attempts}/{MAX_ATTEMPTS}</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
          20%, 40%, 60%, 80% { transform: translateX(10px); }
        }
        .animate-shake {
          animation: shake 0.5s;
        }
      `}</style>
    </div>
  );
};

export default Login;