import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { useAppSelector } from '@/store/hooks';
import type { EmployeeDistribution } from '@/types';

interface EmployeeChartWidgetProps {
  data: EmployeeDistribution[];
}

// Custom tooltip for the pie chart
const CustomTooltip: React.FC<{ active?: boolean; payload?: Array<{ name: string; value: number; payload: { color: string } }> }> = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const item = payload[0];
  return (
    <div className="bg-gray-900 text-white text-xs rounded-lg px-3 py-2 shadow-lg border border-gray-700">
      <span className="font-medium">{item.name}</span>: {item.value}%
    </div>
  );
};

const EmployeeChartWidget: React.FC<EmployeeChartWidgetProps> = ({ data }) => {
  const { isDark } = useAppSelector((s) => s.theme);

  return (
    <div
      className={`
        rounded-lg p-3 border transition-colors duration-150 h-full flex flex-col
        ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-[#E5E7EB] shadow-[0_1px_3px_0_rgba(0,0,0,0.06)]'}
      `}
    >
      <h2 className={`text-sm font-semibold mb-2 normal-case ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>
        Employee Distribution
      </h2>

      <div className="flex items-center justify-center gap-6 flex-1" style={{ minHeight: 0 }}>
        {/* Chart on the left — responsive to available height */}
        <div className="aspect-square shrink-0 w-full" style={{ maxWidth: '280px', minWidth: '200px' }}>
          <ResponsiveContainer width="100%" height="100%" minHeight={200}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius="40%"
                outerRadius="80%"
                dataKey="value"
                stroke="none"
                animationBegin={0}
                animationDuration={800}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend on the right */}
        <div className="flex flex-col gap-1.5">
          {data.map((entry) => (
            <div key={entry.name} className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: entry.color }} />
              <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {entry.name}
              </span>
              <span className={`text-xs font-medium ml-auto ${isDark ? 'text-gray-300' : 'text-gray-800'}`}>
                {entry.value}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EmployeeChartWidget;
