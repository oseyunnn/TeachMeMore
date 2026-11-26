import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts';
import { TrendingUp } from 'lucide-react';
import type { AccuracyPoint, ReactEventHandler } from '../types/bridge';

export interface AccuracyTrendChartProps {
  data: AccuracyPoint[];
  emptyMessage?: string;
  onEvent?: ReactEventHandler;
}

export const AccuracyTrendChart: React.FC<AccuracyTrendChartProps> = ({
  data,
  emptyMessage = 'Complete a study session to see your accuracy trend.'
}) => {
  if (!data || data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-border-subtle bg-surface-white p-8 text-center">
        <TrendingUp className="mb-3 h-8 w-8 text-text-secondary" aria-hidden="true" />
        <p className="text-sm font-medium text-text-main">No review data yet</p>
        <p className="mt-1 text-xs text-text-secondary">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="roseAccuracyFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#C9829B" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#C9829B" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#E9DEE5" />
          <XAxis dataKey="date" tick={{ fill: '#766D79', fontSize: 12 }} stroke="#E9DEE5" />
          <YAxis domain={[0, 100]} tick={{ fill: '#766D79', fontSize: 12 }} stroke="#E9DEE5" unit="%" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#FFFFFF',
              borderColor: '#E9DEE5',
              borderRadius: '0.75rem',
              color: '#39313B'
            }}
          />
          <Area
            type="monotone"
            dataKey="accuracy"
            stroke="#A95F7C"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#roseAccuracyFill)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
