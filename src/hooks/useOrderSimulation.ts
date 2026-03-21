'use client';

import { useSandboxStore } from '@/stores/sandbox.store';
import { useOrderStore } from '@/stores/order.store';
import { useWebhookStore } from '@/stores/webhook.store';
import { resolveKycStatus, storeEmail } from '@/lib/kyc-engine';
import { nextStep, isTerminal } from '@/lib/lifecycle-engine';
import { withLatency } from '@/lib/latency';
import { computeFees } from '@/lib/fee-engine';
import type { Order } from '@/types/sandbox';

interface SubmitParams {
  crypto: string;
  fiatAmount: number;
  fiatCurrency: string;
  email: string;
  direction: 'BUY' | 'SELL';
}

export function useOrderSimulation() {
  const config = useSandboxStore();
  const { activeOrder, isLoading, createOrder, setStatus, setLoading, resetOrder } = useOrderStore();
  const emit = useWebhookStore((s) => s.emit);

  async function submitOrder(params: SubmitParams) {
    setLoading(true);

    await withLatency(() => {}, config.simulatedLatency);

    const initialStatus = resolveKycStatus(config, params.email);
    const lineItems = computeFees(params.fiatAmount, config.feeStrategy);

    const order: Order = {
      id: crypto.randomUUID(),
      status: initialStatus,
      crypto: params.crypto,
      fiatAmount: params.fiatAmount,
      fiatCurrency: params.fiatCurrency,
      email: params.email,
      direction: params.direction,
      lineItems,
      createdAt: Date.now(),
    };

    createOrder(order);
    emit({ type: 'order.created', payload: { ...order } });

    // Known user + auto-approve: skip KYC entirely, jump straight to COMPLETED
    if (initialStatus === 'COMPLETED') {
      emit({ type: 'kyc.approved', payload: { orderId: order.id, email: params.email, reason: 'persistent_identity' } });
      emit({ type: 'order.completed', payload: { orderId: order.id, status: 'COMPLETED' } });
    } else if (config.forceOrderStatus !== 'NONE') {
      await withLatency(() => {}, config.simulatedLatency);
      const forced = config.forceOrderStatus === 'SUCCESS' ? 'COMPLETED'
        : config.forceOrderStatus === 'FAILED' ? 'FAILED'
        : 'PENDING_KYC';
      setStatus(forced);
      emit({
        type: forced === 'COMPLETED' ? 'order.completed' : 'order.failed',
        payload: { orderId: order.id, status: forced },
      });
    }

    setLoading(false);
  }

  async function advanceLifecycle() {
    if (!activeOrder || isTerminal(activeOrder.status) || isLoading) return;

    setLoading(true);

    // From CREATED, go to PENDING_KYC first so the KYC modal is shown
    if (activeOrder.status === 'CREATED') {
      await withLatency(() => {}, config.simulatedLatency);
      setStatus('PENDING_KYC');
      setLoading(false);
      return;
    }

    const newStatus = await withLatency(
      () => nextStep(activeOrder.status, config),
      config.simulatedLatency
    );
    setStatus(newStatus);

    const eventType =
      newStatus === 'COMPLETED' ? 'order.completed'
      : newStatus === 'FAILED' ? 'order.failed'
      : 'order.advanced';

    emit({ type: eventType, payload: { orderId: activeOrder.id, status: newStatus } });

    if (newStatus === 'KYC_REVIEW') {
      emit({ type: 'kyc.approved', payload: { orderId: activeOrder.id, email: activeOrder.email } });
    }

    setLoading(false);
  }

  async function forceApproveKYC() {
    if (!activeOrder || isLoading) return;

    setLoading(true);
    storeEmail(activeOrder.email);

    await withLatency(() => {}, config.simulatedLatency);
    // Mark KYC as reviewed then immediately advance to payment
    setStatus('KYC_REVIEW');
    emit({ type: 'kyc.approved', payload: { orderId: activeOrder.id, email: activeOrder.email } });
    await withLatency(() => {}, Math.min(config.simulatedLatency, 400));
    setStatus('PAYMENT');
    emit({ type: 'order.advanced', payload: { orderId: activeOrder.id, status: 'PAYMENT' } });
    setLoading(false);
  }

  return { submitOrder, advanceLifecycle, forceApproveKYC, resetOrder, isLoading, activeOrder };
}
