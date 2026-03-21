'use client';

import { useSandboxStore } from '@/stores/sandbox.store';
import { Switch } from '@/components/ui/switch';
import { UserCheck } from 'lucide-react';
import { DocsLink } from './DocsLink';

export function AutoApproveToggle() {
  const { autoApproveKYC, toggleAutoApproveKYC } = useSandboxStore();

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <UserCheck className="w-4 h-4 text-hl-green" />
          <span className="text-sm font-medium text-foreground">Persistent Identity</span>
        </div>
        <Switch
          checked={autoApproveKYC}
          onCheckedChange={toggleAutoApproveKYC}
          className="data-[state=checked]:bg-hl-green"
        />
      </div>
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted">
          Known users skip KYC via Sumsub token sharing.
        </p>
        <DocsLink href="https://docs.banxa.com/docs/kyc-token-sharing" label="Docs" />
      </div>
    </div>
  );
}
