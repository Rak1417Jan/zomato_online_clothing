'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, Upload, Check } from 'lucide-react';
import { demoEmitter } from '@/lib/event-emitter';

export const ProofUpload: React.FC = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);

  const handleUpload = () => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setUploaded(true);
      demoEmitter.emit('VENDOR_UPLOAD_PROOF', { imageUrl: '/images/packaged_order.png' });
    }, 1500);
  };

  return (
    <div className="h-full bg-zinc-900 flex flex-col relative text-white">
      {/* Camera Viewfinder Simulation */}
      <div className="flex-1 bg-black relative overflow-hidden">
        {!uploaded ? (
          <>
            {/* Viewfinder Grid */}
            <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 opacity-30 pointer-events-none">
              <div className="border border-white/20"></div><div className="border border-white/20"></div><div className="border border-white/20"></div>
              <div className="border border-white/20"></div><div className="border border-white/20"></div><div className="border border-white/20"></div>
              <div className="border border-white/20"></div><div className="border border-white/20"></div><div className="border border-white/20"></div>
            </div>
             
             {/* Simulated Camera Feed (Static Image for Demo) */}
             <div className="absolute inset-0 flex items-center justify-center">
                 <img 
                    src="/images/packaged_order.png" 
                    className="w-full h-full object-cover opacity-80"
                    alt="Camera Feed" 
                 />
             </div>

            <div className="absolute bottom-10 left-0 right-0 flex justify-center items-center gap-8">
              <button 
                onClick={handleUpload}
                disabled={isUploading}
                className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center relative active:scale-95 transition-transform"
              >
                <div className="w-16 h-16 bg-white rounded-full" />
              </button>
            </div>
          </>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-900">
             <motion.div 
               initial={{ scale: 0 }} 
               animate={{ scale: 1 }}
               className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mb-6"
             >
               <Check className="w-12 h-12 text-white" />
             </motion.div>
             <h2 className="text-2xl font-bold">Uploaded!</h2>
             <p className="text-zinc-400 mt-2">Customer notified instantly</p>
          </div>
        )}

        {isUploading && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-20">
            <div className="w-16 h-16 border-4 border-rose-500 border-t-transparent rounded-full animate-spin mb-4" />
            <p className="font-medium">Uploading proof...</p>
          </div>
        )}
      </div>

      <div className="h-24 bg-black flex items-center justify-center px-6">
        <p className="text-sm text-center text-zinc-500">
          Take a photo of the packaged item to verify quality
        </p>
      </div>
    </div>
  );
};
