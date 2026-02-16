'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { DemoStep } from '@/types/demo';

interface DeviceContainerProps {
  children: React.ReactNode;
  deviceType: 'customer' | 'vendor' | 'dashboard';
  currentStep: DemoStep | null;
  className?: string;
}

export const DeviceContainer: React.FC<DeviceContainerProps> = ({ 
  children, 
  deviceType, 
  currentStep,
  className 
}) => {
  const isFocused = React.useMemo(() => {
    if (!currentStep?.focusDevice) return false;
    if (currentStep.focusDevice === 'dual') {
      return deviceType === 'customer' || deviceType === 'vendor';
    }
    return currentStep.focusDevice === deviceType;
  }, [currentStep, deviceType]);

  const isBlurred = currentStep?.focusDevice && !isFocused;

  return (
    <motion.div
      className={cn(
        "device-frame relative flex flex-col items-center justify-center transition-all duration-700", 
        deviceType === 'dashboard' ? "aspect-video w-full max-w-5xl" : "aspect-[9/19] h-[80vh]",
        className
      )}
      animate={{
        scale: isFocused ? 1.05 : (isBlurred ? 0.92 : 1),
        opacity: isFocused ? 1 : (isBlurred ? 0.4 : 1),
        filter: isFocused 
          ? 'blur(0px) brightness(1.1)' 
          : (isBlurred ? 'blur(8px) brightness(0.4) grayscale(0.5)' : 'blur(0px) brightness(1)'),
      }}
    >
      {/* Device Label */}
      <div 
        className={cn(
          "absolute -top-10 left-1/2 -translate-x-1/2 text-xs font-bold tracking-[0.2em] uppercase transition-all duration-500",
          isFocused ? "text-amber-400 opacity-100 translate-y-0" : "text-zinc-600 opacity-0 translate-y-4"
        )}
      >
        {deviceType} Device
      </div>

      <div className={cn(
        "w-full h-full overflow-hidden bg-zinc-950 relative",
        isFocused && "shadow-[inset_0_0_100px_rgba(0,0,0,0.8)]"
      )}>
        {children}
      </div>
      
      {/* Reflection effect */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none opacity-30" />
    </motion.div>
  );
};
