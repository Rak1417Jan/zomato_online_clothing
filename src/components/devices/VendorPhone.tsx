'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { IncomingOrder } from '../vendor-app/IncomingOrder';
import { PreparationChecklist } from '../vendor-app/PreparationChecklist';
import { ProofUpload } from '../vendor-app/ProofUpload';
import { demoEmitter } from '@/lib/event-emitter';
import { ClickIndicator } from '../shared/ClickIndicator';

export const VendorPhone: React.FC = () => {
  const [view, setView] = useState<'incoming' | 'checklist' | 'upload' | 'done'>('incoming');
  const [clickPos, setClickPos] = useState<{x: number | string, y: number | string} | null>(null);

  useEffect(() => {
    const handleReceiveOrder = () => setView('incoming');
    const handleAcceptOrder = () => setView('checklist');
    
    const handleClick = (payload: any) => {
        if (payload.device === 'vendor') {
            setClickPos({ x: payload.x, y: payload.y });
        }
    };
    
    // Simplification: After checklist, we show upload screen.
    if(view === 'checklist') {
        const timer = setTimeout(() => setView('upload'), 3500); // 4 items * 800ms roughly
        return () => clearTimeout(timer);
    }
    
    demoEmitter.on('VENDOR_RECEIVE_ORDER', handleReceiveOrder);
    demoEmitter.on('VENDOR_ACCEPT_ORDER', handleAcceptOrder);
    demoEmitter.on('SHOW_CLICK_INDICATOR', handleClick);

    return () => {
      demoEmitter.off('VENDOR_RECEIVE_ORDER', handleReceiveOrder);
      demoEmitter.off('VENDOR_ACCEPT_ORDER', handleAcceptOrder);
      demoEmitter.off('SHOW_CLICK_INDICATOR', handleClick);
    };
  }, [view]);

  return (
    <div className="w-full h-full bg-black relative font-sans overflow-hidden">
      {/* Click Indicator Layer */}
      {clickPos && (
        <ClickIndicator 
            x={typeof clickPos.x === 'string' ? parseFloat(clickPos.x)/100 * 320 : clickPos.x as number} 
            y={typeof clickPos.y === 'string' ? parseFloat(clickPos.y)/100 * 700 : clickPos.y as number} 
            onComplete={() => setClickPos(null)}
        />
      )}

      {/* Android Status Bar Simulation */}
      <div className="absolute top-0 left-0 right-0 h-8 z-50 flex justify-between items-center px-4 text-white text-xs">
        <span>10:32</span>
        <div className="flex gap-2 items-center">
          <div className="flex gap-0.5 items-end h-2.5">
             <div className="w-0.5 h-1 bg-white"></div>
             <div className="w-0.5 h-1.5 bg-white"></div>
             <div className="w-0.5 h-2.5 bg-white"></div>
          </div>
          <div className="w-3 h-3 border border-white rounded-[2px] flex items-center justify-center">
             <div className="w-2 h-2 bg-white rounded-[1px]"></div>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {view === 'incoming' && <IncomingOrder key="incoming" />}
        {view === 'checklist' && <PreparationChecklist key="checklist" />}
        {view === 'upload' && <ProofUpload key="upload" />}
      </AnimatePresence>
      
      {/* Android Nav Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-10 bg-black flex justify-around items-center px-12 z-50">
         <div className="w-3 h-3 border-t-2 border-l-2 border-white/50 rotate-[-45deg]" /> {/* Back */}
         <div className="w-4 h-4 border-2 border-white/50 rounded-full" /> {/* Home */}
         <div className="w-3 h-3 border-2 border-white/50 rounded-[2px]" /> {/* Recent */}
      </div>
    </div>
  );
};
