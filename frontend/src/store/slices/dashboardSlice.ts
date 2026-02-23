import { createSlice } from '@reduxjs/toolkit';
import type {
  DashboardProject,
  Alert,
  Activity,
  QuickStat,
  EmployeeDistribution,
  WeeklyCost,
} from '@/types';

// ── Mock data (will be replaced by API calls) ─────────────────────────────
const MOCK_PROJECTS: DashboardProject[] = [
  { id: '1', name: 'Project Alpha', progress: 10 },
  { id: '2', name: 'Project Beta', progress: 67 },
  { id: '3', name: 'Project Gamma', progress: 55 },
];

const MOCK_ALERTS: Alert[] = [
  { id: '1', type: 'warning', message: 'Project deadline approaching', timestamp: new Date(Date.now() - 5 * 60_000).toISOString() },
  { id: '2', type: 'info', message: 'New document uploaded', timestamp: new Date(Date.now() - 30 * 60_000).toISOString() },
  { id: '3', type: 'success', message: 'User access request approved', timestamp: new Date(Date.now() - 2 * 3_600_000).toISOString() },
  { id: '4', type: 'error', message: 'Budget threshold reached', timestamp: new Date(Date.now() - 5 * 3_600_000).toISOString() },
  { id: '5', type: 'warning', message: 'Task completion rate low', timestamp: new Date(Date.now() - 8 * 3_600_000).toISOString() },
];

const MOCK_ACTIVITIES: Activity[] = [
  { id: '1', user: 'John Doe', avatar: 'JD', action: 'uploaded document ABC.pdf', timestamp: new Date(Date.now() - 2 * 60_000).toISOString() },
  { id: '2', user: 'System', avatar: 'SY', action: 'Project Alpha reached 75% completion', timestamp: new Date(Date.now() - 15 * 60_000).toISOString() },
  { id: '3', user: 'Sarah Smith', avatar: 'SS', action: 'added new task to Project Beta', timestamp: new Date(Date.now() - 60 * 60_000).toISOString() },
  { id: '4', user: 'Mike Johnson', avatar: 'MJ', action: 'completed code review for PR #42', timestamp: new Date(Date.now() - 2 * 3_600_000).toISOString() },
  { id: '5', user: 'Emily Davis', avatar: 'ED', action: 'updated project timeline', timestamp: new Date(Date.now() - 3 * 3_600_000).toISOString() },
  { id: '6', user: 'Admin', avatar: 'AD', action: 'approved budget request for Q2', timestamp: new Date(Date.now() - 5 * 3_600_000).toISOString() },
  { id: '7', user: 'Lisa Chen', avatar: 'LC', action: 'joined Project Gamma team', timestamp: new Date(Date.now() - 8 * 3_600_000).toISOString() },
  { id: '8', user: 'Tom Wilson', avatar: 'TW', action: 'submitted compliance report', timestamp: new Date(Date.now() - 12 * 3_600_000).toISOString() },
];

const MOCK_QUICK_STATS: QuickStat[] = [
  { id: '1', label: 'Total Projects', value: '24', icon: 'folder', color: 'blue', trend: '+12%', trendUp: true },
  { id: '2', label: 'Active Users', value: '156', icon: 'users', color: 'green', trend: '+8%', trendUp: true },
  { id: '3', label: 'Pending Tasks', value: '89', icon: 'checkSquare', color: 'yellow', trend: '-5%', trendUp: false },
  { id: '4', label: 'Documents', value: '1,247', icon: 'fileText', color: 'purple', trend: '+23%', trendUp: true },
];

const MOCK_EMPLOYEE_DISTRIBUTION: EmployeeDistribution[] = [
  { name: 'Project A', value: 35, color: '#3b82f6' },
  { name: 'Project B', value: 25, color: '#06b6d4' },
  { name: 'Project C', value: 20, color: '#6366f1' },
  { name: 'Project D', value: 15, color: '#8b5cf6' },
  { name: 'Unassigned', value: 5, color: '#64748b' },
];

const MOCK_WEEKLY_COSTS: WeeklyCost[] = [
  { week: 'Week 1', budget: 50, spent: 45 },
  { week: 'Week 2', budget: 60, spent: 55 },
  { week: 'Week 3', budget: 55, spent: 58 },
  { week: 'Week 4', budget: 70, spent: 62 },
];

// ── State ──────────────────────────────────────────────────────────────────
interface DashboardState {
  projects: DashboardProject[];
  alerts: Alert[];
  activities: Activity[];
  quickStats: QuickStat[];
  employeeDistribution: EmployeeDistribution[];
  weeklyCosts: WeeklyCost[];
}

const initialState: DashboardState = {
  projects: MOCK_PROJECTS,
  alerts: MOCK_ALERTS,
  activities: MOCK_ACTIVITIES,
  quickStats: MOCK_QUICK_STATS,
  employeeDistribution: MOCK_EMPLOYEE_DISTRIBUTION,
  weeklyCosts: MOCK_WEEKLY_COSTS,
};

// ── Slice ──────────────────────────────────────────────────────────────────
const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    // Future: add reducers for fetching data via async thunks
  },
});

export default dashboardSlice.reducer;
