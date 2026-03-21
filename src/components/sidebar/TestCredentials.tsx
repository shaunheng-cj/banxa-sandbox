'use client';

import { useState } from 'react';
import { Copy, Check, KeyRound, ChevronDown, ChevronUp } from 'lucide-react';

interface Credential {
  label: string;
  value: string;
  hint?: string;
}

const CREDENTIALS: Credential[] = [
  { label: 'Credit Card', value: '4111 1111 1111 1111', hint: 'Any future expiry · any CVV' },
  { label: 'Phone (AU)', value: '+61 491577644' },
  { label: 'Phone PIN', value: '7203' },
  { label: 'SSN (US)', value: '222608111' },
  { label: 'CPF (Brazil)', value: '10112075088' },
  { label: 'Off-ramp BSB', value: '032-050', hint: 'Account: 111111' },
];

function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard.writeText(value.replace(/[\s-]/g, ''));
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="text-muted hover:text-hl-green transition-colors p-0.5"
      aria-label={`Copy ${value}`}
    >
      {copied ? (
        <Check className="w-3 h-3 text-hl-green" />
      ) : (
        <Copy className="w-3 h-3" />
      )}
    </button>
  );
}

export function TestCredentials() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div>
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between"
      >
        <div className="flex items-center gap-2">
          <KeyRound className="w-4 h-4 text-muted" />
          <span className="text-sm font-medium text-foreground">Test Credentials</span>
        </div>
        {expanded ? (
          <ChevronUp className="w-3.5 h-3.5 text-muted" />
        ) : (
          <ChevronDown className="w-3.5 h-3.5 text-muted" />
        )}
      </button>

      {expanded && (
        <div className="mt-2 space-y-1.5">
          {CREDENTIALS.map((cred) => (
            <div
              key={cred.label}
              className="flex items-center justify-between bg-surface-2 rounded-lg px-3 py-2"
            >
              <div className="min-w-0">
                <p className="text-[10px] text-muted">{cred.label}</p>
                <p className="text-[11px] font-mono text-foreground">{cred.value}</p>
                {cred.hint && <p className="text-[10px] text-muted/70">{cred.hint}</p>}
              </div>
              <CopyButton value={cred.value} />
            </div>
          ))}
          <a
            href="https://docs.banxa.com/docs/testing-information"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center text-[11px] text-muted hover:text-hl-green transition-colors pt-1"
          >
            View all test data →
          </a>
        </div>
      )}
    </div>
  );
}
