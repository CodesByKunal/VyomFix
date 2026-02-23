import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAppSelector } from '@/store/hooks';
import { ROLE_DEFAULT_ROUTE } from '@/types';

/**
 * For pages like /login that should only be visible when NOT authenticated.
 * Redirects authenticated users to their role-based dashboard.
 */
export const PublicRoute: React.FC = () => {
  const { user, isAuthenticated } = useAppSelector((s) => s.auth);

  if (isAuthenticated && user) {
    return <Navigate to={ROLE_DEFAULT_ROUTE[user.role]} replace />;
  }

  return <Outlet />;
};
