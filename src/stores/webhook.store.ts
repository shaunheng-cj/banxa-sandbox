'use client';

import { create } from 'zustand';
import type { WebhookEvent } from '@/types/sandbox';

const MAX_ENTRIES = 50;

interface WebhookStore {
  events: WebhookEvent[];
  unreadCount: number;
  emit: (event: Omit<WebhookEvent, 'id' | 'timestamp'>) => void;
  markAllRead: () => void;
  clear: () => void;
}

export const useWebhookStore = create<WebhookStore>()((set) => ({
  events: [],
  unreadCount: 0,
  emit: (event) =>
    set((s) => {
      const newEvent: WebhookEvent = {
        ...event,
        id: crypto.randomUUID(),
        timestamp: Date.now(),
      };
      return {
        events: [newEvent, ...s.events].slice(0, MAX_ENTRIES),
        unreadCount: s.unreadCount + 1,
      };
    }),
  markAllRead: () => set({ unreadCount: 0 }),
  clear: () => set({ events: [], unreadCount: 0 }),
}));
