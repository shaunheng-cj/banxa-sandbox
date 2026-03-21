'use client';

import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { OrderStatus } from '@/types/sandbox';

type StepState = 'completed' | 'active' | 'failed' | 'pending';

interface Props {
  state: StepState;
  index: number;
  label: string;
  sublabel?: string;
  apiStatus?: string;
  currentStatus: OrderStatus;
}

export function StepNode({ state, index, label, sublabel, apiStatus }: Props) {
  return (
    <div className="flex items-start gap-3">
      {/* Bubble */}
      <div className="relative flex flex-col items-center">
        <motion.div
          animate={state === 'active' ? { scale: [1, 1.05, 1] } : { scale: 1 }}
          transition={{ repeat: state === 'active' ? Infinity : 0, duration: 2 }}
          className={cn(
            'w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold z-10 relative',
            state === 'completed' && 'bg-hl-green text-background',
            state === 'active' && 'bg-hl-green/20 text-hl-green border-2 border-hl-green animate-pulse-ring',
            state === 'failed' && 'bg-red-500/20 text-red-400 border-2 border-red-500',
            state === 'pending' && 'bg-surface-2 text-muted border-2 border-border'
          )}
        >
          {state === 'completed' ? (
            <Check className="w-4 h-4" strokeWidth={2.5} />
          ) : state === 'failed' ? (
            <X className="w-4 h-4" strokeWidth={2.5} />
          ) : (
            index + 1
          )}
        </motion.div>
      </div>

      {/* Label */}
      <div className="pt-1 min-w-0 flex-1">
        <p className={cn(
          'text-sm font-medium',
          state === 'completed' ? 'text-hl-green' :
          state === 'active' ? 'text-foreground' :
          state === 'failed' ? 'text-red-400' : 'text-muted'
        )}>
          {label}
        </p>
        {sublabel && <p className="text-xs text-muted mt-0.5">{sublabel}</p>}
        {apiStatus && (
          <p className="text-[10px] font-mono text-muted/60 mt-1">
            API: <span className="text-muted/80">{apiStatus}</span>
          </p>
        )}
      </div>
    </div>
  );
}
