'use client';

import React, { useEffect, useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { demoEmitter } from '@/lib/event-emitter';

const INITIAL_DATA = [
  { time: '10:00', revenue: 4000 },
  { time: '11:00', revenue: 3000 },
  { time: '12:00', revenue: 2000 },
  { time: '13:00', revenue: 2780 },
  { time: '14:00', revenue: 1890 },
  { time: '15:00', revenue: 2390 },
  { time: '16:00', revenue: 3490 },
];

export const RevenueChart: React.FC = () => {
  const [data, setData] = useState(INITIAL_DATA);
  const [totalRevenue, setTotalRevenue] = useState(19550);

  useEffect(() => {
    const handleNewSale = () => {
      // Add a spike to the data
      const newData = [...INITIAL_DATA, { time: 'Now', revenue: 4500 }]; // Not perfect math but good visual
      setData(newData);
      setTotalRevenue(prev => prev + 2499);
    };

    demoEmitter.on('ORDER_DELIVERED', handleNewSale);
    return () => demoEmitter.off('ORDER_DELIVERED', handleNewSale);
  }, []);

  return (
    <div className="h-full flex flex-col">
      <div className="mb-4">
        <p className="text-sm text-zinc-400">Total Revenue</p>
        <h3 className="text-2xl font-bold text-white">
          ₹{totalRevenue.toLocaleString()}
          <span className="text-sm text-green-500 font-normal ml-2">▲ 12%</span>
        </h3>
      </div>
      
      <div className="flex-1 min-h-[200px] w-full">
        <ResponsiveContainer width="100%" height="100%" minHeight={200}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#d4af37" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#d4af37" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
            <XAxis dataKey="time" stroke="#666" tick={{fontSize: 10}} tickLine={false} axisLine={false} />
            <YAxis stroke="#666" tick={{fontSize: 10}} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value/1000}k`} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '8px' }}
              itemStyle={{ color: '#d4af37' }}
            />
            <Area 
              type="monotone" 
              dataKey="revenue" 
              stroke="#d4af37" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorRevenue)" 
              animationDuration={1500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
