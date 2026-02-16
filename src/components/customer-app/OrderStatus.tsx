'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Package, Truck, ShoppingBag, MapPin, ChevronRight, ShieldCheck } from 'lucide-react';
import { demoEmitter } from '@/lib/event-emitter';
import { cn } from '@/lib/utils';

export const OrderStatus: React.FC = () => {
  const [status, setStatus] = useState<'placed' | 'preparing' | 'ready' | 'delivering' | 'delivered'>('placed');
  const [proofImage, setProofImage] = useState<string | null>(null);

  useEffect(() => {
    const handleAccept = () => setStatus('preparing');
    const handleProof = () => {
      setStatus('ready');
      setProofImage('/images/packaged_order.png');
    };
    const handlePickup = () => setStatus('delivering');
    const handleDeliver = () => setStatus('delivered');

    demoEmitter.on('VENDOR_ACCEPT_ORDER', handleAccept);
    demoEmitter.on('VENDOR_UPLOAD_PROOF', handleProof);
    demoEmitter.on('RIDER_PICKUP', handlePickup);
    demoEmitter.on('ORDER_DELIVERED', handleDeliver);

    return () => {
      demoEmitter.off('VENDOR_ACCEPT_ORDER', handleAccept);
      demoEmitter.off('VENDOR_UPLOAD_PROOF', handleProof);
      demoEmitter.off('RIDER_PICKUP', handlePickup);
      demoEmitter.off('ORDER_DELIVERED', handleDeliver);
    };
  }, []);

  const steps = [
    { id: 'placed', label: 'Order Confirmed', icon: ShoppingBag, time: '10:30 AM' },
    { id: 'preparing', label: 'Being Prepared', icon: Package, time: '10:32 AM' },
    { id: 'delivering', label: 'Out for Delivery', icon: Truck, time: '10:45 AM' },
    { id: 'delivered', label: 'Delivered', icon: MapPin, time: '10:55 AM' },
  ];

  const currentStepIndex = steps.findIndex(s => s.id === (status === 'ready' ? 'preparing' : status));

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="absolute inset-0 bg-[#0a0a0f] z-30 overflow-y-auto font-sans"
    >
      <div className="p-6 pt-16">
        <div className="flex justify-between items-end mb-8">
            <h2 className="text-3xl font-display font-bold text-white leading-none">Order<br/>Status</h2>
            <div className="text-right">
                <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider">Estimated Arrival</p>
                <p className="text-xl font-bold text-emerald-400">10:55 AM</p>
            </div>
        </div>

        {/* Timeline */}
        <div className="space-y-8 relative mb-8 ml-2">
          <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-zinc-800" />
          
          {steps.map((step, index) => {
            const isCompleted = index <= currentStepIndex;
            const isCurrent = index === currentStepIndex;
            const Icon = step.icon;

            return (
              <div key={step.id} className="relative flex items-center gap-5 group">
                <motion.div 
                  initial={false}
                  animate={{ 
                      scale: isCurrent ? 1.1 : 1,
                      backgroundColor: isCompleted ? '#f43f5e' : '#27272a'
                  }}
                  className={cn(
                    "w-9 h-9 rounded-full flex items-center justify-center z-10 border-4 border-[#0a0a0f] shadow-xl relative",
                  )}
                >
                  {isCompleted ? <Check className="w-4 h-4 text-white stroke-[3px]" /> : <Icon className="w-4 h-4 text-zinc-500" />}
                  {isCurrent && <div className="absolute inset-0 bg-rose-500 rounded-full animate-ping -z-10 opacity-50" />}
                </motion.div>
                
                <div className={cn("flex-1 p-4 rounded-2xl border transition-all duration-500", 
                    isCurrent ? "bg-white/5 border-white/10" : "border-transparent"
                )}>
                  <div className="flex justify-between items-center mb-1">
                      <p className={cn(
                        "font-bold text-lg transition-colors font-display",
                        isCompleted ? "text-white" : "text-zinc-500"
                      )}>
                        {step.label}
                      </p>
                      {isCompleted && <span className="text-[10px] font-bold text-zinc-500 bg-zinc-900 px-2 py-1 rounded-full">{step.time}</span>}
                  </div>
                  
                  {isCurrent && (
                    <p className="text-xs text-rose-400 animate-pulse font-medium flex items-center gap-1">
                        Processing <ChevronRight className="w-3 h-3" />
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Trust Moment: Packaging Proof */}
        <AnimatePresence>
          {proofImage && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", bounce: 0.4 }}
              className="bg-zinc-900/50 backdrop-blur rounded-3xl p-5 border border-white/10 shadow-2xl overflow-hidden relative group"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-emerald-500/20 rounded-full">
                    <ShieldCheck className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                    <p className="text-sm font-bold text-white leading-tight">Verified Packaging</p>
                    <p className="text-[10px] text-zinc-400">Quality check passed successfully</p>
                </div>
              </div>
              
              <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden bg-black relative">
                 <img 
                   src={proofImage} 
                   alt="Packaging Proof" 
                   className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                 <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg text-[10px] text-white/90 font-medium border border-white/10 flex items-center gap-2">
                   <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                   Uploaded Just Now
                 </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </motion.div>
  );
};
