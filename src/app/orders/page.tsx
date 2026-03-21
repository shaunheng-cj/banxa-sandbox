'use client';

import { useOrderStore } from '@/stores/order.store';
import { ShoppingBag } from 'lucide-react';

const STATUS_COLORS: Record<string, string> = {
  IDLE: 'text-muted',
  CREATED: 'text-hl-green',
  PENDING_KYC: 'text-sandbox-gold',
  KYC_REVIEW: 'text-sandbox-gold',
  PAYMENT: 'text-hl-green',
  DELIVERY: 'text-hl-green',
  COMPLETED: 'text-hl-green',
  FAILED: 'text-red-400',
};

export default function OrdersPage() {
  const activeOrder = useOrderStore((s) => s.activeOrder);

  return (
    <div className="min-h-screen p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-xl font-bold text-foreground">Orders</h1>
        <p className="text-sm text-muted mt-1">
          Orders submitted during this sandbox session.
        </p>
      </div>

      <div className="bg-surface border border-border rounded-xl overflow-hidden">
        {/* Table header */}
        <div className="grid grid-cols-5 px-5 py-3 border-b border-border text-xs text-muted font-medium uppercase tracking-wide">
          <span>Order ID</span>
          <span>Status</span>
          <span>Amount</span>
          <span>Asset</span>
          <span>Created</span>
        </div>

        {activeOrder ? (
          <div className="grid grid-cols-5 px-5 py-4 items-center text-sm border-b border-border last:border-0">
            <span className="font-mono text-foreground text-xs">{activeOrder.id}</span>
            <span className={`font-medium text-xs ${STATUS_COLORS[activeOrder.status] ?? 'text-muted'}`}>
              {activeOrder.status}
            </span>
            <span className="text-foreground">
              {activeOrder.fiatAmount.toLocaleString('en-US', {
                style: 'currency',
                currency: activeOrder.fiatCurrency,
              })}
            </span>
            <span className="text-foreground">{activeOrder.crypto}</span>
            <span className="text-muted text-xs">
              {new Date(activeOrder.createdAt).toLocaleString()}
            </span>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 gap-3 text-center">
            <div className="w-10 h-10 rounded-xl bg-surface border border-border flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-muted" />
            </div>
            <p className="text-sm text-muted">No orders yet</p>
            <p className="text-xs text-muted/60">Submit one from the Dashboard to see it here.</p>
          </div>
        )}
      </div>
    </div>
  );
}
