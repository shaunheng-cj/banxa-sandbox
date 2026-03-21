'use client';

import { Webhook, Trash2, ExternalLink } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useWebhookStore } from '@/stores/webhook.store';
import { WebhookEntry } from './WebhookEntry';

export function WebhookPanel() {
  const { events, unreadCount, markAllRead, clear } = useWebhookStore();

  return (
    <Drawer onOpenChange={(open) => open && markAllRead()}>
      {/* FAB trigger */}
      <DrawerTrigger asChild>
        <button
          type="button"
          className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-surface border border-border
                     flex items-center justify-center shadow-lg hover:bg-surface-2 transition-colors
                     focus:outline-none focus:ring-2 focus:ring-hl-green z-50"
          aria-label="Open webhook logs"
        >
          <Webhook className="w-5 h-5 text-foreground" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-sandbox-gold
                             text-background text-[10px] font-bold flex items-center justify-center">
              {unreadCount > 9 ? '9+' : unreadCount}
            </span>
          )}
        </button>
      </DrawerTrigger>

      <DrawerContent className="bg-surface border-border max-h-[60vh]">
        <DrawerHeader className="border-b border-border pr-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <DrawerTitle className="text-foreground text-sm font-semibold">Webhook Logs</DrawerTitle>
              <span className="text-xs text-muted">({events.length} events)</span>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="https://docs.banxa.com/docs/webhooks"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-[11px] text-muted hover:text-hl-green transition-colors"
              >
                Docs
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
              <button
                type="button"
                onClick={clear}
                className="flex items-center gap-1.5 text-xs text-muted hover:text-foreground transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear
              </button>
            </div>
          </div>
          <p className="text-[11px] text-muted mt-1">
            Banxa fires a webhook POST on every order status transition. Verify with{' '}
            <span className="font-mono text-muted/80">HMAC-SHA256</span> via the{' '}
            <span className="font-mono text-muted/80">Authorization</span> header.
          </p>
        </DrawerHeader>

        <ScrollArea className="flex-1 p-4 h-full">
          {events.length === 0 ? (
            <p className="text-center text-sm text-muted py-8">
              No webhooks yet. Submit an order to begin.
            </p>
          ) : (
            <div className="space-y-2 pb-4">
              <AnimatePresence initial={false}>
                {events.map((event) => (
                  <WebhookEntry key={event.id} event={event} />
                ))}
              </AnimatePresence>
            </div>
          )}
        </ScrollArea>
      </DrawerContent>
    </Drawer>
  );
}
