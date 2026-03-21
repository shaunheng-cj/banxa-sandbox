'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Info } from 'lucide-react';
import { computeFees, computeTotal } from '@/lib/fee-engine';
import { useSandboxStore } from '@/stores/sandbox.store';

interface Props {
  fiatAmount: number;
  crypto: string;
}

const fmt = (n: number) =>
  n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function FeeBreakdown({ fiatAmount, crypto }: Props) {
  const feeStrategy = useSandboxStore((s) => s.feeStrategy);
  const isZero = feeStrategy === 'ZERO_FEES';
  const fees = computeFees(fiatAmount, feeStrategy);
  const total = computeTotal(fiatAmount, fees);

  return (
    <div className="space-y-2 rounded-lg bg-surface-2 p-3 text-sm">
      {/* Base amount */}
      <div className="flex items-center justify-between text-muted">
        <span>You pay</span>
        <span className="text-foreground font-medium">${fmt(fiatAmount)}</span>
      </div>

      {/* Fee lines */}
      {fees.map((fee) => (
        <div key={fee.label} className="flex items-center justify-between text-muted">
          <div className="flex items-center gap-1.5">
            <span>{fee.label}</span>
            <AnimatePresence>
              {isZero && (
                <motion.span
                  key="badge"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.15 }}
                >
                  <Tooltip>
                    <TooltipTrigger className="inline-flex items-center gap-1 cursor-help">
                        <Badge
                          variant="outline"
                          className="text-[10px] px-1 py-0 border-sandbox-gold text-sandbox-gold h-4"
                        >
                          Sandbox
                        </Badge>
                        <Info className="w-3 h-3 text-sandbox-gold" />
                    </TooltipTrigger>
                    <TooltipContent
                      side="right"
                      className="bg-surface border-border text-foreground text-xs max-w-[180px]"
                    >
                      Zeroed in Sandbox mode. Production fees apply per partner agreement.
                    </TooltipContent>
                  </Tooltip>
                </motion.span>
              )}
            </AnimatePresence>
          </div>
          <span className={isZero ? 'text-sandbox-gold' : 'text-foreground'}>
            ${fmt(fee.amount)}
          </span>
        </div>
      ))}

      {/* Divider + total */}
      <div className="border-t border-border pt-2 mt-1 flex items-center justify-between font-semibold">
        <span className="text-foreground">You receive</span>
        <span className="text-hl-green">
          ~{fmt(total / 1000)} {crypto}
        </span>
      </div>
    </div>
  );
}
