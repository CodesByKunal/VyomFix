import React from 'react';
import { Folder, Users, CheckSquare, FileText, TrendingUp, TrendingDown } from 'lucide-react';
import { useAppSelector } from '@/store/hooks';
import type { QuickStat } from '@/types';

const ICON_MAP: Record<string, React.ElementType> = {
  folder: Folder,
  users: Users,
  checkSquare: CheckSquare,
  fileText: FileText,
};

const COLOR_MAP: Record<string, { bg: string; bgLight: string; text: string }> = {
  blue: { bg: 'bg-blue-500/20', bgLight: 'bg-blue-100', text: 'text-blue-500' },
  green: { bg: 'bg-green-500/20', bgLight: 'bg-green-100', text: 'text-green-500' },
  yellow: { bg: 'bg-yellow-500/20', bgLight: 'bg-yellow-100', text: 'text-yellow-500' },
  purple: { bg: 'bg-purple-500/20', bgLight: 'bg-purple-100', text: 'text-purple-500' },
};

interface QuickStatsWidgetProps {
  stats: QuickStat[];
}

const QuickStatsWidget: React.FC<QuickStatsWidgetProps> = ({ stats }) => {
  const { isDark } = useAppSelector((s) => s.theme);

  return (
    <>
      {stats.map((stat) => {
        const Icon = ICON_MAP[stat.icon] || Folder;
        const colors = COLOR_MAP[stat.color] || COLOR_MAP.blue;

        return (
          <div
            key={stat.id}
            className={`
              rounded-lg p-3 transition-all duration-150 cursor-default
              border
              ${isDark
                ? 'bg-gray-800 border-gray-700 hover:border-gray-600'
                : 'bg-white border-[#E5E7EB] shadow-[0_1px_3px_0_rgba(0,0,0,0.06)] hover:shadow-[0_2px_6px_0_rgba(0,0,0,0.08)]'
              }
            `}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <p className={`text-[11px] font-medium ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{stat.label}</p>
                <p className={`text-lg font-semibold mt-0.5 ${isDark ? 'text-white' : 'text-gray-900'}`}>{stat.value}</p>
                <div className="flex items-center gap-1 mt-0.5">
                  {stat.trendUp ? (
                    <TrendingUp className="h-3 w-3 text-green-500" />
                  ) : (
                    <TrendingDown className="h-3 w-3 text-red-500" />
                  )}
                  <span className={`text-[11px] font-medium ${stat.trendUp ? 'text-green-500' : 'text-red-500'}`}>
                    {stat.trend}
                  </span>
                </div>
              </div>
              <div className={`h-9 w-9 rounded-lg flex items-center justify-center shrink-0 ml-2 ${isDark ? colors.bg : colors.bgLight}`}>
                <Icon className={`h-[18px] w-[18px] ${colors.text}`} />
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
};

export default QuickStatsWidget;
