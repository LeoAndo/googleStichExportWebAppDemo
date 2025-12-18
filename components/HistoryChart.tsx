
import React from 'react';
import { AreaChart, Area, XAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { WEEKLY_CHART_DATA } from '../constants';

interface HistoryChartProps {
  weeklyDistance: string;
  growth: string;
}

const HistoryChart: React.FC<HistoryChartProps> = ({ weeklyDistance, growth }) => {
  return (
    <div className="bg-[#1a1d1c] border border-white/5 rounded-2xl p-6 mt-4">
      <div className="mb-4">
        <h3 className="text-gray-400 text-sm font-medium mb-1">週間滑走距離</h3>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold text-white">{weeklyDistance}</span>
          <span className="text-green-400 text-sm font-bold">今週 {growth}</span>
        </div>
      </div>
      
      <div className="h-[200px] w-full mt-6">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={WEEKLY_CHART_DATA}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4ade80" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#4ade80" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis 
              dataKey="day" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#9ca3af', fontSize: 12 }}
              dy={10}
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1a1d1c', border: 'none', borderRadius: '8px' }}
              itemStyle={{ color: '#4ade80' }}
            />
            <Area 
              type="monotone" 
              dataKey="value" 
              stroke="#4ade80" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorValue)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default HistoryChart;
