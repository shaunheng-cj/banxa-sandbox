'use client';

import { create } from 'zustand';
import type { Order, OrderStatus } from '@/types/sandbox';

interface OrderStore {
  activeOrder: Order | null;
  isLoading: boolean;
  createOrder: (order: Order) => void;
  setStatus: (status: OrderStatus) => void;
  setLoading: (v: boolean) => void;
  resetOrder: () => void;
}

export const useOrderStore = create<OrderStore>()((set) => ({
  activeOrder: null,
  isLoading: false,
  createOrder: (order) => set({ activeOrder: order }),
  setStatus: (status) =>
    set((s) => ({
      activeOrder: s.activeOrder ? { ...s.activeOrder, status } : null,
    })),
  setLoading: (isLoading) => set({ isLoading }),
  resetOrder: () => set({ activeOrder: null, isLoading: false }),
}));
