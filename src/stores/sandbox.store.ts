'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { SandboxConfig, KycTier, FeeStrategy, ForcedStatus, PaymentMethod } from '@/types/sandbox';

interface SandboxStore extends SandboxConfig {
  _hasHydrated: boolean;
  setHasHydrated: (v: boolean) => void;
  setKycTier: (tier: KycTier) => void;
  setFeeStrategy: (strategy: FeeStrategy) => void;
  toggleAutoApproveKYC: () => void;
  setForceOrderStatus: (status: ForcedStatus) => void;
  setSimulatedLatency: (ms: number) => void;
  setPaymentMethod: (method: PaymentMethod) => void;
  resetConfig: () => void;
}

const DEFAULT_CONFIG: SandboxConfig = {
  kycTier: 'TIER_1',
  feeStrategy: 'DEFAULT',
  autoApproveKYC: false,
  forceOrderStatus: 'NONE',
  simulatedLatency: 500,
  paymentMethod: 'CARD',
};

export const useSandboxStore = create<SandboxStore>()(
  persist(
    (set) => ({
      ...DEFAULT_CONFIG,
      _hasHydrated: false,
      setHasHydrated: (v) => set({ _hasHydrated: v }),
      setKycTier: (kycTier) => set({ kycTier }),
      setFeeStrategy: (feeStrategy) => set({ feeStrategy }),
      toggleAutoApproveKYC: () => set((s) => ({ autoApproveKYC: !s.autoApproveKYC })),
      setForceOrderStatus: (forceOrderStatus) => set({ forceOrderStatus }),
      setSimulatedLatency: (simulatedLatency) => set({ simulatedLatency }),
      setPaymentMethod: (paymentMethod) => set({ paymentMethod }),
      resetConfig: () => set({ ...DEFAULT_CONFIG }),
    }),
    {
      name: 'banxa-sandbox-config',
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
