export type DemoEventType = 
  | 'CUSTOMER_DISCOVER_STORE'
  | 'CUSTOMER_SELECT_PRODUCT'
  | 'CUSTOMER_PLACE_ORDER'
  | 'VENDOR_RECEIVE_ORDER'
  | 'VENDOR_PHONE_VIBRATE'
  | 'VENDOR_ACCEPT_ORDER'
  | 'VENDOR_CHECK_ITEM'
  | 'VENDOR_PREP_COMPLETE'
  | 'VENDOR_UPLOAD_PROOF'
  | 'CUSTOMER_SEE_PROOF'
  | 'DASHBOARD_NEW_ORDER'
  | 'RIDER_ASSIGNED'
  | 'RIDER_PICKUP'
  | 'ORDER_DELIVERED'
  | 'SHOW_CLICK_INDICATOR';

type Listener = (payload: any) => void;

class DemoEventEmitter {
  private listeners: Map<DemoEventType, Set<Listener>> = new Map();

  emit(type: DemoEventType, payload?: any): void {
    const callbacks = this.listeners.get(type);
    if (callbacks) {
      callbacks.forEach(callback => callback(payload));
    }
  }

  on(type: DemoEventType, callback: Listener): void {
    if (!this.listeners.has(type)) {
      this.listeners.set(type, new Set());
    }
    this.listeners.get(type)!.add(callback);
  }

  off(type: DemoEventType, callback: Listener): void {
    const callbacks = this.listeners.get(type);
    if (callbacks) {
      callbacks.delete(callback);
    }
  }
}

export const demoEmitter = new DemoEventEmitter();
