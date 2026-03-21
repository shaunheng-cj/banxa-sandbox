'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const CRYPTOS = [
  { symbol: 'BTC', name: 'Bitcoin' },
  { symbol: 'ETH', name: 'Ethereum' },
  { symbol: 'USDC', name: 'USD Coin' },
  { symbol: 'USDT', name: 'Tether' },
  { symbol: 'SOL', name: 'Solana' },
  { symbol: 'ARB', name: 'Arbitrum' },
];

interface Props {
  value: string;
  onChange: (v: string) => void;
}

export function CryptoSelector({ value, onChange }: Props) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-medium text-muted">Asset</label>
      <Select value={value} onValueChange={(v) => { if (v != null) onChange(v); }}>
        <SelectTrigger className="w-full bg-surface-2 border-border text-foreground h-11">
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="bg-surface border-border">
          {CRYPTOS.map(({ symbol, name }) => (
            <SelectItem
              key={symbol}
              value={symbol}
              className="text-foreground hover:bg-surface-2 focus:bg-surface-2"
            >
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm font-semibold text-foreground">{symbol}</span>
                <span className="text-muted text-xs">{name}</span>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
