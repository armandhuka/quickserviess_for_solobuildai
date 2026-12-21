import { Suspense } from "react";
import { OrderBuilder } from "@/components/OrderBuilder";

export default function OrderPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 text-center font-mono text-sm text-dark-on-surface-muted">
          Loading services…
        </div>
      }
    >
      <OrderBuilder />
    </Suspense>
  );
}
