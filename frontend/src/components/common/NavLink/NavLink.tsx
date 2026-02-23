import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './NavLink.css';

export interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export const NavLink: React.FC<NavLinkProps> = ({
  href,
  children,
  className = '',
}) => {
  const location = useLocation();
  const isActive = location.pathname === href;

  return (
    <Link
      to={href}
      className={`nav-link ${isActive ? 'nav-link-active' : ''} ${className}`}
    >
      {children}
    </Link>
  );
};
