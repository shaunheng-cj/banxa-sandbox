'use client';

import { useSandboxStore } from '@/stores/sandbox.store';
import { Slider } from '@/components/ui/slider';
import { Timer } from 'lucide-react';
import { DocsLink } from './DocsLink';

export function LatencySlider() {
  const { simulatedLatency, setSimulatedLatency } = useSandboxStore();

  const label = simulatedLatency === 0 ? 'Instant' : `${simulatedLatency}ms`;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Timer className="w-4 h-4 text-muted" />
          <span className="text-sm font-medium text-foreground">Simulated Latency</span>
        </div>
        <span className="text-xs font-mono text-hl-green">{label}</span>
      </div>
      <Slider
        min={0}
        max={3000}
        step={50}
        value={[simulatedLatency]}
        onValueCommitted={(v) => setSimulatedLatency(Array.isArray(v) ? v[0] : v)}
        className="[&_[role=slider]]:bg-hl-green [&_[role=slider]]:border-hl-green"
      />
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted">
          Adds a delay to all simulated API responses.
        </p>
        <DocsLink href="https://docs.banxa.com/docs/testing-information" label="Docs" />
      </div>
    </div>
  );
}
