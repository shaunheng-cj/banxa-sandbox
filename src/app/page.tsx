import dynamic from 'next/dynamic';

const CheckoutForm = dynamic(
  () => import('@/components/checkout/CheckoutForm').then((m) => m.CheckoutForm),
  { ssr: false }
);

const OrderLifecycleStepper = dynamic(
  () => import('@/components/stepper/OrderLifecycleStepper').then((m) => m.OrderLifecycleStepper),
  { ssr: false }
);

export default function Home() {
  return (
    <div className="min-h-screen p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-xl font-bold text-foreground">Sandbox Dashboard</h1>
        <p className="text-sm text-muted mt-1">
          Simulate the full Banxa order lifecycle. Use the controls on the left to toggle KYC tiers, fees, and order outcomes.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">
        <CheckoutForm />
        <OrderLifecycleStepper />
      </div>
    </div>
  );
}
