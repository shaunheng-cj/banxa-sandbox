export type KycTier = 'TIER_1' | 'TIER_2' | 'TIER_3';
export type FeeStrategy = 'DEFAULT' | 'ZERO_FEES';
export type ForcedStatus = 'SUCCESS' | 'FAILED' | 'KYC_REQUIRED' | 'NONE';
export type PaymentMethod = 'CARD' | 'APPLE_PAY' | 'GOOGLE_PAY' | 'ACH';
export type OrderStatus =
  | 'IDLE'
  | 'CREATED'
  | 'PENDING_KYC'
  | 'KYC_REVIEW'
  | 'PAYMENT'
  | 'DELIVERY'
  | 'COMPLETED'
  | 'FAILED';

export const KYC_LIMITS: Record<KycTier, { label: string; usd: number }> = {
  TIER_1: { label: 'T1 — up to $500', usd: 500 },
  TIER_2: { label: 'T2 — up to $5,000', usd: 5_000 },
  TIER_3: { label: 'T3 — up to $50,000', usd: 50_000 },
};

export interface KycTierRequirement {
  fields: string[];
  documents: string[];
  docsUrl: string;
}

export const KYC_REQUIREMENTS: Record<KycTier, KycTierRequirement> = {
  TIER_1: {
    fields: ['Email address', 'Phone number', 'Full legal name', 'Date of birth'],
    documents: [],
    docsUrl: 'https://docs.banxa.com/docs/the-customer-journey',
  },
  TIER_2: {
    fields: ['All Tier 1 fields', 'Nationality', 'Residential address'],
    documents: ["Government-issued photo ID (Passport / Driver's License / National ID)", 'Selfie / liveness check'],
    docsUrl: 'https://docs.banxa.com/docs/kyc-token-sharing',
  },
  TIER_3: {
    fields: ['All Tier 2 fields', 'Source of funds declaration'],
    documents: ['Proof of address (utility bill or bank statement, ≤ 3 months old)', 'Enhanced due diligence review'],
    docsUrl: 'https://docs.banxa.com/docs/kyc-token-sharing',
  },
};

export interface SandboxConfig {
  kycTier: KycTier;
  feeStrategy: FeeStrategy;
  autoApproveKYC: boolean;
  forceOrderStatus: ForcedStatus;
  simulatedLatency: number;
  paymentMethod: PaymentMethod;
}

export interface LineItem {
  label: string;
  amount: number;
  isFee: boolean;
}

export interface Order {
  id: string;
  status: OrderStatus;
  crypto: string;
  fiatAmount: number;
  fiatCurrency: string;
  email: string;
  direction: 'BUY' | 'SELL';
  lineItems: LineItem[];
  createdAt: number;
}

export interface WebhookEvent {
  id: string;
  type: 'order.created' | 'order.completed' | 'kyc.approved' | 'order.failed' | 'order.advanced';
  payload: Record<string, unknown>;
  timestamp: number;
}
