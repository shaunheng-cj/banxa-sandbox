'use client';

import { Badge } from '@/components/ui/badge';
import type { WebhookEvent } from '@/types/sandbox';

const EVENT_STYLES: Record<WebhookEvent['type'], { label: string; className: string }> = {
  'order.created':   { label: 'order.created',   className: 'border-blue-500 text-blue-400' },
  'order.completed': { label: 'order.completed',  className: 'border-hl-green text-hl-green' },
  'order.failed':    { label: 'order.failed',     className: 'border-red-500 text-red-400' },
  'order.advanced':  { label: 'order.advanced',   className: 'border-purple-500 text-purple-400' },
  'kyc.approved':    { label: 'kyc.approved',     className: 'border-sandbox-gold text-sandbox-gold' },
};

interface Props {
  type: WebhookEvent['type'];
}

export function WebhookBadge({ type }: Props) {
  const style = EVENT_STYLES[type];
  return (
    <Badge
      variant="outline"
      className={`text-[10px] font-mono px-1.5 py-0.5 h-auto whitespace-nowrap ${style.className}`}
    >
      {style.label}
    </Badge>
  );
}
