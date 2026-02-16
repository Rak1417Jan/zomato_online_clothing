'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bell, MapPin, Clock, ShoppingBag } from 'lucide-react';
import { demoEmitter } from '@/lib/event-emitter';

export const IncomingOrder: React.FC = () => {
  const [isVibrating, setIsVibrating] = useState(false);

  useEffect(() => {
    const handleRecieve = () => {
        setIsVibrating(true);
        setTimeout(() => setIsVibrating(false), 800);
    };
    demoEmitter.on('VENDOR_PHONE_VIBRATE', handleRecieve);
    return () => demoEmitter.off('VENDOR_PHONE_VIBRATE', handleRecieve);
  }, []);

  return (
    <motion.div 
      className="h-full bg-zinc-950 text-white relative overflow-hidden font-sans"
      animate={isVibrating ? {
        x: [-4, 4, -4, 4, 0],
        rotate: [-1, 1, -1, 1, 0]
      } : {}}
      transition={{ duration: 0.4 }}
    >
      {/* Background Pulse Effect */}
      <motion.div
        className="absolute inset-0 bg-rose-500/10 z-0"
        animate={{ opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      
      {/* Sound Waves */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-rose-500/20 rounded-full blur-[100px] animate-pulse" />

      <div className="relative z-10 flex-1 flex flex-col p-6 h-full">
        <div className="mt-12 mb-8 flex justify-center">
          <motion.div
            animate={{ 
                rotate: [-5, 5, -5], 
                scale: [1, 1.1, 1],
                boxShadow: [
                    "0 0 0 0 rgba(244, 63, 94, 0.4)",
                    "0 0 0 20px rgba(244, 63, 94, 0)",
                    "0 0 0 0 rgba(244, 63, 94, 0)"
                ]
            }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-24 h-24 bg-gradient-to-br from-rose-500 to-rose-600 rounded-full flex items-center justify-center shadow-2xl relative"
          >
            <Bell className="w-10 h-10 text-white fill-white" />
            <div className="absolute top-0 right-0 w-6 h-6 bg-white rounded-full flex items-center justify-center border-2 border-rose-500">
                <span className="text-rose-500 text-xs font-bold">1</span>
            </div>
          </motion.div>
        </div>

        <h2 className="text-3xl font-display font-bold text-center mb-1">New Order!</h2>
        <p className="text-zinc-400 text-center mb-8 font-medium">₹2,499 • Paid Online</p>

        <div className="glass-card rounded-3xl p-5 space-y-4 border border-white/10 bg-black/40 backdrop-blur-md">
          <div className="flex items-start gap-4">
            <div className="w-20 h-20 bg-zinc-800 rounded-2xl overflow-hidden shrink-0 border border-white/10">
               <img src="/images/garment_listing.png" className="w-full h-full object-cover" />
            </div>
            <div>
              <h3 className="font-bold text-lg font-display leading-tight mb-1">Beige Party Dress</h3>
              <div className="flex gap-2">
                 <span className="px-2 py-0.5 bg-white/10 rounded text-xs text-zinc-300 font-medium">Size: M</span>
                 <span className="px-2 py-0.5 bg-amber-500/10 text-amber-500 rounded text-xs font-medium">Priority</span>
              </div>
            </div>
          </div>

          <div className="h-px bg-white/10 w-full" />

          <div className="grid grid-cols-2 gap-4">
             <div className="flex items-center gap-3 bg-white/5 p-2 rounded-xl">
               <div className="p-2 bg-rose-500/20 rounded-lg">
                 <MapPin className="w-4 h-4 text-rose-400" />
               </div>
               <div>
                 <p className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider">Distance</p>
                 <p className="font-bold text-sm">2.3 km</p>
               </div>
             </div>
             <div className="flex items-center gap-3 bg-white/5 p-2 rounded-xl">
               <div className="p-2 bg-amber-500/20 rounded-lg">
                 <Clock className="w-4 h-4 text-amber-400" />
               </div>
               <div>
                 <p className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider">Pickup In</p>
                 <p className="font-bold text-sm text-amber-400">12 Mins</p>
               </div>
             </div>
          </div>
        </div>

        <div className="mt-auto space-y-3 pb-8">
          <button 
            onClick={() => demoEmitter.emit('VENDOR_ACCEPT_ORDER')}
            className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-bold text-lg py-4 rounded-2xl shadow-lg shadow-emerald-500/20 transition-all active:scale-95 group relative overflow-hidden"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
                Accept Order
                <div className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center text-xs">30s</div>
            </span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </button>
          
          <button className="w-full bg-white/5 hover:bg-white/10 text-zinc-400 font-medium py-4 rounded-2xl transition-colors border border-white/5">
            Decline
          </button>
        </div>
      </div>
    </motion.div>
  );
};
