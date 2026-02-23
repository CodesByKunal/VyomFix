import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from '@/components/layout/Header/Header';
import Sidebar from '@/components/layout/Sidebar/Sidebar';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { toggleSidebar, toggleSidebarCollapse, setSidebarOpen } from '@/store/slices/uiSlice';

/**
 * Persistent shell for the entire app.
 *
 * - Header is ALWAYS visible (h-16 / 64px, fixed top).
 * - Sidebar is only visible when the user is authenticated.
 * - Content area accounts for header (pt-16) and sidebar (ml-16 / ml-64).
 */
const MainLayout: React.FC = () => {
  const dispatch = useAppDispatch();
  const { isAuthenticated, user } = useAppSelector((s) => s.auth);
  const { isDark } = useAppSelector((s) => s.theme);
  const { sidebarOpen, sidebarCollapsed } = useAppSelector((s) => s.ui);

  const showSidebar = isAuthenticated && !!user;

  // Determine left margin for content when sidebar is visible
  const contentMargin = showSidebar
    ? sidebarCollapsed
      ? 'lg:ml-16'
      : 'lg:ml-64'
    : '';

  return (
    <div
      className={`dashboard-scope min-h-screen ${isDark ? 'bg-black text-white' : 'bg-gray-50 text-gray-900'}`}
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      <Header onMenuToggle={() => dispatch(toggleSidebar())} />

      {showSidebar && user && (
        <Sidebar
          role={user.role}
          open={sidebarOpen}
          onClose={() => dispatch(setSidebarOpen(false))}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => dispatch(toggleSidebarCollapse())}
        />
      )}

      <main className={`pt-16 min-h-screen transition-all duration-300 ${contentMargin}`}>
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
