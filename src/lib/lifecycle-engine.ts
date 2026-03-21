import type { SandboxConfig, OrderStatus, ForcedStatus } from '@/types/sandbox';

export const STEP_ORDER: OrderStatus[] = [
  'CREATED',
  'KYC_REVIEW',
  'PAYMENT',
  'DELIVERY',
  'COMPLETED',
];

const FORCED_STATUS_MAP: Record<Exclude<ForcedStatus, 'NONE'>, OrderStatus> = {
  SUCCESS: 'COMPLETED',
  FAILED: 'FAILED',
  KYC_REQUIRED: 'PENDING_KYC',
};

export function nextStep(current: OrderStatus, config: SandboxConfig): OrderStatus {
  if (config.forceOrderStatus !== 'NONE') {
    return FORCED_STATUS_MAP[config.forceOrderStatus];
  }

  if (current === 'COMPLETED' || current === 'FAILED') return current;

  const idx = STEP_ORDER.indexOf(current);
  if (idx === -1 || idx === STEP_ORDER.length - 1) return 'COMPLETED';
  return STEP_ORDER[idx + 1];
}

export function isTerminal(status: OrderStatus): boolean {
  return status === 'COMPLETED' || status === 'FAILED';
}

export function getStepIndex(status: OrderStatus): number {
  return STEP_ORDER.indexOf(status);
}
