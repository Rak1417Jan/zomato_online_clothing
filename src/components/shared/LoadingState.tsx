'use client';

import React from 'react';
import { motion } from 'framer-motion';

export const LoadingState: React.FC = () => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0a0a0f]">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative mb-8"
      >
        <div className="absolute inset-0 bg-rose-500/20 blur-3xl rounded-full" />
        <h1 className="relative text-6xl font-serif font-bold bg-gradient-to-r from-rose-200 via-white to-amber-200 bg-clip-text text-transparent">
          FashionFlow
        </h1>
      </motion.div>
      
      <div className="flex flex-col items-center gap-4">
        <div className="w-48 h-1 bg-zinc-800 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-gradient-to-r from-rose-500 to-amber-500"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 2, ease: "easeInOut", repeat: Infinity }}
          />
        </div>
        <p className="text-zinc-500 text-sm font-medium tracking-wide uppercase">Initializing Demo Environment</p>
      </div>
    </div>
  );
};
