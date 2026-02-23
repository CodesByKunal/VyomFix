import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { useAppSelector } from '@/store/hooks';
import type { WeeklyCost } from '@/types';

interface CostChartWidgetProps {
  data: WeeklyCost[];
}

const CostChartWidget: React.FC<CostChartWidgetProps> = ({ data }) => {
  const { isDark } = useAppSelector((s) => s.theme);

  const gridColor = isDark ? '#374151' : '#e5e7eb';
  const textColor = isDark ? '#9ca3af' : '#6b7280';

  // Custom tooltip
  const CustomTooltip: React.FC<{
    active?: boolean;
    payload?: Array<{ dataKey: string; value: number; color: string }>;
    label?: string;
  }> = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
      <div className={`rounded-lg px-4 py-3 shadow-lg border text-sm ${isDark ? 'bg-gray-900 border-gray-700 text-white' : 'bg-white border-gray-200 text-gray-900'}`}>
        <p className="font-medium mb-1">{label}</p>
        {payload.map((entry) => (
          <p key={entry.dataKey} className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }} />
            <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>
              {entry.dataKey === 'budget' ? 'Budget' : 'Spent'}:
            </span>
            <span className="font-medium">${entry.value}k</span>
          </p>
        ))}
      </div>
    );
  };

  return (
    <div
      className={`
        rounded-lg p-3 border transition-colors duration-150 h-full flex flex-col
        ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-[#E5E7EB] shadow-[0_1px_3px_0_rgba(0,0,0,0.06)]'}
      `}
    >
      <h2 className={`text-sm font-semibold mb-2 normal-case ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>
        Cost and Spending - Week Wise
      </h2>

      <div className="flex-1" style={{ minHeight: 200 }}>
        <ResponsiveContainer width="100%" height="100%" minHeight={200}>
          <BarChart data={data} barGap={2} barCategoryGap="15%">
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
            <XAxis dataKey="week" tick={{ fill: textColor, fontSize: 12 }} axisLine={{ stroke: gridColor }} tickLine={false} />
            <YAxis tick={{ fill: textColor, fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `$${v}k`} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)' }} />
            <Legend
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: 12, color: textColor, paddingTop: 8 }}
              formatter={(value: string) => <span style={{ color: textColor }}>{value === 'budget' ? 'Budget' : 'Actual Spent'}</span>}
            />
            <Bar dataKey="budget" fill="#3b82f6" radius={[4, 4, 0, 0]} name="budget" />
            <Bar dataKey="spent" radius={[4, 4, 0, 0]} name="spent">
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.spent > entry.budget ? '#ef4444' : '#22c55e'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default CostChartWidget;
