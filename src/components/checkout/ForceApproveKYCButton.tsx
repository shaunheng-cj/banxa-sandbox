'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Loader2 } from 'lucide-react';
import { useOrderSimulation } from '@/hooks/useOrderSimulation';

export function ForceApproveKYCButton() {
  const { forceApproveKYC, isLoading } = useOrderSimulation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      <button
        type="button"
        onClick={forceApproveKYC}
        disabled={isLoading}
        className="w-full flex items-center justify-center gap-2.5 px-4 py-3.5 rounded-xl
                   bg-sandbox-gold text-background font-bold text-sm
                   hover:bg-sandbox-gold/90 active:scale-[0.98] transition-all
                   disabled:opacity-60 disabled:cursor-not-allowed shadow-lg
                   shadow-sandbox-gold/20"
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <ShieldCheck className="w-4 h-4" />
        )}
        Force Approve KYC
      </button>
      <p className="text-center text-xs text-muted mt-2">
        Saves identity to localStorage — skips KYC on future orders.
      </p>
    </motion.div>
  );
}
