'use client';

import { cn } from '@/lib/utils';

interface Props {
  value: 'BUY' | 'SELL';
  onChange: (v: 'BUY' | 'SELL') => void;
}

export function BuySellToggle({ value, onChange }: Props) {
  return (
    <div className="flex rounded-lg bg-surface-2 p-1 gap-1">
      {(['BUY', 'SELL'] as const).map((opt) => (
        <button
          key={opt}
          type="button"
          onClick={() => onChange(opt)}
          className={cn(
            'flex-1 py-2 rounded-md text-sm font-semibold transition-all duration-150',
            value === opt
              ? opt === 'BUY'
                ? 'bg-hl-green text-background shadow-sm'
                : 'bg-red-500 text-white shadow-sm'
              : 'text-muted hover:text-foreground'
          )}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}
