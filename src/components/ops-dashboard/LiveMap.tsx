'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Bike } from 'lucide-react';
import { demoEmitter } from '@/lib/event-emitter';

export const LiveMap: React.FC = () => {
  const [showRoute, setShowRoute] = useState(false);
  const [riderProgress, setRiderProgress] = useState(0);

  useEffect(() => {
    const handleAssign = () => {
      setShowRoute(true);
      // Animate rider movement
      let progress = 0;
      const interval = setInterval(() => {
        progress += 1;
        setRiderProgress(progress);
        if (progress >= 100) clearInterval(interval);
      }, 50); // 5 seconds to cross map
    };

    demoEmitter.on('RIDER_ASSIGNED', handleAssign);
    // Reset on restart? Not handled yet but okay for single run.
    return () => demoEmitter.off('RIDER_ASSIGNED', handleAssign);
  }, []);

  return (
    <div className="w-full h-full bg-zinc-800 relative rounded-xl overflow-hidden border border-white/10">
      {/* Map Background Pattern */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 50%, #666 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}
      />
      
      {/* Street Lines (Abstract) */}
      <svg className="absolute inset-0 w-full h-full stroke-white/10 stroke-1 pointer-events-none">
        <path d="M0 100 H 1000" />
        <path d="M0 300 H 1000" />
        <path d="M200 0 V 500" />
        <path d="M600 0 V 500" />
        
        {/* The Route Path */}
        {showRoute && (
          <motion.path 
            d="M 600 300 L 600 100 L 200 100"
            className="stroke-emerald-500 stroke-[3] fill-none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
        )}
      </svg>

      {/* Store Location */}
      <div className="absolute top-[60%] left-[60%] -translate-x-1/2 -translate-y-1/2">
        <div className="flex flex-col items-center">
          <div className="bg-white text-black text-[10px] font-bold px-1.5 rounded mb-1">Store</div>
          <MapPin className="w-6 h-6 text-rose-500 fill-rose-500" />
        </div>
      </div>

      {/* Customer Location */}
      <div className="absolute top-[20%] left-[20%] -translate-x-1/2 -translate-y-1/2">
        <div className="flex flex-col items-center">
           <div className="bg-blue-500 text-white text-[10px] font-bold px-1.5 rounded mb-1">Customer</div>
           <div className="w-4 h-4 rounded-full border-2 border-white bg-blue-500 animate-pulse" />
        </div>
      </div>

      {/* Rider */}
      {showRoute && (
        <motion.div 
          className="absolute"
          initial={{ top: '60%', left: '60%' }} // Start at store (simplified logic for demo)
          animate={riderProgress < 50 
             ? { top: `${60 - (riderProgress * 0.8)}%`, left: '60%' } // Move Up to intersection
             : { top: '20%', left: `${60 - ((riderProgress - 50) * 0.8)}%` } // Move Left to customer
          }
           transition={{ duration: 0.1, ease: 'linear' }}
        >
          <div className="bg-emerald-500 p-1.5 rounded-full shadow-lg shadow-emerald-500/50">
            <Bike className="w-4 h-4 text-black" />
          </div>
        </motion.div>
      )}

      {/* Overlay Stats */}
      <div className="absolute top-4 right-4 bg-black/60 backdrop-blur px-3 py-2 rounded-lg border border-white/10">
        <p className="text-xs text-zinc-400">Nearest Rider</p>
        <p className="text-sm font-bold text-emerald-400 flex items-center gap-1">
          <Navigation className="w-3 h-3" />
          1.2 min away
        </p>
      </div>
    </div>
  );
};
