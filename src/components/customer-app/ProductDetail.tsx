'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, ShieldCheck, Star, ShoppingBag } from 'lucide-react';
import { demoEmitter } from '@/lib/event-emitter';

// Placeholder image if asset is missing, but user will provide assets
const PRODUCT_IMAGE = '/images/garment_listing.png';

export const ProductDetail: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: '20%' }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, k: '20%' }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      className="absolute inset-0 bg-[#0a0a0f] z-20 overflow-y-auto"
    >
      {/* Product Image */}
      <div className="relative h-[60%] w-full bg-zinc-900 group">
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-[#0a0a0f]" />
        
        <img 
          src={PRODUCT_IMAGE} 
          alt="Beige Party Dress" 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
        />
        
        <button className="absolute top-12 left-4 p-3 bg-black/20 hover:bg-black/40 backdrop-blur-md rounded-full text-white transition-colors border border-white/10">
          <ArrowLeft className="w-5 h-5" />
        </button>
        
        <div className="absolute bottom-6 left-6 flex gap-2">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-lg">
                <ShieldCheck className="w-3.5 h-3.5 text-green-400" />
                <span>Verified Quality</span>
            </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 -mt-6 relative z-10">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-3xl font-display font-bold text-white mb-2 leading-none">Beige Party Dress</h1>
            <p className="text-zinc-400 text-sm font-medium flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-rose-500" />
                The Glam Room • 2.3 km
            </p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold bg-gradient-to-r from-amber-200 to-amber-500 bg-clip-text text-transparent">₹2,499</p>
            <p className="text-xs text-zinc-600 line-through font-medium">₹4,999</p>
          </div>
        </div>

        {/* Size Selector */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-3">
             <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider">Select Size</p>
             <p className="text-xs text-rose-400 font-medium cursor-pointer hover:underline">Size Guide</p>
          </div>
          
          <div className="flex gap-3">
            {['S', 'M', 'L', 'XL'].map((size) => (
              <button 
                key={size}
                className={`w-12 h-12 rounded-2xl flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                  size === 'M' 
                    ? 'bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.3)] scale-110 border-0' 
                    : 'bg-zinc-900 border border-zinc-800 text-zinc-500 hover:border-zinc-600'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Delivery Info */}
        <div className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-zinc-900 to-zinc-900/50 border border-white/5 mb-6">
          <div className="p-3 bg-rose-500/10 rounded-xl">
            <Clock className="w-5 h-5 text-rose-400" />
          </div>
          <div>
            <p className="text-sm font-bold text-white">Instant Delivery</p>
            <p className="text-xs text-zinc-400">Get it by <span className="text-rose-400 font-bold">7:45 PM</span> (45 mins)</p>
          </div>
        </div>

        {/* CTA */}
        <button 
          onClick={() => demoEmitter.emit('CUSTOMER_PLACE_ORDER')}
          className="w-full bg-gradient-to-r from-amber-200 to-amber-500 text-black py-4 rounded-2xl font-bold text-lg shadow-lg shadow-amber-500/20 hover:brightness-110 active:scale-95 transition-all relative overflow-hidden group pb-safe"
        >
          <div className="flex items-center justify-center gap-2 relative z-10">
              <ShoppingBag className="w-5 h-5" />
              <span>Confirm Order</span>
          </div>
          <div className="absolute inset-0 bg-white/40 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
        </button>
      </div>
    </motion.div>
  );
};
