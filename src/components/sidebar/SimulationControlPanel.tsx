'use client';

import { FlaskConical, RotateCcw } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { useSandboxStore } from '@/stores/sandbox.store';
import { useOrderStore } from '@/stores/order.store';
import { useWebhookStore } from '@/stores/webhook.store';
import { KycTierSelect } from './KycTierSelect';
import { ZeroFeeToggle } from './ZeroFeeToggle';
import { AutoApproveToggle } from './AutoApproveToggle';
import { LatencySlider } from './LatencySlider';
import { ForceStatusSelect } from './ForceStatusSelect';
import { PaymentMethodSelect } from './PaymentMethodSelect';
import { TestCredentials } from './TestCredentials';

export function SimulationControlPanel() {
  const resetConfig = useSandboxStore((s) => s.resetConfig);
  const resetOrder = useOrderStore((s) => s.resetOrder);
  const clearWebhooks = useWebhookStore((s) => s.clear);

  function handleReset() {
    resetConfig();
    resetOrder();
    clearWebhooks();
  }

  return (
    <aside className="w-72 shrink-0 h-screen sticky top-0 flex flex-col bg-background border-l border-border overflow-y-auto">
      {/* Header */}
      <div className="p-5 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-sandbox-gold/10 flex items-center justify-center">
              <FlaskConical className="w-4 h-4 text-sandbox-gold" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-foreground">Simulation Controls</h2>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-sandbox-gold animate-pulse" />
                <span className="text-xs text-sandbox-gold font-medium">SANDBOX</span>
              </div>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="w-7 h-7 text-muted hover:text-foreground"
            onClick={handleReset}
            title="Reset all"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>

      {/* Controls */}
      <div className="flex-1 p-5 space-y-5">
        <KycTierSelect />
        <Separator className="bg-border" />
        <ZeroFeeToggle />
        <Separator className="bg-border" />
        <AutoApproveToggle />
        <Separator className="bg-border" />
        <ForceStatusSelect />
        <Separator className="bg-border" />
        <PaymentMethodSelect />
        <Separator className="bg-border" />
        <LatencySlider />
      </div>

      {/* Test Credentials */}
      <div className="px-5 pb-5 border-t border-border pt-5">
        <TestCredentials />
      </div>

      {/* Footer */}
      <div className="px-5 pb-5 border-t border-border pt-4">
        <p className="text-xs text-muted text-center">
          Banxa Partner Sandbox v1.0
        </p>
      </div>
    </aside>
  );
}
