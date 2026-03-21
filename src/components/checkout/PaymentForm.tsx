'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, User, CreditCard, Loader2, Fingerprint, Building2, Lock } from 'lucide-react';
import type { PaymentMethod } from '@/types/sandbox';

interface PaymentFormProps {
  isLoading: boolean;
  paymentMethod: PaymentMethod;
  onSubmit: () => void;
}

const steps = [
  { icon: ShieldCheck, label: 'Verify' },
  { icon: User,        label: 'Identity' },
  { icon: CreditCard,  label: 'Payment' },
];

function StepIndicators() {
  return (
    <div className="flex items-start justify-between mb-8">
      {steps.map((step, i) => {
        const isActive = i === 2;
        const isDone   = i < 2;
        const Icon = step.icon;
        return (
          <div key={step.label} className="flex flex-col items-center gap-2 flex-1">
            <div
              className={`w-12 h-12 rounded-full border-2 flex items-center justify-center
                ${isDone || isActive ? 'border-teal-400 text-teal-400' : 'border-border text-muted'}`}
            >
              <Icon className="w-5 h-5" />
            </div>
            <span className={`text-xs ${isActive ? 'text-foreground font-medium' : isDone ? 'text-teal-400' : 'text-muted'}`}>
              {step.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

const inputCls = `w-full px-4 py-3.5 bg-surface-2 border border-border rounded-xl
  text-foreground text-sm placeholder:text-muted/50
  focus:outline-none focus:ring-1 focus:ring-teal-400 focus:border-teal-400 transition-colors`;

// ── Card ──────────────────────────────────────────────────────────────────────
function CardPayment({ isLoading, onSubmit }: { isLoading: boolean; onSubmit: () => void }) {
  const [name, setName]             = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry]         = useState('');
  const [cvv, setCvv]               = useState('');
  const [saveCard, setSaveCard]     = useState(true);
  const [errors, setErrors]         = useState<Record<string, string>>({});

  function formatCardNumber(val: string) {
    return val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
  }
  function formatExpiry(val: string) {
    const d = val.replace(/\D/g, '').slice(0, 4);
    return d.length >= 3 ? d.slice(0, 2) + '/' + d.slice(2) : d;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!name.trim())                            errs.name   = 'Card holder name is required';
    if (cardNumber.replace(/\s/g, '').length < 16) errs.card = 'Card number is required';
    if (expiry.length < 5)                        errs.expiry = 'Expiration date is required';
    if (cvv.length < 3)                           errs.cvv   = 'CVV number is required';
    setErrors(errs);
    if (Object.keys(errs).length === 0) onSubmit();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-1.5">
        <label className="text-sm font-medium text-foreground">Card Holder&apos;s Name</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. John Doe" className={inputCls} />
        {errors.name && <p className="text-xs text-red-400">{errors.name}</p>}
      </div>

      <div className="space-y-1.5">
        <label className="text-sm font-medium text-foreground">Card Number</label>
        <p className="text-xs text-muted leading-relaxed">
          <span className="font-semibold text-foreground">Tip:</span> Only Visa / Mastercard Debit and Credit cards are accepted.
          Debit card payments have a much higher chance of being accepted by your bank.
        </p>
        <div className="relative">
          <input type="text" value={cardNumber} onChange={(e) => setCardNumber(formatCardNumber(e.target.value))} placeholder="1234 1234 1234 1234" className={inputCls} />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-6 bg-surface rounded flex items-center justify-center">
            <span className="text-[9px] text-muted font-mono">···</span>
          </div>
        </div>
        {errors.card && <p className="text-xs text-red-400">{errors.card}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-foreground">Expiration Date</label>
          <input type="text" value={expiry} onChange={(e) => setExpiry(formatExpiry(e.target.value))} placeholder="MM/YY" className={inputCls} />
          {errors.expiry && <p className="text-xs text-red-400">{errors.expiry}</p>}
        </div>
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-foreground">Security Code (CVV)</label>
          <input type="text" value={cvv} onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 4))} placeholder="123" className={inputCls} />
          {errors.cvv && <p className="text-xs text-red-400">{errors.cvv}</p>}
        </div>
      </div>

      <label className="flex items-center gap-3 cursor-pointer p-3.5 bg-surface-2 border border-border rounded-xl">
        <div onClick={() => setSaveCard(!saveCard)} className={`w-5 h-5 rounded flex items-center justify-center border-2 transition-colors ${saveCard ? 'bg-teal-400 border-teal-400' : 'border-border'}`}>
          {saveCard && <svg viewBox="0 0 12 10" className="w-3 h-3 text-background fill-current"><polyline points="1,5 4,8 11,1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
        </div>
        <span className="text-sm text-foreground">Save this card for future purchases</span>
      </label>

      <button type="submit" disabled={isLoading} className="w-full py-4 rounded-xl bg-[#1a2a3a] text-muted font-semibold text-sm hover:bg-teal-500/20 hover:text-teal-300 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
        {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Submit payment'}
      </button>
    </form>
  );
}

// ── Apple Pay ─────────────────────────────────────────────────────────────────
function ApplePayPayment({ isLoading, onSubmit }: { isLoading: boolean; onSubmit: () => void }) {
  const [confirmed, setConfirmed] = useState(false);

  function handleConfirm() {
    setConfirmed(true);
    setTimeout(() => onSubmit(), 1200);
  }

  return (
    <div className="space-y-5">
      {/* Simulated Apple Pay sheet */}
      <div className="rounded-2xl overflow-hidden border border-border bg-[#1c1c1e]">
        {/* Apple Pay header */}
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
            <span className="text-white font-semibold text-sm">Apple Pay</span>
          </div>
          <Lock className="w-3.5 h-3.5 text-white/40" />
        </div>

        {/* Merchant + amount */}
        <div className="px-5 py-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-white/60 text-sm">Banxa</span>
            <span className="text-white font-semibold">$100.00</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-white/40">Network fee</span>
            <span className="text-white/60">$1.49</span>
          </div>
          <div className="h-px bg-white/10" />
          <div className="flex items-center justify-between">
            <span className="text-white text-sm font-medium">Total</span>
            <span className="text-white font-bold">$101.49</span>
          </div>

          {/* Card on file */}
          <div className="flex items-center gap-3 bg-white/5 rounded-xl px-4 py-3">
            <div className="w-8 h-5 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-sm" />
            <div>
              <p className="text-white text-xs font-medium">Visa •••• 4242</p>
              <p className="text-white/40 text-[10px]">Expires 12/26</p>
            </div>
          </div>
        </div>

        {/* Face ID / Touch ID button */}
        <div className="px-5 pb-5">
          {!confirmed ? (
            <button
              type="button"
              onClick={handleConfirm}
              disabled={isLoading}
              className="w-full py-3.5 bg-white text-black font-semibold text-sm rounded-xl flex items-center justify-center gap-2 hover:bg-white/90 active:scale-[0.98] transition-all disabled:opacity-50"
            >
              <Fingerprint className="w-5 h-5" />
              Pay with Face ID
            </button>
          ) : (
            <div className="w-full py-3.5 bg-white/10 text-white/60 font-semibold text-sm rounded-xl flex items-center justify-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              Authorising…
            </div>
          )}
        </div>
      </div>

      <p className="text-xs text-muted text-center">
        Apple Pay processes payment via your device&apos;s Secure Element. No card details are transmitted.
      </p>
    </div>
  );
}

// ── Google Pay ────────────────────────────────────────────────────────────────
function GooglePayPayment({ isLoading, onSubmit }: { isLoading: boolean; onSubmit: () => void }) {
  const [confirmed, setConfirmed] = useState(false);

  function handleConfirm() {
    setConfirmed(true);
    setTimeout(() => onSubmit(), 1200);
  }

  return (
    <div className="space-y-5">
      {/* Google Pay sheet (light) */}
      <div className="rounded-2xl overflow-hidden border border-border bg-white">
        {/* Header */}
        <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-2">
          <svg viewBox="0 0 24 24" className="w-5 h-5"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
          <span className="text-gray-800 font-semibold text-sm">Google Pay</span>
          <Lock className="w-3 h-3 text-gray-300 ml-auto" />
        </div>

        {/* Order summary */}
        <div className="px-5 py-4 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-gray-500 text-sm">Banxa</span>
            <span className="text-gray-900 font-semibold">$100.00 USD</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-400">Processing fee</span>
            <span className="text-gray-500">$0.50</span>
          </div>
          <div className="h-px bg-gray-100" />
          <div className="flex items-center justify-between">
            <span className="text-gray-700 font-medium text-sm">Total</span>
            <span className="text-gray-900 font-bold">$100.50</span>
          </div>

          {/* Payment method */}
          <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3 border border-gray-100">
            <div className="flex -space-x-1">
              <div className="w-6 h-4 rounded-sm bg-blue-600" />
              <div className="w-6 h-4 rounded-sm bg-red-500 opacity-80" />
            </div>
            <div>
              <p className="text-gray-700 text-xs font-medium">Mastercard •••• 8888</p>
              <p className="text-gray-400 text-[10px]">Expires 08/27</p>
            </div>
          </div>
        </div>

        <div className="px-5 pb-5">
          {!confirmed ? (
            <button
              type="button"
              onClick={handleConfirm}
              disabled={isLoading}
              className="w-full py-3 rounded-xl bg-[#1a73e8] text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-blue-600 active:scale-[0.98] transition-all disabled:opacity-50"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
              Pay with Google Pay
            </button>
          ) : (
            <div className="w-full py-3 bg-gray-100 text-gray-400 font-semibold text-sm rounded-xl flex items-center justify-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              Processing…
            </div>
          )}
        </div>
      </div>

      <p className="text-xs text-muted text-center">
        Google Pay uses tokenised card details — your actual card number is never shared with Banxa.
      </p>
    </div>
  );
}

// ── ACH ───────────────────────────────────────────────────────────────────────
function AchPayment({ isLoading, onSubmit }: { isLoading: boolean; onSubmit: () => void }) {
  const [routing, setRouting]   = useState('');
  const [account, setAccount]   = useState('');
  const [accType, setAccType]   = useState<'checking' | 'savings'>('checking');
  const [errors, setErrors]     = useState<Record<string, string>>({});

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (routing.length !== 9)   errs.routing = 'Routing number must be 9 digits';
    if (account.length < 4)     errs.account = 'Account number is required';
    setErrors(errs);
    if (Object.keys(errs).length === 0) onSubmit();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="flex items-center gap-2 p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl">
        <Building2 className="w-4 h-4 text-blue-400 shrink-0" />
        <p className="text-xs text-blue-300">ACH transfers are available for US bank accounts only. Funds typically settle in 3–5 business days.</p>
      </div>

      {/* Account type */}
      <div className="space-y-1.5">
        <label className="text-sm font-medium text-foreground">Account Type</label>
        <div className="grid grid-cols-2 gap-2">
          {(['checking', 'savings'] as const).map((t) => (
            <button key={t} type="button" onClick={() => setAccType(t)}
              className={`py-2.5 rounded-xl border text-sm font-medium capitalize transition-colors
                ${accType === t ? 'border-teal-400/60 bg-teal-400/10 text-teal-400' : 'border-border text-muted hover:text-foreground'}`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-sm font-medium text-foreground">Routing Number</label>
        <input type="text" value={routing} onChange={(e) => setRouting(e.target.value.replace(/\D/g, '').slice(0, 9))} placeholder="9-digit ABA routing number" className={inputCls} />
        {errors.routing && <p className="text-xs text-red-400">{errors.routing}</p>}
      </div>

      <div className="space-y-1.5">
        <label className="text-sm font-medium text-foreground">Account Number</label>
        <input type="text" value={account} onChange={(e) => setAccount(e.target.value.replace(/\D/g, '').slice(0, 17))} placeholder="Bank account number" className={inputCls} />
        {errors.account && <p className="text-xs text-red-400">{errors.account}</p>}
      </div>

      <button type="submit" disabled={isLoading} className="w-full py-4 rounded-xl bg-[#1a2a3a] text-muted font-semibold text-sm hover:bg-teal-500/20 hover:text-teal-300 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
        {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Authorise ACH Transfer'}
      </button>
    </form>
  );
}

// ── Root ──────────────────────────────────────────────────────────────────────
export function PaymentForm({ isLoading, paymentMethod, onSubmit }: PaymentFormProps) {
  return (
    <motion.div
      key="payment"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25 }}
    >
      <StepIndicators />
      <h2 className="text-2xl font-bold text-foreground mb-6">Complete your payment</h2>

      {paymentMethod === 'CARD'       && <CardPayment      isLoading={isLoading} onSubmit={onSubmit} />}
      {paymentMethod === 'APPLE_PAY'  && <ApplePayPayment  isLoading={isLoading} onSubmit={onSubmit} />}
      {paymentMethod === 'GOOGLE_PAY' && <GooglePayPayment isLoading={isLoading} onSubmit={onSubmit} />}
      {paymentMethod === 'ACH'        && <AchPayment       isLoading={isLoading} onSubmit={onSubmit} />}
    </motion.div>
  );
}
