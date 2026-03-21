'use client';

import { useSandboxStore } from '@/stores/sandbox.store';
import { Switch } from '@/components/ui/switch';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { TriangleAlert, Percent } from 'lucide-react';
import { DocsLink } from './DocsLink';

export function ZeroFeeToggle() {
  const { feeStrategy, setFeeStrategy } = useSandboxStore();
  const isZero = feeStrategy === 'ZERO_FEES';

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Percent className="w-4 h-4 text-sandbox-gold" />
          <span className="text-sm font-medium text-foreground">Zero Fee Mode</span>
          {isZero && (
            <Tooltip>
              <TooltipTrigger>
                <TriangleAlert className="w-3.5 h-3.5 text-sandbox-gold cursor-help" />
              </TooltipTrigger>
              <TooltipContent
                side="right"
                className="max-w-[200px] bg-surface border-border text-foreground text-xs"
              >
                All gateway fees are zeroed. Fees subject to partner agreement. Not production pricing.
              </TooltipContent>
            </Tooltip>
          )}
        </div>
        <Switch
          checked={isZero}
          onCheckedChange={(v) => setFeeStrategy(v ? 'ZERO_FEES' : 'DEFAULT')}
          className="data-[state=checked]:bg-sandbox-gold"
        />
      </div>
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted">
          Sets all fee line items to $0.00 and shows a Sandbox badge.
        </p>
        <DocsLink href="https://docs.banxa.com/docs/overview" label="Docs" />
      </div>
    </div>
  );
}
