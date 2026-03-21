'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, Check, FileText } from 'lucide-react';
import { KYC_REQUIREMENTS, KYC_LIMITS } from '@/types/sandbox';
import type { KycTier } from '@/types/sandbox';

export function KycTierBreakdown({ tier }: { tier: KycTier }) {
  const [expanded, setExpanded] = useState(false);
  const req = KYC_REQUIREMENTS[tier];

  return (
    <div className="rounded-lg bg-surface-2 border border-border overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="w-full px-3 py-2 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
      >
        <span className="text-[11px] font-medium text-muted">Requirements for this tier</span>
        {expanded ? (
          <ChevronUp className="w-3 h-3 text-muted" />
        ) : (
          <ChevronDown className="w-3 h-3 text-muted" />
        )}
      </button>

      {expanded && (
        <div className="px-3 pb-3 space-y-3 border-t border-border">
          {/* Personal info */}
          <div className="pt-2">
            <p className="text-[10px] font-semibold text-muted uppercase tracking-wide mb-1.5">
              Personal Info
            </p>
            <ul className="space-y-1">
              {req.fields.map((f) => (
                <li key={f} className="flex items-start gap-1.5 text-[11px] text-foreground">
                  <Check className="w-3 h-3 text-hl-green shrink-0 mt-px" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Documents */}
          {req.documents.length > 0 && (
            <div>
              <p className="text-[10px] font-semibold text-muted uppercase tracking-wide mb-1.5">
                Documents
              </p>
              <ul className="space-y-1">
                {req.documents.map((d) => (
                  <li key={d} className="flex items-start gap-1.5 text-[11px] text-foreground">
                    <FileText className="w-3 h-3 text-sandbox-gold shrink-0 mt-px" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {req.documents.length === 0 && (
            <p className="text-[11px] text-muted italic">No document upload required at this tier.</p>
          )}

          {/* Upgrade path */}
          {(tier === 'TIER_1' || tier === 'TIER_2') && (
            <div className="pt-1.5 border-t border-border space-y-1">
              <p className="text-[10px] text-muted uppercase tracking-wide font-semibold">Upgrade path</p>
              {tier === 'TIER_1' && (
                <>
                  <p className="text-[11px] text-sandbox-gold">
                    Tier 2 (up to ${KYC_LIMITS.TIER_2.usd.toLocaleString()}): + Gov. ID + Selfie
                  </p>
                  <p className="text-[11px] text-sandbox-gold/70">
                    Tier 3 (up to ${KYC_LIMITS.TIER_3.usd.toLocaleString()}): + Proof of address
                  </p>
                </>
              )}
              {tier === 'TIER_2' && (
                <p className="text-[11px] text-sandbox-gold">
                  Tier 3 (up to ${KYC_LIMITS.TIER_3.usd.toLocaleString()}): + Proof of address + EDD
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
