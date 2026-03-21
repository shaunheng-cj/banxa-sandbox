'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Loader2, ArrowRight, CheckCircle2, XCircle, RefreshCw, Clock } from 'lucide-react';
import { useSandboxStore } from '@/stores/sandbox.store';
import { useOrderSimulation } from '@/hooks/useOrderSimulation';
import { BuySellToggle } from './BuySellToggle';
import { CryptoSelector } from './CryptoSelector';
import { FiatAmountInput } from './FiatAmountInput';
import { FeeBreakdown } from './FeeBreakdown';
import { PaymentForm } from './PaymentForm';
import { KycInline } from './KycInline';

export function CheckoutForm() {
  const kycTier = useSandboxStore((s) => s.kycTier);
  const paymentMethod = useSandboxStore((s) => s.paymentMethod);
  const { submitOrder, resetOrder, forceApproveKYC, advanceLifecycle, isLoading, activeOrder } = useOrderSimulation();

  const [direction, setDirection] = useState<'BUY' | 'SELL'>('BUY');
  const [crypto, setCrypto] = useState('BTC');
  const [fiatAmount, setFiatAmount] = useState('100');
  const [email, setEmail] = useState('');

  const numAmount = parseFloat(fiatAmount) || 0;
  const status = activeOrder?.status;
  const isCompleted  = status === 'COMPLETED';
  const isFailed     = status === 'FAILED';
  const isPendingKYC = status === 'PENDING_KYC';
  const isPayment    = status === 'PAYMENT';
  const isDelivery   = status === 'DELIVERY';
  const showForm     = !isCompleted && !isFailed && !isPendingKYC && !isPayment && !isDelivery;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || numAmount <= 0) return;
    await submitOrder({ crypto, fiatAmount: numAmount, fiatCurrency: 'USD', email, direction });
  }

  return (
    <div className="rounded-2xl bg-surface border border-border overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-border flex items-center justify-between">
        <div>
          <h2 className="font-semibold text-foreground">Checkout Simulation</h2>
          <p className="text-xs text-muted mt-0.5">Simulated Banxa order flow</p>
        </div>
        {activeOrder && (
          <button
            type="button"
            onClick={resetOrder}
            className="text-xs text-muted hover:text-foreground flex items-center gap-1 transition-colors"
          >
            <RefreshCw className="w-3 h-3" />
            New order
          </button>
        )}
      </div>

      <div className="p-6">
        <AnimatePresence mode="wait">
          {/* KYC inline */}
          {isPendingKYC && (
            <KycInline key="kyc" kycTier={kycTier} onApprove={forceApproveKYC} />
          )}

          {/* Payment screen */}
          {isPayment && (
            <PaymentForm key="payment" isLoading={isLoading} paymentMethod={paymentMethod} onSubmit={advanceLifecycle} />
          )}

          {/* Delivery — Hooray screen */}
          {isDelivery && activeOrder && (
            <motion.div
              key="delivery"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="space-y-5"
            >
              <div>
                <p className="text-2xl font-bold text-foreground">Hooray!</p>
                <p className="text-sm text-muted mt-1 leading-relaxed">
                  We&apos;ve got all we need. We&apos;ll work on fulfilling your order and email you as your order progresses.
                </p>
              </div>

              {/* Step badges */}
              <div className="grid grid-cols-4 gap-2 text-center">
                {[
                  { label: 'Verification', done: true },
                  { label: 'Payment',      done: true },
                  { label: 'Identity',     done: true },
                  { label: 'Fulfilment',   done: false },
                ].map(({ label, done }) => (
                  <div key={label} className="flex flex-col items-center gap-1.5">
                    <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center
                      ${done ? 'border-teal-400 bg-teal-400/10 text-teal-400' : 'border-sandbox-gold bg-sandbox-gold/10 text-sandbox-gold'}`}>
                      {done ? <CheckCircle2 className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                    </div>
                    <span className="text-[10px] text-muted leading-tight">{label}</span>
                    <span className={`text-[10px] font-medium ${done ? 'text-teal-400' : 'text-sandbox-gold'}`}>
                      {done ? 'Completed' : 'Pending'}
                    </span>
                  </div>
                ))}
              </div>

              {/* Order summary card */}
              <div className="rounded-xl bg-surface-2 border border-border p-4 space-y-2.5">
                <p className="text-center text-sm font-bold text-hl-green font-mono">
                  Order #{activeOrder.id.slice(0, 8).toUpperCase()}
                </p>
                <div className="space-y-2 text-sm">
                  {[
                    { label: 'Payment amount',  value: `$${activeOrder.fiatAmount.toFixed(2)} ${activeOrder.fiatCurrency}` },
                    { label: 'Amount to receive', value: `~${(activeOrder.fiatAmount / 1000).toFixed(4)} ${activeOrder.crypto}` },
                    { label: 'Payment method',  value: 'Card' },
                    { label: 'Network fee',     value: `$${(activeOrder.lineItems.find(i => i.label === 'Network fee')?.amount ?? 0).toFixed(2)} USD` },
                    { label: 'Processing fee',  value: `$${(activeOrder.lineItems.find(i => i.label === 'Processing fee')?.amount ?? 0).toFixed(2)} USD` },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between">
                      <span className="text-muted">{label}</span>
                      <span className="text-foreground font-medium">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Success */}
          {isCompleted && activeOrder && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center gap-4 py-8 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.1 }}
                className="w-16 h-16 rounded-full bg-hl-green/10 flex items-center justify-center"
              >
                <CheckCircle2 className="w-8 h-8 text-hl-green" />
              </motion.div>
              <div>
                <p className="font-semibold text-foreground text-lg">Order Complete</p>
                <p className="text-muted text-sm mt-1">
                  {activeOrder.direction} {activeOrder.crypto} — ${activeOrder.fiatAmount.toLocaleString()} {activeOrder.fiatCurrency}
                </p>
                <p className="text-xs text-muted mt-0.5 font-mono">{activeOrder.id.slice(0, 8)}…</p>
              </div>
            </motion.div>
          )}

          {/* Failed */}
          {isFailed && (
            <motion.div
              key="failed"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center gap-4 py-8 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center">
                <XCircle className="w-8 h-8 text-red-400" />
              </div>
              <div>
                <p className="font-semibold text-foreground text-lg">Order Failed</p>
                <p className="text-muted text-sm mt-1">Forced via Simulation Controls.</p>
              </div>
            </motion.div>
          )}

          {/* Checkout form */}
          {showForm && (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              <BuySellToggle value={direction} onChange={setDirection} />
              <CryptoSelector value={crypto} onChange={setCrypto} />
              <FiatAmountInput value={fiatAmount} onChange={setFiatAmount} kycTier={kycTier} />

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="user@example.com"
                  className="w-full px-3 py-2.5 bg-surface-2 border border-border rounded-md
                             text-foreground text-sm focus:outline-none focus:ring-1
                             focus:ring-hl-green focus:border-hl-green transition-colors"
                />
              </div>

              {numAmount > 0 && <FeeBreakdown fiatAmount={numAmount} crypto={crypto} />}

              <button
                type="submit"
                disabled={isLoading || numAmount <= 0 || !email}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl
                           bg-hl-green text-background font-bold text-sm
                           hover:bg-hl-green/90 active:scale-[0.98] transition-all
                           disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    {direction} {crypto}
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
