import { DemoEventType } from '@/lib/event-emitter';

export interface DemoStep {
  id: number;
  name: string;
  narration: string;
  duration: number;
  actions: Array<{
    delay: number;
    event: DemoEventType;
    payload?: any;
    clickPosition?: { x: number | string, y: number | string };
  }>;
  focusDevice?: 'customer' | 'vendor' | 'dashboard' | 'dual' | 'none';
}

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  storeName: string;
  distance: string;
  eta: string;
}

export interface OrderState {
  status: 'idle' | 'placed' | 'confirmed' | 'preparing' | 'ready' | 'assigned' | 'picked_up' | 'delivered';
  proofImage?: string;
  revenue: number;
}
