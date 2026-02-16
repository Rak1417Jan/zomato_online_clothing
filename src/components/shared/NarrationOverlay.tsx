'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DemoStep } from '@/types/demo';

interface NarrationOverlayProps {
  step: DemoStep | null;
}

export const NarrationOverlay: React.FC<NarrationOverlayProps> = ({ step }) => {
  return (
    <div className="fixed bottom-12 left-0 right-0 z-50 flex justify-center pointer-events-none px-4">
      <AnimatePresence mode="wait">
        {step && (
          <motion.div
            key={step.id}
            initial={{ opacity: 0, y: 50, scale: 0.95, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -20, scale: 0.95, filter: 'blur(10px)' }}
            transition={{ type: "spring", bounce: 0.3, duration: 0.8 }}
            className="glass-card px-8 py-6 rounded-3xl max-w-2xl w-full text-center border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.5)] bg-black/60 relative overflow-hidden"
          >
            {/* Background Glow */}
            <div className="absolute -top-20 -left-20 w-40 h-40 bg-rose-500/20 rounded-full blur-[50px] animate-pulse" />
            <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-blue-500/20 rounded-full blur-[50px] animate-pulse" />

            {/* Progress Bar */}
            <div className="absolute top-0 left-0 h-1 bg-gradient-to-r from-rose-500 via-amber-500 to-blue-500 w-full opacity-50 origin-left" 
                 style={{ 
                    animation: `progress ${step.duration}ms linear forwards` 
                 }} />
            
            <style jsx>{`
                @keyframes progress {
                    from { transform: scaleX(0); }
                    to { transform: scaleX(1); }
                }
            `}</style>
            
            <div className="relative z-10 flex flex-col items-center">
                <div className="flex items-center gap-3 mb-3">
                    <span className="text-[10px] font-bold tracking-[0.2em] text-zinc-400 uppercase bg-white/5 px-2 py-1 rounded-full border border-white/5">
                        Step {step.id} / 6
                    </span>
                </div>
                
                <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-2 tracking-tight drop-shadow-sm">
                  {step.name}
                </h2>
                
                <p className="text-lg text-zinc-300 font-medium leading-relaxed max-w-md mx-auto">
                  {step.narration}
                </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
