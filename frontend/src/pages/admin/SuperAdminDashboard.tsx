import React from 'react';
import QuickStatsWidget from './dashboard/components/QuickStatsWidget';
import OngoingProjectsWidget from './dashboard/components/OngoingProjectsWidget';
import EmployeeChartWidget from './dashboard/components/EmployeeChartWidget';
import AlertsWidget from './dashboard/components/AlertsWidget';
import CostChartWidget from './dashboard/components/CostChartWidget';
import ActivityFeedWidget from './dashboard/components/ActivityFeedWidget';

import { useAppSelector } from '@/store/hooks';

const SuperAdminDashboard: React.FC = () => {
  const { isDark } = useAppSelector((s) => s.theme);
  const {
    projects: MOCK_PROJECTS,
    alerts: MOCK_ALERTS,
    activities: MOCK_ACTIVITIES,
    quickStats: MOCK_QUICK_STATS,
    employeeDistribution: MOCK_EMPLOYEE_DISTRIBUTION,
    weeklyCosts: MOCK_WEEKLY_COSTS,
  } = useAppSelector((s) => s.dashboard);

  return (
    <div className={`h-[calc(100vh-4rem)] overflow-hidden ${isDark ? 'text-white' : 'text-gray-900'}`}>
      <div className="h-full p-2 grid grid-rows-[auto_minmax(0,1fr)_minmax(0,1fr)] gap-2 overflow-hidden">
        {/* Row 1 — 4 KPI stat cards (auto height) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          <QuickStatsWidget stats={MOCK_QUICK_STATS} />
        </div>

        {/* Row 2 — 3 equal widgets (stretch to fill) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 min-h-0">
          <OngoingProjectsWidget projects={MOCK_PROJECTS} />
          <EmployeeChartWidget data={MOCK_EMPLOYEE_DISTRIBUTION} />
          <AlertsWidget alerts={MOCK_ALERTS} />
        </div>

        {/* Row 3 — Cost chart (2/3) + activity feed (1/3) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 min-h-0">
          <div className="md:col-span-2 min-h-0"><CostChartWidget data={MOCK_WEEKLY_COSTS} /></div>
          <div className="min-h-0"><ActivityFeedWidget activities={MOCK_ACTIVITIES} /></div>
        </div>
      </div>
    </div>
  );
};

export default SuperAdminDashboard;
