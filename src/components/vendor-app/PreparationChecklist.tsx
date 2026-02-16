'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { demoEmitter } from '@/lib/event-emitter';

export const PreparationChecklist: React.FC = () => {
  const [checkedItems, setCheckedItems] = useState<string[]>([]);

  const items = [
    { id: 'tag', label: 'Tag Verified', sub: 'Check price tag & brand label' },
    { id: 'qc', label: 'Quality Check', sub: 'No stains, tears, or defects' },
    { id: 'steam', label: 'Steam Pressed', sub: 'Ensure wrinkle-free' },
    { id: 'pack', label: 'Premium Packaging', sub: 'Add tissue paper & sticker' },
  ];

  useEffect(() => {
    // Listen for events to check items visually
    const handleCheck = (payload: { id: string }) => {
        setCheckedItems(prev => [...prev, payload.id]);
    };

    // We can allow the orchestrator to drive the checks via events if we want strict sync,
    // but the previous logic had local timeouts. 
    // The orchestrator emits VENDOR_CHECK_TAG etc. content? 
    // Actually orchestrator emits 'VENDOR_CHECK_ITEM' maybe?
    // Looking at orchestrator steps:
    // It emits generic events? No, let's look at orchestrator again.
    // The previous code used local timeouts.
    // Let's stick to local timeouts for simplicity of the demo flow within the component, 
    // or better, listen to the click events if they correspond to checks?
    // The orchestrator has `VENDOR_CHECK_TAG`, `VENDOR_CHECK_QC` etc events? 
    // Let's check the orchestrator file content from memory or view it.
    
    // Actually, looking at the previous file content I viewed:
    // It just had `setTimeout` in `useEffect`.
    // I will keep the local simulation for now to ensure it works as before, 
    // but strictly speaking the visual click indicator from orchestrator should match the timing.
    
    let delay = 500;
    items.forEach(item => {
      setTimeout(() => {
        setCheckedItems(prev => [...prev, item.id]);
      }, delay);
      delay += 800; // Stagger checks 800ms
    });
    
    // Note: Orchestrator durations should match this roughly.
  }, []);

  return (
    <div className="h-full bg-zinc-950 p-6 pt-16 text-white font-sans">
      <div className="mb-8">
          <h2 className="text-3xl font-display font-bold mb-1">Prepare Order</h2>
          <p className="text-zinc-500 font-medium">Order #4923 • <span className="text-amber-400">Pickup in 8 mins</span></p>
      </div>

      <div className="space-y-4">
        {items.map((item, index) => {
          const isChecked = checkedItems.includes(item.id);
          
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`flex items-start gap-4 p-4 rounded-2xl border transition-all duration-300 group ${
                isChecked 
                  ? 'bg-gradient-to-r from-emerald-500/10 to-transparent border-emerald-500/30' 
                  : 'bg-zinc-900 border-zinc-800'
              }`}
            >
              <div 
                className={`mt-1 w-6 h-6 rounded-full flex items-center justify-center border-2 transition-all duration-500 ${
                    isChecked ? 'border-emerald-500 bg-emerald-500 scale-110' : 'border-zinc-700'
                }`}
              >
                  {isChecked && <Check className="w-3.5 h-3.5 text-white stroke-[3px]" />}
              </div>
              
              <div className="flex-1">
                  <span className={`font-bold text-lg block transition-colors ${isChecked ? 'text-white' : 'text-zinc-400'}`}>
                    {item.label}
                  </span>
                  <span className="text-zinc-500 text-xs font-medium">{item.sub}</span>
              </div>

              {isChecked && (
                <motion.div 
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="self-center"
                >
                    <div className="px-2 py-1 bg-emerald-500/10 text-emerald-400 text-[10px] font-bold uppercase tracking-wider rounded">
                        Done
                    </div>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>
      
      {/* Progress Bar */}
      <div className="mt-8">
        <div className="flex justify-between text-xs font-bold uppercase text-zinc-500 mb-2">
            <span>Progress</span>
            <span className={checkedItems.length === 4 ? "text-emerald-400" : ""}>{Math.round((checkedItems.length / 4) * 100)}%</span>
        </div>
        <div className="h-2 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800">
            <motion.div 
                className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400"
                initial={{ width: 0 }}
                animate={{ width: `${(checkedItems.length / 4) * 100}%` }}
                transition={{ type: "spring", stiffness: 50 }}
            />
        </div>
      </div>
    </div>
  );
};
