'use client';

import { CreditCard, Smartphone, University, Apple } from 'lucide-react';
import { useSandboxStore } from '@/stores/sandbox.store';
import type { PaymentMethod } from '@/types/sandbox';

const METHODS: { value: PaymentMethod; label: string; icon: React.ReactNode; note?: string }[] = [
  {
    value: 'CARD',
    label: 'Card',
    icon: <CreditCard className="w-3.5 h-3.5" />,
  },
  {
    value: 'APPLE_PAY',
    label: 'Apple Pay',
    icon: <Apple className="w-3.5 h-3.5" />,
  },
  {
    value: 'GOOGLE_PAY',
    label: 'Google Pay',
    icon: <Smartphone className="w-3.5 h-3.5" />,
  },
  {
    value: 'ACH',
    label: 'ACH',
    icon: <University className="w-3.5 h-3.5" />,
    note: 'US only',
  },
];

export function PaymentMethodSelect() {
  const paymentMethod = useSandboxStore((s) => s.paymentMethod);
  const setPaymentMethod = useSandboxStore((s) => s.setPaymentMethod);

  return (
    <div className="space-y-2.5">
      <div className="flex items-center gap-1.5">
        <CreditCard className="w-4 h-4 text-hl-green" />
        <span className="text-sm font-medium text-foreground">Payment Method</span>
      </div>
      <p className="text-xs text-muted">
        Simulates the checkout payment UI shown to the user.
      </p>
      <div className="grid grid-cols-2 gap-1.5">
        {METHODS.map((m) => (
          <button
            key={m.value}
            type="button"
            onClick={() => setPaymentMethod(m.value)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium transition-colors
              ${paymentMethod === m.value
                ? 'border-hl-green/60 bg-hl-green/10 text-hl-green'
                : 'border-border text-muted hover:border-border/80 hover:text-foreground'}`}
          >
            {m.icon}
            <span>{m.label}</span>
            {m.note && <span className="ml-auto text-[9px] text-muted">{m.note}</span>}
          </button>
        ))}
      </div>
    </div>
  );
}
