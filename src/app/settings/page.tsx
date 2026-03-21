'use client';

import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

const CALLBACK_VARS = [
  { key: 'orderId', example: 'ORD-20240321-7841' },
  { key: 'fiatAmount', example: '150.00' },
  { key: 'fiat', example: 'USD' },
  { key: 'coinAmount', example: '0.0523' },
  { key: 'coin', example: 'ETH' },
  { key: 'orderRef', example: 'partner_ref_abc123' },
  { key: 'orderStatus', example: 'complete' },
  { key: 'fulfillmentStatus', example: 'cryptoTransferred' },
  { key: 'paymentStatus', example: 'paymentReceived' },
  { key: 'identityStatus', example: 'approved' },
] as const;

const DEFAULT_URL = 'https://yourapp.com/onramp/success';

export default function SettingsPage() {
  const [returnUrl, setReturnUrl] = useState(DEFAULT_URL);
  const [checked, setChecked] = useState<Set<string>>(
    new Set(CALLBACK_VARS.map((v) => v.key))
  );
  const [copied, setCopied] = useState(false);

  function toggleVar(key: string) {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }

  const exampleUrl = (() => {
    const params = CALLBACK_VARS.filter((v) => checked.has(v.key))
      .map((v) => `${v.key}={${v.example}}`)
      .join('&');
    return params ? `${returnUrl || DEFAULT_URL}?${params}` : returnUrl || DEFAULT_URL;
  })();

  function handleCopy() {
    navigator.clipboard.writeText(exampleUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="min-h-screen p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-xl font-bold text-foreground">Settings</h1>
        <p className="text-sm text-muted mt-1">
          Configure your return URL and the query parameters Banxa appends after order completion.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Return URL */}
        <div className="bg-surface border border-border rounded-xl p-5 space-y-3">
          <h2 className="text-sm font-semibold text-foreground">Return URL</h2>
          <p className="text-xs text-muted">
            Users are redirected here after completing or cancelling an order.
          </p>
          <input
            type="url"
            value={returnUrl}
            onChange={(e) => setReturnUrl(e.target.value)}
            placeholder="https://yourapp.com/onramp/success"
            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-1 focus:ring-hl-green/50"
          />
        </div>

        {/* Callback vars */}
        <div className="bg-surface border border-border rounded-xl p-5 space-y-3">
          <div>
            <h2 className="text-sm font-semibold text-foreground">Dynamic callback URL variables</h2>
            <p className="text-xs text-muted mt-1">
              Selected variables are appended as query params. Example values shown on the right.
            </p>
          </div>
          <div className="space-y-0.5">
            {CALLBACK_VARS.map(({ key, example }) => (
              <label
                key={key}
                className="flex items-center justify-between py-1.5 px-2 rounded-lg hover:bg-background/50 cursor-pointer group"
              >
                <div className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={checked.has(key)}
                    onChange={() => toggleVar(key)}
                    className="w-3.5 h-3.5 rounded border-border accent-hl-green cursor-pointer"
                  />
                  <span className="text-sm text-foreground font-mono">{key}</span>
                </div>
                <span className="text-xs text-muted font-mono">{example}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Example URL preview */}
      <div className="mt-6 bg-surface border border-border rounded-xl p-5 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-foreground">Example callback URL</h2>
            <p className="text-xs text-muted mt-0.5">
              This is what Banxa will redirect to after order completion.
            </p>
          </div>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 text-xs text-muted hover:text-foreground transition-colors px-2 py-1 rounded"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-hl-green" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        <pre className="bg-background border border-border rounded-lg px-4 py-3 text-xs text-hl-green font-mono overflow-x-auto whitespace-pre-wrap break-all leading-relaxed">
          {exampleUrl}
        </pre>
      </div>
    </div>
  );
}
