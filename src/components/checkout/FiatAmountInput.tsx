'use client';

import { KYC_LIMITS, type KycTier } from '@/types/sandbox';
import { cn } from '@/lib/utils';

interface Props {
  value: string;
  onChange: (v: string) => void;
  kycTier: KycTier;
  currency?: string;
}

export function FiatAmountInput({ value, onChange, kycTier, currency = 'USD' }: Props) {
  const limit = KYC_LIMITS[kycTier];
  const numVal = parseFloat(value) || 0;
  const overLimit = numVal > limit.usd;

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <label className="text-xs font-medium text-muted">Amount ({currency})</label>
        <span className={cn('text-xs', overLimit ? 'text-red-400 font-medium' : 'text-muted')}>
          Max: ${limit.usd.toLocaleString()}
        </span>
      </div>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted font-medium">$</span>
        <input
          type="number"
          min="1"
          max={limit.usd}
          step="1"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            'w-full pl-7 pr-4 py-2.5 bg-surface-2 border rounded-md text-foreground text-sm',
            'focus:outline-none focus:ring-1 transition-colors',
            overLimit
              ? 'border-red-500 focus:ring-red-500'
              : 'border-border focus:ring-hl-green focus:border-hl-green'
          )}
          placeholder="100"
        />
      </div>
      {overLimit && (
        <p className="text-xs text-red-400">
          Exceeds {limit.label}. Upgrade KYC tier in Simulation Controls.
        </p>
      )}
    </div>
  );
}
