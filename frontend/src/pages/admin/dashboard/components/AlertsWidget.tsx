import React from 'react';
import { AlertCircle, FileUp, UserCheck, DollarSign, TrendingDown } from 'lucide-react';
import { useAppSelector } from '@/store/hooks';
import type { Alert } from '@/types';
import { formatTimeAgo } from '@/utils/formatters';

const ALERT_ICON_MAP: Record<Alert['type'], React.ElementType> = {
  warning: AlertCircle,
  info: FileUp,
  success: UserCheck,
  error: DollarSign,
};

const ALERT_COLORS: Record<Alert['type'], { icon: string; bg: string; bgLight: string }> = {
  warning: { icon: 'text-yellow-500', bg: 'bg-yellow-500/10', bgLight: 'bg-yellow-100' },
  info: { icon: 'text-blue-500', bg: 'bg-blue-500/10', bgLight: 'bg-blue-100' },
  success: { icon: 'text-green-500', bg: 'bg-green-500/10', bgLight: 'bg-green-100' },
  error: { icon: 'text-red-500', bg: 'bg-red-500/10', bgLight: 'bg-red-100' },
};

// We use a special icon for the 5th alert (TrendingDown)
const ALERT_ICON_OVERRIDES: Record<string, React.ElementType> = {
  '5': TrendingDown,
};

interface AlertsWidgetProps {
  alerts: Alert[];
}

const AlertsWidget: React.FC<AlertsWidgetProps> = ({ alerts }) => {
  const { isDark } = useAppSelector((s) => s.theme);

  return (
    <div
      className={`
        rounded-lg p-3 border transition-colors duration-150 h-full flex flex-col overflow-hidden
        ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-[#E5E7EB] shadow-[0_1px_3px_0_rgba(0,0,0,0.06)]'}
      `}
    >
      <h2 className={`text-sm font-semibold mb-2 normal-case flex-shrink-0 ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>
        Recent Alerts
      </h2>

      <div 
        className="space-y-2 flex-1 overflow-y-auto overflow-x-hidden pr-1"
        style={{
          minHeight: 0,
          scrollbarWidth: 'thin',
          scrollbarColor: isDark ? '#4B5563 #1F2937' : '#D1D5DB #F9FAFB'
        }}
      >
        {alerts.map((alert) => {
          const Icon = ALERT_ICON_OVERRIDES[alert.id] || ALERT_ICON_MAP[alert.type] || AlertCircle;
          const colors = ALERT_COLORS[alert.type] || ALERT_COLORS.warning;

          return (
            <div
              key={alert.id}
              className={`
                flex items-start gap-2 py-1.5 transition-colors duration-150
                ${isDark ? 'hover:bg-gray-700/40' : 'hover:bg-gray-50'}
              `}
            >
              <div className={`h-6 w-6 rounded flex items-center justify-center shrink-0 ${isDark ? colors.bg : colors.bgLight}`}>
                <Icon className={`h-3.5 w-3.5 ${colors.icon}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-[13px] leading-5 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{alert.message}</p>
                <p className={`text-[11px] mt-0.5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                  {formatTimeAgo(alert.timestamp)}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AlertsWidget;
