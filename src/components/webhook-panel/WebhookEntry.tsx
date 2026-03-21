'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Clipboard, Check } from 'lucide-react';
import { WebhookBadge } from './WebhookBadge';
import type { WebhookEvent } from '@/types/sandbox';
import { cn } from '@/lib/utils';

interface Props {
  event: WebhookEvent;
}

function formatTime(ts: number) {
  return new Date(ts).toLocaleTimeString('en-US', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export function WebhookEntry({ event }: Props) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard.writeText(JSON.stringify(event.payload, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <motion.div
      layout
      layoutId={event.id}
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="border border-border rounded-lg overflow-hidden"
    >
      {/* Row */}
      <button
        type="button"
        onClick={() => setExpanded((p) => !p)}
        className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-surface-2 transition-colors text-left"
      >
        <WebhookBadge type={event.type} />
        <span className="text-xs text-muted font-mono ml-auto shrink-0">
          {formatTime(event.timestamp)}
        </span>
        <ChevronDown
          className={cn('w-3.5 h-3.5 text-muted transition-transform shrink-0', expanded && 'rotate-180')}
        />
      </button>

      {/* Expanded JSON */}
      {expanded && (
        <div className="border-t border-border bg-background relative">
          <button
            type="button"
            onClick={handleCopy}
            className="absolute top-2 right-2 p-1.5 rounded-md hover:bg-surface-2 text-muted hover:text-foreground transition-colors"
            title="Copy JSON"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-hl-green" /> : <Clipboard className="w-3.5 h-3.5" />}
          </button>
          <pre className="p-3 text-xs font-mono text-foreground overflow-x-auto whitespace-pre-wrap break-all pr-10">
            {JSON.stringify(event.payload, null, 2)}
          </pre>
        </div>
      )}
    </motion.div>
  );
}
