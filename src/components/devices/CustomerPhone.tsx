'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { MapDiscovery } from '../customer-app/MapDiscovery';
import { ProductDetail } from '../customer-app/ProductDetail';
import { OrderStatus } from '../customer-app/OrderStatus';
import { demoEmitter } from '@/lib/event-emitter';
import { ClickIndicator } from '../shared/ClickIndicator';

export const CustomerPhone: React.FC = () => {
  const [view, setView] = useState<'map' | 'product' | 'order'>('map');
  const [clickPos, setClickPos] = useState<{x: number | string, y: number | string} | null>(null);

  useEffect(() => {
    const handleSelectProduct = () => setView('product');
    const handlePlaceOrder = () => setView('order');
    
    const handleClick = (payload: any) => {
        if (payload.device === 'customer') {
            setClickPos({ x: payload.x, y: payload.y });
        }
    };

    demoEmitter.on('CUSTOMER_SELECT_PRODUCT', handleSelectProduct);
    demoEmitter.on('CUSTOMER_PLACE_ORDER', handlePlaceOrder);
    demoEmitter.on('SHOW_CLICK_INDICATOR', handleClick);

    return () => {
      demoEmitter.off('CUSTOMER_SELECT_PRODUCT', handleSelectProduct);
      demoEmitter.off('CUSTOMER_PLACE_ORDER', handlePlaceOrder);
      demoEmitter.off('SHOW_CLICK_INDICATOR', handleClick);
    };
  }, []);

  return (
    <div className="w-full h-full bg-black relative font-sans">
      {/* Click Indicator Layer */}
      {clickPos && (
        <ClickIndicator 
            x={typeof clickPos.x === 'string' ? parseFloat(clickPos.x)/100 * 320 : clickPos.x as number} 
            y={typeof clickPos.y === 'string' ? parseFloat(clickPos.y)/100 * 700 : clickPos.y as number} 
            onComplete={() => setClickPos(null)}
        />
      )}

      {/* iOS Status Bar Simulation */}
      <div className="absolute top-0 left-0 right-0 h-12 z-50 flex justify-between items-end px-6 pb-2 text-white text-xs font-medium mix-blend-difference">
        <span>9:41</span>
        <div className="flex gap-1.5">
          <div className="w-4 h-2.5 bg-white rounded-[1px]" />
          <div className="w-0.5 h-1 bg-white/30" />
        </div>
      </div>

      <AnimatePresence mode="wait">
        {view === 'map' && <MapDiscovery key="map" />}
        {view === 'product' && <ProductDetail key="product" />}
        {view === 'order' && <OrderStatus key="order" />}
      </AnimatePresence>
      
      {/* Home Indicator */}
      <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/20 rounded-full z-50" />
    </div>
  );
};
