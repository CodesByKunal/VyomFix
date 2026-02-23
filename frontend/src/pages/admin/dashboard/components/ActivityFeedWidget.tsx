import React, { useState } from 'react';
import { useAppSelector } from '@/store/hooks';
import type { Activity } from '@/types';
import { formatTimeAgo } from '@/utils/formatters';

interface ActivityFeedWidgetProps {
  activities: Activity[];
}

const ActivityFeedWidget: React.FC<ActivityFeedWidgetProps> = ({ activities }) => {
  const { isDark } = useAppSelector((s) => s.theme);
  const [visibleCount, setVisibleCount] = useState(5);

  const visible = activities.slice(0, visibleCount);
  const hasMore = visibleCount < activities.length;

  return (
    <div
      className={`
        rounded-lg p-3 border transition-colors duration-150 h-full flex flex-col overflow-hidden
        ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-[#E5E7EB] shadow-[0_1px_3px_0_rgba(0,0,0,0.06)]'}
      `}
    >
      <h2 className={`text-sm font-semibold mb-2 normal-case flex-shrink-0 ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>
        Recent Activity
      </h2>

      <div 
        className="space-y-2 flex-1 overflow-y-auto overflow-x-hidden pr-1"
        style={{
          minHeight: 0,
          scrollbarWidth: 'thin',
          scrollbarColor: isDark ? '#4B5563 #1F2937' : '#D1D5DB #F9FAFB'
        }}
      >
        {visible.map((activity, index) => (
          <div key={activity.id} className="flex items-start gap-2">
            <div className="flex flex-col items-center">
              <div className={`h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${isDark ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'}`}>
                {activity.avatar}
              </div>
              {index < visible.length - 1 && (
                <div className={`w-px flex-1 mt-1 ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`} />
              )}
            </div>

            <div className="py-1.5 min-w-0 flex-1">
              <p className={`text-[13px] leading-5 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                <span className="font-medium">{activity.user}</span>{' '}
                {activity.action}
              </p>
              <p className={`text-[11px] mt-0.5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                {formatTimeAgo(activity.timestamp)}
              </p>
            </div>
          </div>
        ))}
      </div>

      {hasMore && (
        <button
          onClick={() => setVisibleCount(activities.length)}
          className={`
            w-full mt-2 py-1.5 rounded-lg text-xs font-medium flex-shrink-0
            border transition-all duration-200
            ${isDark
              ? 'border-gray-600 text-gray-300 hover:bg-gray-700'
              : 'border-gray-300 text-gray-600 hover:bg-gray-50'
            }
          `}
        >
          Load More
        </button>
      )}
    </div>
  );
};

export default ActivityFeedWidget;
