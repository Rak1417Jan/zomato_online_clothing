import { demoEmitter } from './event-emitter';
import { DemoStep } from '@/types/demo';

export class DemoOrchestrator {
  private steps: DemoStep[] = [
    {
      id: 1,
      name: 'Nearby Discovery',
      narration: 'Nearby customer discovers your store',
      duration: 7000,
      focusDevice: 'customer',
      actions: [
        { 
          delay: 500, 
          event: 'CUSTOMER_DISCOVER_STORE',
          // No click needed, automatic discovery
        },
        { 
          delay: 3500, 
          event: 'CUSTOMER_SELECT_PRODUCT',
          clickPosition: { x: '60%', y: '40%' } // Coordinates for map pin
        }
      ]
    },
    {
      id: 2,
      name: 'Order Placement',
      narration: 'You receive an order — no DM, no calling',
      duration: 5000,
      focusDevice: 'dual',
      actions: [
        { 
          delay: 500, 
          event: 'CUSTOMER_PLACE_ORDER',
          clickPosition: { x: '50%', y: '85%' } // "Confirm Order" button
        },
        { delay: 1500, event: 'VENDOR_RECEIVE_ORDER' },
        { delay: 1600, event: 'VENDOR_PHONE_VIBRATE' }, // Haptic feedback
        { delay: 1800, event: 'DASHBOARD_NEW_ORDER' } // Ops visibility
      ]
    },
    {
      id: 3,
      name: 'Store Preparation',
      narration: 'Store prepares order with QC checks',
      duration: 6000,
      focusDevice: 'vendor',
      actions: [
        { 
          delay: 1000, 
          event: 'VENDOR_ACCEPT_ORDER',
          clickPosition: { x: '50%', y: '85%' } // "Accept Order" button
        },
        // Checklist Actions
        {
          delay: 2000,
          event: 'VENDOR_CHECK_ITEM',
          payload: { id: 'tag' },
          clickPosition: { x: '50%', y: '25%' }
        },
        {
          delay: 2800,
          event: 'VENDOR_CHECK_ITEM',
          payload: { id: 'qc' },
          clickPosition: { x: '50%', y: '40%' }
        },
        {
          delay: 3600,
          event: 'VENDOR_CHECK_ITEM',
          payload: { id: 'steam' },
          clickPosition: { x: '50%', y: '55%' }
        },
        {
          delay: 4400,
          event: 'VENDOR_CHECK_ITEM',
          payload: { id: 'pack' },
          clickPosition: { x: '50%', y: '70%' }
        },
        { delay: 5500, event: 'VENDOR_PREP_COMPLETE' }
      ]
    },
    {
      id: 4,
      name: 'Trust Moment',
      narration: 'Customer trust before delivery — reduces returns',
      duration: 8000,
      focusDevice: 'dual',
      actions: [
        { 
          delay: 500, 
          event: 'VENDOR_UPLOAD_PROOF',
          clickPosition: { x: '50%', y: '80%' } // Camera shutter / upload button
        },
        { delay: 1500, event: 'CUSTOMER_SEE_PROOF' }
      ]
    },
    {
      id: 5,
      name: 'Pickup',
      narration: 'Rider assigned automatically',
      duration: 5000,
      focusDevice: 'dashboard',
      actions: [
        { delay: 500, event: 'RIDER_ASSIGNED' },
        { delay: 3000, event: 'RIDER_PICKUP' }
      ]
    },
    {
      id: 6,
      name: 'Delivery & Revenue',
      narration: 'One extra sales channel. Zero effort.',
      duration: 6000,
      focusDevice: 'dashboard',
      actions: [
        { delay: 2000, event: 'ORDER_DELIVERED' }
      ]
    }
  ];

  private currentStepIndex: number = -1;
  private isRunning: boolean = false;
  private timeouts: NodeJS.Timeout[] = [];
  private onStepChange: (step: DemoStep | null) => void;

  constructor(onStepChange: (step: DemoStep | null) => void) {
    this.onStepChange = onStepChange;
  }

  public start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.currentStepIndex = -1;
    this.nextStep();
  }

  public stop() {
    this.isRunning = false;
    this.timeouts.forEach(clearTimeout);
    this.timeouts = [];
    this.currentStepIndex = -1;
    this.onStepChange(null);
  }

  private nextStep() {
    if (!this.isRunning) return;

    this.currentStepIndex++;
    
    if (this.currentStepIndex >= this.steps.length) {
      this.stop();
      return;
    }

    const step = this.steps[this.currentStepIndex];
    this.onStepChange(step);

    // Schedule actions for this step
    step.actions.forEach(action => {
      const timeout = setTimeout(() => {
        demoEmitter.emit(action.event, action.payload);
        
        // Emit click event if position is defined
        if (action.clickPosition) {
            // We need a way to target the specific device. 
            // For now, we'll emit a generic click event that devices can listen to 
            // and filter based on the current step's focusDevice or context.
            // Actually, better to emit distinct events or have devices listen to the main event
            // and check if they should show a click.
            // Let's refine the strategy: Pass clickPosition in the payload of the main event?
            // No, the payload might be used for other things. 
            // Let's emit a separate 'SHOW_CLICK_INDICATOR' event universally.
            
            demoEmitter.emit('SHOW_CLICK_INDICATOR', {
                ...action.clickPosition,
                device: step.focusDevice === 'dual' 
                    ? (action.event.startsWith('CUSTOMER') ? 'customer' : 'vendor')
                    : step.focusDevice
            });
        }
      }, action.delay);
      this.timeouts.push(timeout);
    });

    // Schedule next step
    const nextStepTimeout = setTimeout(() => {
      this.nextStep();
    }, step.duration);
    this.timeouts.push(nextStepTimeout);
  }
}
