import { Link } from "react-router-dom";
import { Trash2 } from "lucide-react";
import { useCart } from "../context/cart-context.ts";
import { formatPrice } from "../lib/format.ts";
import { usePageTitle } from "../lib/usePageTitle.ts";
import { Photo } from "../components/Photo.tsx";
import { QuantityControl } from "../components/QuantityControl.tsx";
import { SectionHeading } from "../components/SectionHeading.tsx";

export function CartPage() {
  usePageTitle("Cart");
  const { items, total, setQuantity, removeItem, clearCart } = useCart();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
      <SectionHeading eyebrow="Your table" title="Shopping Cart" text="Adjust quantities and the total updates at once." />

      {items.length === 0 ? (
        <div className="framed mx-auto mt-10 max-w-xl p-10 text-center">
          <p className="font-display text-3xl text-brown">Your cart is empty.</p>
          <Link to="/menu" className="btn btn-burgundy mt-6">Browse the menu</Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
          <div className="space-y-4">
            {items.map((line) => (
              <article key={line.id} className="framed flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                <Photo src={line.item.image} alt={line.item.name} className="h-28 w-full object-cover sm:w-32" />
                <div className="flex-1">
                  <Link to={`/menu/${line.item.id}`} className="font-display text-2xl text-brown hover:text-burgundy">
                    {line.item.name}
                  </Link>
                  <p className="text-sm text-ink/70">{line.item.country}</p>
                  <p className="mt-1 text-burgundy">{formatPrice(line.item.price)}</p>
                </div>
                <QuantityControl value={line.quantity} onChange={(value) => setQuantity(line.id, value)} min={0} />
                <p className="font-display text-xl text-brown">{formatPrice(line.item.price * line.quantity)}</p>
                <button
                  type="button"
                  className="inline-flex h-10 w-10 items-center justify-center border border-burgundy/40 text-burgundy"
                  onClick={() => removeItem(line.id)}
                  aria-label={`Remove ${line.item.name}`}
                >
                  <Trash2 size={16} />
                </button>
              </article>
            ))}
            <button type="button" className="btn btn-ink" onClick={clearCart}>Clear cart</button>
          </div>
          <aside className="framed h-fit p-6">
            <h2 className="font-display text-3xl text-brown">Order summary</h2>
            <p className="mt-4 flex justify-between text-sm">
              <span>Items</span>
              <span>{items.reduce((sum, line) => sum + line.quantity, 0)}</span>
            </p>
            <p className="mt-3 flex justify-between font-display text-2xl text-burgundy">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </p>
            <Link to="/checkout" className="btn btn-burgundy mt-6 w-full">Proceed to checkout</Link>
            <Link to="/menu" className="btn btn-ink mt-3 w-full">Continue browsing</Link>
          </aside>
        </div>
      )}
    </div>
  );
}
