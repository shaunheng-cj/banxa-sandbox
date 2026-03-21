import type { FeeStrategy, LineItem } from '@/types/sandbox';

const round2 = (n: number) => Math.round(n * 100) / 100;

export function computeFees(fiatAmount: number, strategy: FeeStrategy): LineItem[] {
  const networkFee = round2(fiatAmount * 0.0149);
  const processingFee = round2(fiatAmount * 0.005);

  if (strategy === 'ZERO_FEES') {
    return [
      { label: 'Network fee', amount: 0, isFee: true },
      { label: 'Processing fee', amount: 0, isFee: true },
    ];
  }

  return [
    { label: 'Network fee', amount: networkFee, isFee: true },
    { label: 'Processing fee', amount: processingFee, isFee: true },
  ];
}

export function computeTotal(fiatAmount: number, fees: LineItem[]): number {
  return round2(fiatAmount + fees.reduce((sum, f) => sum + f.amount, 0));
}
