'use client';

import { Loader2, ChevronRight } from 'lucide-react';
import { useOrderSimulation } from '@/hooks/useOrderSimulation';
import { isTerminal, STEP_ORDER } from '@/lib/lifecycle-engine';

const STEP_LABELS: Record<string, string> = {
  CREATED: 'Created',
  KYC_REVIEW: 'KYC Review',
  PAYMENT: 'Payment',
  DELIVERY: 'Delivery',
  COMPLETED: 'Completed',
};

export function StepTriggerButton() {
  const { advanceLifecycle, isLoading, activeOrder } = useOrderSimulation();

  if (!activeOrder || isTerminal(activeOrder.status)) return null;

  const currentIdx = STEP_ORDER.indexOf(activeOrder.status);
  // PENDING_KYC is not in STEP_ORDER — KYC flow is handled in the checkout panel
  if (currentIdx === -1) return null;
  const nextStatus = currentIdx < STEP_ORDER.length - 1 ? STEP_ORDER[currentIdx + 1] : null;

  if (!nextStatus) return null;

  return (
    <button
      type="button"
      onClick={advanceLifecycle}
      disabled={isLoading}
      className="mt-4 w-full flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg
                 border border-hl-green/30 text-hl-green text-xs font-medium
                 hover:bg-hl-green/5 active:scale-[0.98] transition-all
                 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {isLoading ? (
        <Loader2 className="w-3.5 h-3.5 animate-spin" />
      ) : (
        <>
          Advance to {STEP_LABELS[nextStatus]}
          <ChevronRight className="w-3.5 h-3.5" />
        </>
      )}
    </button>
  );
}
