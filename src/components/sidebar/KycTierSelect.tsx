'use client';

import { useSandboxStore } from '@/stores/sandbox.store';
import { KYC_LIMITS, KYC_REQUIREMENTS, type KycTier } from '@/types/sandbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Shield } from 'lucide-react';
import { DocsLink } from './DocsLink';
import { KycTierBreakdown } from './KycTierBreakdown';

export function KycTierSelect() {
  const { kycTier, setKycTier } = useSandboxStore();

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-hl-green" />
          <span className="text-sm font-medium text-foreground">KYC Tier</span>
        </div>
        <DocsLink href={KYC_REQUIREMENTS[kycTier].docsUrl} label="Docs" />
      </div>
      <Select value={kycTier} onValueChange={(v) => { if (v != null) setKycTier(v as KycTier); }}>
        <SelectTrigger className="w-full bg-surface-2 border-border text-foreground">
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="bg-surface border-border">
          {(Object.entries(KYC_LIMITS) as [KycTier, { label: string; usd: number }][]).map(
            ([tier, { label }]) => (
              <SelectItem
                key={tier}
                value={tier}
                className="text-foreground hover:bg-surface-2 focus:bg-surface-2"
              >
                {label}
              </SelectItem>
            )
          )}
        </SelectContent>
      </Select>
      <p className="text-xs text-muted">
        Sets the verification level and max order size.
      </p>
      <KycTierBreakdown tier={kycTier} />
    </div>
  );
}
