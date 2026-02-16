'use client';

import React, { useState, useEffect } from 'react';
import { RevenueChart } from './RevenueChart';
import { LiveMap } from './LiveMap';
import { Activity, Users, ShoppingBag } from 'lucide-react';
import { demoEmitter } from '@/lib/event-emitter';

export const OpsDashboard: React.FC = () => {
  const [activities, setActivities] = useState<{id: number, text: string}[]>([]);

  useEffect(() => {
    const logActivity = (text: string) => {
        const id = Date.now();
        setActivities(prev => [{id, text}, ...prev].slice(0, 3));
        setTimeout(() => setActivities(prev => prev.filter(a => a.id !== id)), 4000);
    };

    demoEmitter.on('CUSTOMER_PLACE_ORDER', () => logActivity('New Order #8921 placed'));
    demoEmitter.on('VENDOR_ACCEPT_ORDER', () => logActivity('Store accepted order'));
    demoEmitter.on('RIDER_ASSIGNED', () => logActivity('Rider assigned to route'));
    demoEmitter.on('ORDER_DELIVERED', () => logActivity('Order delivered successfully'));
    
    // Cleanup listeners... (simplified for brevity)
    return () => {}; 
  }, []);
  
  return (
    <div className="w-full h-full min-h-[400px] bg-zinc-900 border border-zinc-800 rounded-lg p-4 flex gap-4 text-sans overflow-hidden relative">
      
      {/* Activity Feed Overlay */}
      <div className="absolute top-4 right-4 z-50 flex flex-col gap-2 pointer-events-none">
         {activities.map(activity => (
             <motion.div 
               key={activity.id}
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               exit={{ opacity: 0, x: 20 }}
               className="bg-black/80 backdrop-blur border border-white/10 px-3 py-2 rounded-lg text-xs text-white shadow-xl flex items-center gap-2"
             >
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                {activity.text}
             </motion.div>
         ))}
      </div>

      {/* Sidebar / Stats */}
      <div className="w-1/3 flex flex-col gap-4 min-w-[200px]">
         {/* Top Stats Cards */}
         <div className="grid grid-cols-1 md:grid-cols-2 gap-3 h-auto">
            <div className="glass-card p-3 rounded-xl flex flex-col justify-between">
               <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                 <Users className="w-4 h-4" />
               </div>
               <div>
                 <p className="text-xl font-bold text-white">3.2k</p>
                 <p className="text-[10px] text-zinc-400">Active Users</p>
               </div>
            </div>
            <div className="glass-card p-3 rounded-xl flex flex-col justify-between">
               <div className="w-8 h-8 rounded-full bg-rose-500/20 flex items-center justify-center text-rose-400">
                 <ShoppingBag className="w-4 h-4" />
               </div>
               <div>
                 <p className="text-xl font-bold text-white">42</p>
                 <p className="text-[10px] text-zinc-400">Live Orders</p>
               </div>
            </div>
         </div>

         {/* Chart Section */}
         <div className="glass-card rounded-xl p-4 flex-1">
            <RevenueChart />
         </div>
      </div>

      {/* Main Map Area */}
      <div className="flex-1 glass-card rounded-xl overflow-hidden relative">
         <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <p className="text-xs font-bold text-white/80 uppercase tracking-widest">Live Operations</p>
         </div>
         <LiveMap />
      </div>
    </div>
  );
};
