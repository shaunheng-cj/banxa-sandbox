import type { SandboxConfig, OrderStatus } from '@/types/sandbox';

const EMAIL_KEY = 'banxa-sandbox:user-email';

export function getStoredEmail(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(EMAIL_KEY);
}

export function storeEmail(email: string): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(EMAIL_KEY, email);
}

export function clearStoredEmail(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(EMAIL_KEY);
}

export function resolveKycStatus(config: SandboxConfig, userEmail: string | null): OrderStatus {
  if (config.forceOrderStatus === 'KYC_REQUIRED') return 'PENDING_KYC';
  // Known user + auto-approve → skip KYC entirely, jump to COMPLETED
  if (config.autoApproveKYC && userEmail && getStoredEmail() === userEmail) return 'COMPLETED';
  return 'CREATED';
}
