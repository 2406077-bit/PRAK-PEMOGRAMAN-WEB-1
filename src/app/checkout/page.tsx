import { requireUser } from "@/lib/auth";
import { CheckoutForm } from "@/components/cart/CheckoutForm";

export default async function CheckoutPage() {
  const user = await requireUser();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="mb-8 text-3xl font-bold text-slate-900">Checkout</h1>
      <CheckoutForm userName={user.name} />
    </div>
  );
}
