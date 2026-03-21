'use client';

import { useSandboxStore } from '@/stores/sandbox.store';
import type { ForcedStatus } from '@/types/sandbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Zap } from 'lucide-react';
import { DocsLink } from './DocsLink';

const OPTIONS: { value: ForcedStatus; label: string }[] = [
  { value: 'NONE', label: 'No override' },
  { value: 'SUCCESS', label: 'Force → Completed' },
  { value: 'FAILED', label: 'Force → Failed' },
  { value: 'KYC_REQUIRED', label: 'Force → KYC Required' },
];

export function ForceStatusSelect() {
  const { forceOrderStatus, setForceOrderStatus } = useSandboxStore();

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-sandbox-gold" />
          <span className="text-sm font-medium text-foreground">Force Order Status</span>
        </div>
        <DocsLink href="https://docs.banxa.com/docs/order-status" label="Docs" />
      </div>
      <Select value={forceOrderStatus} onValueChange={(v) => { if (v != null) setForceOrderStatus(v as ForcedStatus); }}>
        <SelectTrigger className="w-full bg-surface-2 border-border text-foreground">
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="bg-surface border-border">
          {OPTIONS.map(({ value, label }) => (
            <SelectItem
              key={value}
              value={value}
              className="text-foreground hover:bg-surface-2 focus:bg-surface-2"
            >
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <p className="text-xs text-muted">
        Short-circuits the order to a specific terminal state after latency.
      </p>
    </div>
  );
}
