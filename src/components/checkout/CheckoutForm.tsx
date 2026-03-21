'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Loader2, ArrowRight, CheckCircle2, XCircle, RefreshCw, ShieldAlert } from 'lucide-react';
import { useSandboxStore } from '@/stores/sandbox.store';
import { useOrderSimulation } from '@/hooks/useOrderSimulation';
import { KYC_LIMITS } from '@/types/sandbox';
import { BuySellToggle } from './BuySellToggle';
import { CryptoSelector } from './CryptoSelector';
import { FiatAmountInput } from './FiatAmountInput';
import { FeeBreakdown } from './FeeBreakdown';
import { SumsubKycModal } from '@/components/kyc-modal/SumsubKycModal';

export function CheckoutForm() {
  const kycTier = useSandboxStore((s) => s.kycTier);
  const { submitOrder, resetOrder, forceApproveKYC, isLoading, activeOrder } = useOrderSimulation();

  const [direction, setDirection] = useState<'BUY' | 'SELL'>('BUY');
  const [crypto, setCrypto] = useState('BTC');
  const [fiatAmount, setFiatAmount] = useState('100');
  const [email, setEmail] = useState('');
  const [kycModalOpen, setKycModalOpen] = useState(false);

  const numAmount = parseFloat(fiatAmount) || 0;
  const isCompleted = activeOrder?.status === 'COMPLETED';
  const isFailed = activeOrder?.status === 'FAILED';
  const isPendingKYC = activeOrder?.status === 'PENDING_KYC';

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
          {/* Success state */}
          {isCompleted && (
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

          {/* Failed state */}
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

          {/* Form */}
          {!isCompleted && !isFailed && (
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

              <FiatAmountInput
                value={fiatAmount}
                onChange={setFiatAmount}
                kycTier={kycTier}
              />

              {/* Email */}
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

              {numAmount > 0 && (
                <FeeBreakdown fiatAmount={numAmount} crypto={crypto} />
              )}

              {/* Submit */}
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

              {/* KYC Required — opens Sumsub mock modal */}
              <AnimatePresence>
                {isPendingKYC && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="rounded-xl bg-sandbox-gold/10 border border-sandbox-gold/30 p-4 space-y-3"
                  >
                    <div className="flex items-center gap-2">
                      <ShieldAlert className="w-4 h-4 text-sandbox-gold shrink-0" />
                      <p className="text-sm font-semibold text-sandbox-gold">Identity Verification Required</p>
                    </div>
                    <p className="text-xs text-muted leading-relaxed">
                      This order requires KYC at <span className="text-foreground font-medium">{KYC_LIMITS[kycTier].label}</span>.
                      Complete the Sumsub verification flow to continue.
                    </p>
                    <button
                      type="button"
                      onClick={() => setKycModalOpen(true)}
                      className="w-full py-2.5 bg-sandbox-gold text-background text-sm font-bold rounded-lg
                                 hover:bg-sandbox-gold/90 active:scale-[0.98] transition-all"
                    >
                      Complete Identity Verification →
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.form>
          )}
        </AnimatePresence>
      </div>

      <SumsubKycModal
        isOpen={kycModalOpen}
        onClose={() => setKycModalOpen(false)}
        kycTier={kycTier}
        onApprove={forceApproveKYC}
      />
    </div>
  );
}
