'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MousePointer2, Hand } from 'lucide-react';

interface ClickIndicatorProps {
  x: number;
  y: number;
  type?: 'tap' | 'click'; // tap for mobile, click for desktop/dashboard
  onComplete?: () => void;
}

export const ClickIndicator: React.FC<ClickIndicatorProps> = ({ 
  x, 
  y, 
  type = 'tap',
  onComplete 
}) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete?.();
    }, 1500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div 
      className="absolute z-[100] pointer-events-none"
      style={{ left: x, top: y }}
    >
      {/* Ripple Effect */}
      <motion.div
        initial={{ scale: 0, opacity: 0.8 }}
        animate={{ scale: 2.5, opacity: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="absolute -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full border-4 border-white/80 bg-white/20"
      />
      
      <motion.div
        initial={{ scale: 0, opacity: 0.8 }}
        animate={{ scale: 4, opacity: 0 }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.1 }}
        className="absolute -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full border-2 border-white/40"
      />

      {/* Hand/Cursor Icon */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5, x: 20, y: 20 }}
        animate={{ 
          opacity: [0, 1, 1, 0],
          scale: [0.8, 1, 1, 0.8],
          x: [20, 0, 0, 20],
          y: [20, 0, 0, 20]
        }}
        transition={{ duration: 1.2, times: [0, 0.2, 0.8, 1] }}
        className="absolute text-white drop-shadow-xl filter drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]"
      >
        {type === 'tap' ? (
          <Hand className="w-12 h-12 fill-white/20 stroke-[1.5px]" />
        ) : (
          <MousePointer2 className="w-8 h-8 fill-black stroke-white stroke-2" />
        )}
      </motion.div>
    </div>
  );
};
