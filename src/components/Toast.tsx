import { useCart } from "../context/cart-context.ts";

export function Toast() {
  const { toast } = useCart();
  if (!toast) return null;

  return (
    <div className="pointer-events-none fixed bottom-5 left-1/2 z-50 -translate-x-1/2 animate-[fadeUp_0.35s_ease]">
      <p className="border border-gold bg-brown px-5 py-3 font-logo text-[0.68rem] tracking-[0.16em] text-cream uppercase shadow-lg">
        {toast}
      </p>
    </div>
  );
}
