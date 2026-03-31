import React, { useMemo } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const PriceChart = ({ btc }) => {
  const data = useMemo(() => {
    if (!btc?.bpi?.USD?.rate_float) return [];
    
    const basePrice = btc.bpi.USD.rate_float;
    
    // Generating 7 days of simulated historical data
    return Array.from({ length: 7 }).map((_, i) => ({
      day: `Day ${i + 1}`,
      value: basePrice * (0.95 + Math.random() * 0.1), // +/- 5%
    }));
  }, [btc]);

  return (
    <div style={{ width: "100%", height: 320 }}>
      <ResponsiveContainer>
        <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="text-gray-200 dark:text-white/5" />
          <XAxis 
            dataKey="day" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: "currentColor", fontSize: 12 }}
            className="text-gray-400 dark:text-slate-500"
            dy={10}
          />
          <YAxis 
            hide 
            domain={["auto", "auto"]}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(0,0,0,0.1)',
              borderRadius: '12px',
              boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
            }}
            itemStyle={{ color: '#f59e0b', fontWeight: 'bold' }}
            labelStyle={{ color: '#6b7280' }}
            formatter={(val) => [`$${val.toLocaleString()}`, "Price"]}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#f59e0b"
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#colorValue)"
            animationDuration={1500}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PriceChart;
