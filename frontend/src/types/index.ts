/**
 * Shared TypeScript types used across the application.
 */

// ── Auth Types ─────────────────────────────────────────────────────────────
export type UserRole = 'super_admin' | 'project_lead' | 'team_member';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface LoginCredentials {
  userId: string;
  password: string;
}

export interface LoginResult {
  success: boolean;
  error?: string;
  user?: AuthUser;
}

// ── Theme Types ────────────────────────────────────────────────────────────
export type Theme = 'dark' | 'light';

// ── Dashboard Types ────────────────────────────────────────────────────────
export interface DashboardProject {
  id: string;
  name: string;
  progress: number;
}

export interface Alert {
  id: string;
  type: 'warning' | 'info' | 'success' | 'error';
  message: string;
  timestamp: string; // ISO string for serialisability
}

export interface Activity {
  id: string;
  user: string;
  avatar: string;
  action: string;
  timestamp: string; // ISO string for serialisability
}

export interface QuickStat {
  id: string;
  label: string;
  value: string;
  icon: string;
  color: string;
  trend: string;
  trendUp: boolean;
}

export interface EmployeeDistribution {
  name: string;
  value: number;
  color: string;
}

export interface WeeklyCost {
  week: string;
  budget: number;
  spent: number;
}

// ── Project Types (Manage Projects) ────────────────────────────────────────
export interface Project {
  id: string;
  name: string;
  status: 'ongoing' | 'archived';
  lead: string;
  teamSize: number;
  activeParticipants: number;
  progress: number;
  totalBudget: number;
  spentTillNow: number;
  expectedCost: number;
  totalDocuments: number;
  issuesRemaining: number;
  expectedCompletionDate: string;
  completionDate?: string;
  missionType: string;
  department: string;
  initiationDate: string;
  projectImage?: string;
}

// ── Route constants ────────────────────────────────────────────────────────
export const ROLE_DEFAULT_ROUTE: Record<UserRole, string> = {
  super_admin: '/admin/dashboard',
  project_lead: '/lead/active-docs',
  team_member: '/member/active-docs',
};
