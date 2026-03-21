'use client';

import { useState } from 'react';
import { CheckCircle2, Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

const SAMPLE_PAYLOAD = {
  data: {
    orderId: 'ORD-20240321-7841',
    accountRef: 'partner_user_abc123',
    fiatCurrency: 'USD',
    fiatAmount: '150.00',
    walletAddress: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
    coin: 'ETH',
    coinAmount: '0.0523',
    orderStatus: 'complete',
    paymentStatus: 'paymentReceived',
    identityStatus: 'approved',
    fulfillmentStatus: 'cryptoTransferred',
    createdAt: '2024-03-21T10:30:00Z',
    updatedAt: '2024-03-21T10:45:00Z',
  },
};

const PAYLOAD_STR = JSON.stringify(SAMPLE_PAYLOAD, null, 2);

function WebhookUrlCard({
  label,
  defaultValue,
}: {
  label: string;
  defaultValue: string;
}) {
  const [url, setUrl] = useState(defaultValue);
  const [sent, setSent] = useState(false);

  function handleSend() {
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  }

  return (
    <div className="bg-surface border border-border rounded-xl p-5 space-y-3">
      <div className="flex items-center gap-2">
        <h2 className="text-sm font-semibold text-foreground">{label}</h2>
      </div>
      <input
        type="url"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="https://"
        className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-1 focus:ring-hl-green/50"
      />
      <div className="flex items-center gap-3">
        <Button
          size="sm"
          onClick={handleSend}
          className="bg-hl-green text-black hover:bg-hl-green/90 font-medium text-xs"
        >
          Send Test Request
        </Button>
        {sent && (
          <div className="flex items-center gap-1.5 text-hl-green text-xs font-medium">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Success (200)
          </div>
        )}
      </div>
    </div>
  );
}

function PayloadCard() {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard.writeText(PAYLOAD_STR);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="bg-surface border border-border rounded-xl p-5 space-y-4">
      <div>
        <h2 className="text-sm font-semibold text-foreground">Webhook Requests</h2>
        <p className="text-xs text-muted mt-1">
          Banxa fires a POST to your URL on every order status transition. Below is the exact payload shape.
        </p>
      </div>

      {/* Status chip */}
      <div className="flex items-center gap-2 p-3 bg-hl-green/10 border border-hl-green/20 rounded-lg">
        <CheckCircle2 className="w-4 h-4 text-hl-green shrink-0" />
        <div>
          <p className="text-xs font-semibold text-hl-green">Success (200)</p>
          <p className="text-xs text-muted">Webhook successfully delivered and confirmed with 200 OK response</p>
        </div>
      </div>

      {/* Payload */}
      <div className="relative">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-muted font-medium uppercase tracking-wide">Sample Payload</span>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 text-xs text-muted hover:text-foreground transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-hl-green" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        <pre className="bg-background border border-border rounded-lg p-4 text-xs text-foreground font-mono overflow-x-auto leading-relaxed">
          {PAYLOAD_STR}
        </pre>
      </div>

      {/* HMAC note */}
      <div className="p-3 bg-sandbox-gold/5 border border-sandbox-gold/20 rounded-lg space-y-1">
        <p className="text-xs font-semibold text-sandbox-gold">HMAC Verification</p>
        <p className="text-xs text-muted">
          Verify authenticity via the <code className="font-mono text-foreground">Authorization</code> header:
        </p>
        <code className="block text-xs font-mono text-foreground bg-background rounded px-2 py-1 mt-1">
          Authorization: HMAC-SHA256 {'<'}signature{'>'}
        </code>
        <p className="text-xs text-muted">
          Signature = HMAC-SHA256(secret, timestamp + nonce + body)
        </p>
      </div>
    </div>
  );
}

export default function WebhooksPage() {
  return (
    <div className="min-h-screen p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-xl font-bold text-foreground">Webhooks</h1>
        <p className="text-sm text-muted mt-1">
          Configure your webhook endpoints to receive real-time order status updates.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <WebhookUrlCard
            label="Your Webhook URL"
            defaultValue="https://yourapp.com/api/webhooks/banxa"
          />
          <WebhookUrlCard label="Your NFT Webhook URL" defaultValue="" />
        </div>
        <PayloadCard />
      </div>
    </div>
  );
}
