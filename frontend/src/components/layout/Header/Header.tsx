import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Moon, Sun, Bell, Settings, Menu, User, LogOut } from 'lucide-react';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { toggleTheme } from '@/store/slices/themeSlice';
import { logout } from '@/store/slices/authSlice';

const logo = '/assets/images/logo.png';

interface HeaderProps {
  onMenuToggle?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuToggle }) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { isDark } = useAppSelector((s) => s.theme);
  const { user, isAuthenticated } = useAppSelector((s) => s.auth);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const settingsRef = useRef<HTMLDivElement>(null);

  const location = useLocation();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setShowNotifications(false);
      if (settingsRef.current && !settingsRef.current.contains(e.target as Node)) setShowSettings(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close dropdowns on any route change (login, navigation, etc.)
  useEffect(() => {
    setShowSettings(false);
    setShowNotifications(false);
  }, [location.pathname]);

  const handleLogout = () => { setShowSettings(false); dispatch(logout()); navigate('/login'); };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between px-4 border-b backdrop-blur-md bg-gray-950 border-gray-800"
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      {/* LEFT: hamburger (mobile) + logo */}
      <div className="flex items-center gap-3">
        {isAuthenticated && (
          <button
            onClick={onMenuToggle}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-800 text-gray-200"
          >
            <Menu className="h-5 w-5" />
          </button>
        )}
        <img src={logo} alt="Vyomfix" className="h-9 w-auto cursor-pointer" onClick={() => navigate('/')} />
        <span className="text-lg font-semibold tracking-tight hidden sm:inline text-white">
          Vyomfix
        </span>
      </div>

      {/* RIGHT: actions */}
      <div className="flex items-center gap-2">
        {/* Theme toggle — always visible */}
        <button
          onClick={() => dispatch(toggleTheme())}
          className="p-2 rounded-lg transition-colors hover:bg-gray-800 text-white"
          title={isDark ? 'Light mode' : 'Dark mode'}
        >
          {isDark ? <Sun className="h-5 w-5 header-action-icon" /> : <Moon className="h-5 w-5 header-action-icon" />}
        </button>

        {/* Authenticated-only controls */}
        {isAuthenticated && (
          <>
            {/* Notifications */}
            <div ref={notifRef} className="relative">
              <button
                onClick={() => { setShowNotifications(v => !v); setShowSettings(false); }}
                className="p-2 rounded-lg transition-colors relative hover:bg-gray-800 text-white"
                title="Notifications"
              >
                <Bell className="h-5 w-5 header-action-icon" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-gray-950" />
              </button>
              {showNotifications && (
                <div
                  className="absolute right-0 mt-2 w-72 rounded-xl shadow-lg border z-50"
                  style={{
                    background: isDark ? '#23272f' : '#fff',
                    color: isDark ? '#e5e7eb' : '#222',
                    borderColor: isDark ? '#374151' : '#e5e7eb',
                    backdropFilter: 'none',
                    WebkitBackdropFilter: 'none',
                  }}
                >
                  <div className="px-3 py-2.5 border-b" style={{ borderColor: isDark ? '#374151' : '#e5e7eb' }}>
                    <h3
                      className="font-semibold text-sm"
                      style={{ color: isDark ? '#e5e7eb' : '#374151', fontWeight: 600 }}
                    >
                      Notifications
                    </h3>
                  </div>
                  <div className="p-2">
                    <p
                      className="text-xs py-6 text-center"
                      style={{ color: isDark ? '#9ca3af' : '#6b7280' }}
                    >
                      No new notifications
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Settings */}
            <div ref={settingsRef} className="relative">
              <button
                onClick={() => { setShowSettings(v => !v); setShowNotifications(false); }}
                className="p-2 rounded-lg transition-colors hover:bg-gray-800"
                title="Settings"
              >
                <Settings className="h-5 w-5 header-action-icon" style={{ color: isDark ? '#e5e7eb' : '#374151', stroke: isDark ? '#e5e7eb' : '#374151' }} />
              </button>
              {showSettings && (
                <div
                  className="absolute right-0 mt-2 w-44 rounded-xl shadow-lg border z-50 header-dropdown"
                  style={{
                    background: isDark ? '#23272f' : '#fff',
                    color: isDark ? '#e5e7eb' : '#222',
                    borderColor: isDark ? '#374151' : '#e5e7eb',
                    backdropFilter: 'none',
                    WebkitBackdropFilter: 'none',
                  }}
                >
                  <button
                    onClick={() => { navigate('/profile'); setShowSettings(false); }}
                    className={`w-full flex items-center gap-2 px-3 py-2.5 text-sm rounded-t-xl header-dropdown ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
                    style={{ color: isDark ? '#e5e7eb' : '#222', background: isDark ? '#23272f' : '#fff' }}
                  >
                    <User className="h-4 w-4 header-dropdown" style={{ color: isDark ? '#e5e7eb' : '#222', stroke: isDark ? '#e5e7eb' : '#222' }} /> Profile
                  </button>
                  <div className="border-t header-dropdown" style={{ borderColor: isDark ? '#374151' : '#e5e7eb', background: isDark ? '#23272f' : '#fff' }} />
                  <button
                    onClick={handleLogout}
                    className={`w-full flex items-center gap-2 px-3 py-2.5 text-sm hover:bg-red-500/10 rounded-b-xl header-dropdown ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
                    style={{ color: '#f87171', background: isDark ? '#23272f' : '#fff' }}
                  >
                    <LogOut className="h-4 w-4 header-dropdown" style={{ color: '#f87171', stroke: '#f87171' }} /> Logout
                  </button>
                </div>
              )}
            </div>

            {/* Separator + user avatar */}
            {user && (
              <div className="hidden sm:flex items-center gap-2 ml-2 pl-3 border-l border-gray-700">
                <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-semibold">
                  {user.name?.split(' ').map(n => n[0]).join('').slice(0, 2) || 'U'}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </header>
  );
};
