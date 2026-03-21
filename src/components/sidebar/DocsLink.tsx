'use client';

import { ExternalLink } from 'lucide-react';

interface DocsLinkProps {
  href: string;
  label?: string;
}

export function DocsLink({ href, label = 'Docs' }: DocsLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 text-[11px] text-muted hover:text-hl-green transition-colors"
    >
      {label}
      <ExternalLink className="w-2.5 h-2.5" />
    </a>
  );
}
