import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import dynamic from 'next/dynamic';
import './globals.css';
import { TooltipProvider } from '@/components/ui/tooltip';

const PartnerNav = dynamic(
  () => import('@/components/partner-nav/PartnerNav').then((m) => m.PartnerNav),
  { ssr: false }
);

const SimulationControlPanel = dynamic(
  () => import('@/components/sidebar/SimulationControlPanel').then((m) => m.SimulationControlPanel),
  { ssr: false }
);

const WebhookPanel = dynamic(
  () => import('@/components/webhook-panel/WebhookPanel').then((m) => m.WebhookPanel),
  { ssr: false }
);

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'Banxa — Partner Sandbox',
  description: 'Simulation control dashboard for Banxa partner integration testing.',
  openGraph: {
    title: 'Banxa — Partner Sandbox',
    description: 'Simulation control dashboard for Banxa partner integration testing.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${inter.variable}`}>
      <body className="antialiased bg-background text-foreground">
        <TooltipProvider>
          <div className="flex min-h-screen">
            <PartnerNav />
            <main className="flex-1 min-w-0">{children}</main>
            <SimulationControlPanel />
          </div>
          <WebhookPanel />
        </TooltipProvider>
      </body>
    </html>
  );
}
