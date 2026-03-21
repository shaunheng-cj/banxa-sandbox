'use client';

import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';
import { useOrderStore } from '@/stores/order.store';
import { STEP_ORDER, getStepIndex } from '@/lib/lifecycle-engine';
import { StepNode } from './StepNode';
import { StepTriggerButton } from './StepTriggerButton';
import type { OrderStatus } from '@/types/sandbox';

const STEP_META: Record<string, { label: string; sublabel: string; apiStatus: string }> = {
  CREATED:   { label: 'Order Created', sublabel: 'KYC submitted — awaiting review',          apiStatus: 'pendingPayment' },
  KYC_REVIEW:{ label: 'KYC Review',   sublabel: 'Identity verified — ready for payment',     apiStatus: 'pendingPayment' },
  PAYMENT:   { label: 'Payment',      sublabel: 'Fiat received and confirmed',               apiStatus: 'waitingPayment → paymentReceived' },
  DELIVERY:  { label: 'Delivery',     sublabel: 'Crypto sent to blockchain',                 apiStatus: 'inProgress → cryptoTransferred' },
  COMPLETED: { label: 'Completed',    sublabel: 'Transaction finalised (2+ confirmations)',  apiStatus: 'complete' },
};

function getStepState(
  step: OrderStatus,
  current: OrderStatus,
  isFailed: boolean
): 'completed' | 'active' | 'failed' | 'pending' {
  if (isFailed && step === current) return 'failed';
  if (current === 'COMPLETED') return 'completed';
  const stepIdx = getStepIndex(step);
  const currentIdx = getStepIndex(current);
  if (currentIdx === -1) return 'pending';
  if (stepIdx < currentIdx) return 'completed';
  if (stepIdx === currentIdx) return 'active';
  return 'pending';
}

export function OrderLifecycleStepper() {
  const activeOrder = useOrderStore((s) => s.activeOrder);
  const currentStatus = activeOrder?.status ?? 'IDLE';
  const isFailed = currentStatus === 'FAILED';

  return (
    <div className="rounded-2xl bg-surface border border-border overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-border flex items-center gap-2">
        <Activity className="w-4 h-4 text-hl-green" />
        <h2 className="font-semibold text-foreground text-sm">Order Lifecycle</h2>
        {currentStatus !== 'IDLE' && (
          <span className="ml-auto text-[10px] font-mono bg-surface-2 px-2 py-0.5 rounded text-muted">
            {currentStatus}
          </span>
        )}
      </div>

      <div className="p-6">
        {currentStatus === 'IDLE' ? (
          <div className="text-center py-8">
            <p className="text-muted text-sm">Submit an order to begin simulation.</p>
          </div>
        ) : (
          <div className="relative">
            {/* Connecting lines */}
            <div className="absolute left-4 top-8 bottom-8 w-px bg-border" />

            {/* Steps */}
            <div className="space-y-6 relative">
              {STEP_ORDER.map((step, i) => {
                const state = getStepState(step as OrderStatus, currentStatus as OrderStatus, isFailed);
                const meta = STEP_META[step];
                return (
                  <div key={step} className="relative">
                    {/* Animated fill on connector */}
                    {i < STEP_ORDER.length - 1 && state === 'completed' && (
                      <motion.div
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                        className="absolute left-4 top-8 h-6 w-px bg-hl-green origin-top"
                        style={{ marginLeft: '-0.5px' }}
                      />
                    )}
                    <StepNode
                      state={state}
                      index={i}
                      label={meta.label}
                      sublabel={state !== 'pending' ? meta.sublabel : undefined}
                      apiStatus={state !== 'pending' ? meta.apiStatus : undefined}
                      currentStatus={currentStatus as OrderStatus}
                    />
                  </div>
                );
              })}

              {isFailed && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="ml-11 text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg p-3"
                >
                  Order failed. Forced via Simulation Controls.
                </motion.div>
              )}

              {currentStatus === 'PENDING_KYC' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="ml-11 text-xs text-sandbox-gold bg-sandbox-gold/10 border border-sandbox-gold/20 rounded-lg p-3"
                >
                  KYC required — click &ldquo;Complete Identity Verification&rdquo; in the checkout to continue.
                </motion.div>
              )}
            </div>
          </div>
        )}

        <StepTriggerButton />
      </div>
    </div>
  );
}
