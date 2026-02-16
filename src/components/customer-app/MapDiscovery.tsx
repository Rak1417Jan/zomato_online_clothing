'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Search } from 'lucide-react';
import { demoEmitter } from '@/lib/event-emitter';

export const MapDiscovery: React.FC = () => {
  const [zoomLevel, setZoomLevel] = useState(1);
  const [showStore, setShowStore] = useState(false);
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    const handleDiscover = () => {
        setZoomLevel(2.2); // Smoother zoom
        setTimeout(() => setShowStore(true), 800);
    };

    demoEmitter.on('CUSTOMER_DISCOVER_STORE', handleDiscover);
    
    // Typing effect
    const text = 'Party outfits near me...';
    let i = 0;
    const interval = setInterval(() => {
        setSearchText(text.slice(0, i));
        i++;
        if (i > text.length) clearInterval(interval);
    }, 100);

    return () => {
        demoEmitter.off('CUSTOMER_DISCOVER_STORE', handleDiscover);
        clearInterval(interval);
    };
  }, []);

  return (
    <div className="relative w-full h-full bg-[#1a1a1a] overflow-hidden font-sans">
      {/* Premium Dark Map Style */}
      <motion.div
        className="absolute inset-0 bg-[#151515]"
        animate={{ 
            scale: zoomLevel, 
            x: showStore ? '-15%' : '0%', 
            y: showStore ? '-10%' : '0%' 
        }}
        transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
        style={{
          backgroundImage: `
            linear-gradient(#222 2px, transparent 2px),
            linear-gradient(90deg, #222 2px, transparent 2px)
          `,
          backgroundSize: '40px 40px',
          transformOrigin: '60% 40%'
        }}
      >
        {/* Map Elements (Roads/Blocks simulation) */}
        <div className="absolute inset-0 opacity-10">
            <svg width="100%" height="100%">
                <path d="M0 100 Q 50 200 100 150 T 200 100" stroke="white" strokeWidth="20" fill="none" />
                <path d="M100 0 V 400" stroke="white" strokeWidth="15" fill="none" />
                <path d="M0 300 H 400" stroke="white" strokeWidth="15" fill="none" />
            </svg>
        </div>
      </motion.div>

      {/* User Location */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none">
        <div className="relative">
            <div className="w-5 h-5 bg-blue-500 rounded-full border-[3px] border-white shadow-lg z-10 relative" />
            <div className="absolute inset-0 bg-blue-500/50 rounded-full animate-ping" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] bg-gradient-radial from-blue-500/20 to-transparent rounded-full animate-pulse opacity-50" />
        </div>
      </div>

      {/* Boutique Pin */}
      <motion.div
        className="absolute top-[40%] left-[60%]"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, type: "spring" }}
      >
        <div 
            className="relative group cursor-pointer" 
            onClick={() => demoEmitter.emit('CUSTOMER_SELECT_PRODUCT')}
        >
          <div className="absolute -inset-6 bg-rose-500/20 rounded-full animate-pulse" />
          <div className="absolute -inset-10 bg-rose-500/5 rounded-full animate-pulse delay-75" />
          
          <MapPin className="w-12 h-12 text-rose-500 drop-shadow-[0_10px_20px_rgba(244,63,94,0.4)] fill-rose-500 relative z-10 transition-transform group-hover:-translate-y-1" />
          
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: showStore ? 1 : 0, y: showStore ? 0 : 10, scale: showStore ? 1 : 0.8 }}
            className="absolute left-1/2 -translate-x-1/2 -top-20 bg-white/10 backdrop-blur-xl border border-white/20 text-white p-3 rounded-2xl shadow-2xl z-20 min-w-[140px]"
          >
            <p className="font-display font-bold text-lg leading-tight">The Glam Room</p>
            <div className="flex items-center gap-2 mt-1">
               <span className="flex items-center gap-1 text-[10px] bg-blue-500/20 text-blue-300 px-1.5 py-0.5 rounded font-bold uppercase">
                  <Navigation className="w-2.5 h-2.5" /> 2.3 km
               </span>
               <span className="flex items-center gap-1 text-[10px] bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded font-bold">
                  ★ 4.9
               </span>
            </div>
            {/* Arrow */}
            <div className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-3 h-3 bg-white/10 border-r border-b border-white/20 rotate-45 backdrop-blur-xl" />
          </motion.div>
        </div>
      </motion.div>

      {/* Search Bar Overlay */}
      <div className="absolute top-14 left-4 right-4 animate-float">
          <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl px-4 py-3.5 flex items-center gap-3 shadow-lg">
            <Search className="w-5 h-5 text-zinc-400" />
            <span className="text-sm text-white/90 font-medium tracking-wide">
                {searchText}
                <span className="animate-blink ml-0.5 w-0.5 h-4 bg-rose-500 inline-block align-middle"/>
            </span>
          </div>
      </div>
    </div>
  );
};
