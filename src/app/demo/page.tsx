'use client';

import React, { useEffect, useState, useRef } from 'react';
import { CustomerPhone } from '@/components/devices/CustomerPhone';
import { VendorPhone } from '@/components/devices/VendorPhone';
import { OpsDashboard } from '@/components/ops-dashboard/OpsDashboard';
import { DeviceContainer } from '@/components/shared/DeviceContainer';
import { NarrationOverlay } from '@/components/shared/NarrationOverlay';
import { LoadingState } from '@/components/shared/LoadingState';
import { DemoOrchestrator } from '@/lib/demo-orchestrator';
import { DemoStep } from '@/types/demo';
import { Play, RotateCcw, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DemoPage() {
  const [currentStep, setCurrentStep] = useState<DemoStep | null>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  
  const orchestratorRef = useRef<DemoOrchestrator | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    orchestratorRef.current = new DemoOrchestrator((step) => {
      setCurrentStep(step);
      if (step === null && hasStarted) {
        setIsFinished(true);
      }
    });

    return () => {
      orchestratorRef.current?.stop();
    };
  }, [hasStarted]);

  if (!mounted) return <LoadingState />;

  const startDemo = () => {
    setHasStarted(true);
    setIsFinished(false);
    orchestratorRef.current?.start();
  };

  const restartDemo = () => {
    setIsFinished(false);
    orchestratorRef.current?.stop();
    setTimeout(() => {
         orchestratorRef.current?.start();
    }, 500);
  }

  return (
    <main className="min-h-screen bg-[#050508] text-white overflow-hidden relative selection:bg-rose-500/30">
      
      {/* Dynamic Background Mesh */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-purple-900/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute top-[40%] right-[0%] w-[50%] h-[50%] bg-blue-900/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-[-10%] left-[20%] w-[40%] h-[40%] bg-rose-900/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '4s' }} />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.03]" />
      </div>

      <div className="relative z-10 h-screen flex flex-col p-4 md:p-6 lg:p-8">
        
        {/* Header */}
        <header className="flex justify-between items-center mb-6 lg:mb-10">
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-rose-500 via-amber-500 to-violet-600 rounded-2xl flex items-center justify-center font-display font-bold text-2xl shadow-lg shadow-rose-500/20 text-white">
                <Zap className="w-6 h-6 fill-white" />
              </div>
              <div>
                  <h1 className="text-2xl font-display font-bold tracking-tight text-white leading-none">FashionFlow</h1>
                  <p className="text-xs text-zinc-500 font-medium tracking-wide uppercase mt-1">Interactive Demo</p>
              </div>
           </div>
           
           <div className="flex gap-4">
                {!hasStarted && (
                <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={startDemo}
                    className="group relative flex items-center gap-3 bg-white text-black px-8 py-3 rounded-full font-bold hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all overflow-hidden"
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                    <Play className="w-5 h-5 fill-black" />
                    <span>Start Simulation</span>
                </motion.button>
                )}

                {isFinished && (
                <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={restartDemo}
                    className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 text-white px-6 py-3 rounded-full font-medium hover:bg-zinc-800 transition-colors"
                >
                    <RotateCcw className="w-4 h-4" />
                    Replay
                </motion.button>
                )}
           </div>
        </header>


        {/* Main Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr_340px] gap-8 items-center justify-items-center w-full max-w-[1920px] mx-auto h-[calc(100vh-140px)] min-h-[600px] perspective-[2000px]">
            
            {/* Customer Phone (Left) */}
            <DeviceContainer 
              deviceType="customer" 
              currentStep={currentStep}
              className="hidden lg:flex w-[340px] h-full max-h-[750px] shrink-0 origin-right" 
            >
               <CustomerPhone />
            </DeviceContainer>

            {/* Ops Dashboard (Center) */}
            <DeviceContainer 
              deviceType="dashboard" 
              currentStep={currentStep}
              className="w-full h-full max-h-[750px] min-h-[400px]" 
            >
               <OpsDashboard />
            </DeviceContainer>

            {/* Vendor Phone (Right) */}
            <DeviceContainer 
              deviceType="vendor" 
              currentStep={currentStep}
              className="hidden lg:flex w-[340px] h-full max-h-[750px] shrink-0 origin-left" 
            >
               <VendorPhone />
            </DeviceContainer>

        </div>

        {/* Narration Overlay */}
        <NarrationOverlay step={currentStep} />
        
      </div>
    </main>
  );
}
