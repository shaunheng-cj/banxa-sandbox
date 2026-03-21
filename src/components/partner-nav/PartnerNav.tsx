'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Monitor,
  Palette,
  Webhook,
  Settings2,
  BarChart2,
  ShoppingBag,
} from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Dashboard', icon: LayoutDashboard, href: '/' },
  { label: 'Display', icon: Monitor, href: '/display' },
  { label: 'Style', icon: Palette, href: '/style' },
  { label: 'Webhooks', icon: Webhook, href: '/webhooks' },
  { label: 'Settings', icon: Settings2, href: '/settings' },
  { label: 'Analytics', icon: BarChart2, href: '/analytics' },
  { label: 'Orders', icon: ShoppingBag, href: '/orders' },
] as const;

export function PartnerNav() {
  const pathname = usePathname();

  return (
    <aside className="w-40 shrink-0 h-screen sticky top-0 flex flex-col bg-background border-r border-border">
      {/* Logo */}
      <div className="p-4 border-b border-border">
        <span className="text-lg font-bold tracking-tight text-foreground">
          BANXA<span className="text-hl-green">△</span>
        </span>
      </div>

      {/* Nav items */}
      <nav className="flex-1 p-3 space-y-0.5">
        {NAV_ITEMS.map(({ label, icon: Icon, href }) => {
          const isActive = href === '/' ? pathname === '/' : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors ${
                isActive
                  ? 'bg-surface text-foreground font-medium'
                  : 'text-muted hover:text-foreground hover:bg-surface/50'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Sandbox badge */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-sandbox-gold animate-pulse" />
          <span className="text-xs text-sandbox-gold font-medium">SANDBOX</span>
        </div>
      </div>
    </aside>
  );
}
