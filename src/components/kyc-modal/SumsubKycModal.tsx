'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Shield, ChevronRight, Loader2 } from 'lucide-react';
import type { KycTier } from '@/types/sandbox';
import { KYC_LIMITS } from '@/types/sandbox';

// Actual Sumsub KYC UI screenshots from sumsub.com/how-to-pass-verification/
const SUMSUB_SCREENS = [
  { src: 'https://sumsub.com/_next/static/media/cont-1.7041282d.png', label: 'Consent' },
  { src: 'https://sumsub.com/_next/static/media/cont-2.580006df.png', label: 'Document' },
  { src: 'https://sumsub.com/_next/static/media/cont-4.cda1bf86.png', label: 'Liveness' },
  { src: 'https://sumsub.com/_next/static/media/cont-6.58a36d31.png', label: 'Submitted' },
];

interface Props {
  isOpen: boolean;
  onClose: () => void;
  kycTier: KycTier;
  onApprove: () => void;
}

export function SumsubKycModal({ isOpen, onClose, kycTier, onApprove }: Props) {
  const [screenIndex, setScreenIndex] = useState(0);
  const [isLastProcessing, setIsLastProcessing] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setScreenIndex(0);
      setIsLastProcessing(false);
    }
  }, [isOpen]);

  function handleContinue() {
    if (isLastProcessing) {
      onApprove();
      onClose();
      return;
    }
    const next = screenIndex + 1;
    if (next >= SUMSUB_SCREENS.length) {
      setIsLastProcessing(true);
      setTimeout(() => setIsLastProcessing(false), 1800);
    } else {
      setScreenIndex(next);
    }
  }

  const isLast = screenIndex === SUMSUB_SCREENS.length - 1;
  const isProcessing = isLastProcessing;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        onClick={!isProcessing ? onClose : undefined}
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 10 }}
        transition={{ duration: 0.18 }}
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-[440px] overflow-hidden"
      >
        {/* Sandbox badge */}
        <div className="absolute top-3 left-3 z-10 text-[9px] font-bold bg-amber-100 text-amber-700 border border-amber-200 rounded px-1.5 py-0.5">
          SANDBOX MOCK
        </div>

        {/* Header */}
        <div className="px-6 pt-8 pb-4 border-b border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-[#1675e0] rounded-md flex items-center justify-center">
                <Shield className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="text-[11px] text-gray-400 font-medium">Powered by Sumsub</span>
              <span className="text-[10px] text-gray-300">·</span>
              <span className="text-[10px] text-gray-400">{KYC_LIMITS[kycTier].label}</span>
            </div>
            {!isProcessing && (
              <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Step dots */}
          <div className="flex gap-1.5">
            {SUMSUB_SCREENS.map((_, i) => (
              <div
                key={i}
                className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                  i <= screenIndex ? 'bg-[#1675e0]' : 'bg-gray-200'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Screenshot */}
        <AnimatePresence mode="wait">
          <motion.div
            key={screenIndex}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.18 }}
            className="relative bg-gray-50"
          >
            {isProcessing ? (
              <div className="flex flex-col items-center justify-center gap-4 py-16">
                <Loader2 className="w-10 h-10 text-[#1675e0] animate-spin" />
                <p className="text-sm text-gray-600 font-medium">Submitting verification…</p>
              </div>
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={SUMSUB_SCREENS[screenIndex].src}
                alt={`Sumsub KYC — ${SUMSUB_SCREENS[screenIndex].label}`}
                className="w-full object-contain max-h-[380px]"
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Footer */}
        <div className="px-6 py-5 border-t border-gray-100">
          <button
            type="button"
            onClick={handleContinue}
            disabled={isProcessing}
            className="w-full py-3 bg-[#1675e0] hover:bg-blue-700 disabled:bg-gray-200 disabled:text-gray-400
                       text-white font-semibold text-sm rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Processing…
              </>
            ) : isLast ? (
              'Complete Verification →'
            ) : (
              <>
                Continue
                <ChevronRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
