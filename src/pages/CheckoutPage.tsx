import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/cart-context.ts";
import { formatPrice } from "../lib/format.ts";
import { createOrderId, saveOrder } from "../lib/orders.ts";
import { usePageTitle } from "../lib/usePageTitle.ts";
import type { CustomerDetails, OrderRecord } from "../types.ts";
import { SectionHeading } from "../components/SectionHeading.tsx";

const emptyCustomer: CustomerDetails = {
  name: "",
  mobile: "",
  email: "",
  fulfillment: "pickup",
  address: "",
  notes: "",
};

export function CheckoutPage() {
  usePageTitle("Checkout");
  const { items, total, clearCart } = useCart();
  const [customer, setCustomer] = useState<CustomerDetails>(emptyCustomer);
  const [error, setError] = useState("");
  const [order, setOrder] = useState<OrderRecord | null>(null);

  function update<K extends keyof CustomerDetails>(key: K, value: CustomerDetails[K]) {
    setCustomer((current) => ({ ...current, [key]: value }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (items.length === 0) {
      setError("Add something from the menu before checking out.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(customer.mobile.trim())) {
      setError("Enter a valid 10-digit Indian mobile number.");
      return;
    }
    if (customer.fulfillment === "delivery" && customer.address.trim().length < 8) {
      setError("Please enter a delivery address.");
      return;
    }

    const record: OrderRecord = {
      id: createOrderId(),
      createdAt: new Date().toISOString(),
      customer,
      items: items.map((line) => ({
        id: line.item.id,
        name: line.item.name,
        price: line.item.price,
        quantity: line.quantity,
        image: line.item.image,
      })),
      total,
    };
    saveOrder(record);
    clearCart();
    setOrder(record);
    setError("");
  }

  if (order) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 md:px-6">
        <div className="framed p-8 text-center">
          <p className="font-logo text-[0.7rem] tracking-[0.24em] text-gold uppercase">Demo confirmation</p>
          <h1 className="mt-3 font-display text-5xl text-brown">Order received</h1>
          <p className="mt-4 text-ink/80">
            Thank you, {order.customer.name}. This is a demonstration order for Wonder Café. No payment has been taken.
          </p>
          <p className="mt-4 font-logo tracking-[0.16em] text-burgundy">{order.id}</p>
          <ul className="mt-6 space-y-2 text-left text-sm">
            {order.items.map((line) => (
              <li key={line.id} className="flex justify-between gap-4 border-b border-gold/20 py-2">
                <span>
                  {line.name} × {line.quantity}
                </span>
                <span>{formatPrice(line.price * line.quantity)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex justify-between font-display text-2xl text-burgundy">
            <span>Total</span>
            <span>{formatPrice(order.total)}</span>
          </p>
          <p className="mt-4 text-sm text-ink/70">
            {order.customer.fulfillment === "delivery" ? "Delivery" : "Pickup"} · {order.customer.mobile}
          </p>
          <Link to="/menu" className="btn btn-burgundy mt-8">Return to the menu</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
      <SectionHeading
        eyebrow="Final sitting"
        title="Checkout"
        text="This is a demo checkout. Confirm your details and the café will show an order receipt on screen."
      />

      {items.length === 0 ? (
        <div className="framed mx-auto mt-10 max-w-xl p-10 text-center">
          <p className="font-display text-3xl">Your cart is empty.</p>
          <Link to="/menu" className="btn btn-burgundy mt-6">Browse the menu</Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <form className="framed grid gap-4 p-6" onSubmit={onSubmit}>
            <label>
              <span className="mb-2 block text-sm">Full name</span>
              <input className="field" value={customer.name} onChange={(event) => update("name", event.target.value)} required />
            </label>
            <label>
              <span className="mb-2 block text-sm">Mobile number</span>
              <input
                className="field"
                inputMode="numeric"
                value={customer.mobile}
                onChange={(event) => update("mobile", event.target.value)}
                required
              />
            </label>
            <label>
              <span className="mb-2 block text-sm">Email</span>
              <input
                className="field"
                type="email"
                value={customer.email}
                onChange={(event) => update("email", event.target.value)}
                required
              />
            </label>
            <fieldset>
              <legend className="mb-2 text-sm">Fulfilment</legend>
              <div className="flex flex-wrap gap-3">
                <label className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="fulfillment"
                    checked={customer.fulfillment === "pickup"}
                    onChange={() => update("fulfillment", "pickup")}
                  />
                  Pickup
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="fulfillment"
                    checked={customer.fulfillment === "delivery"}
                    onChange={() => update("fulfillment", "delivery")}
                  />
                  Delivery
                </label>
              </div>
            </fieldset>
            {customer.fulfillment === "delivery" ? (
              <label>
                <span className="mb-2 block text-sm">Delivery address</span>
                <textarea
                  className="field min-h-24"
                  value={customer.address}
                  onChange={(event) => update("address", event.target.value)}
                  required
                />
              </label>
            ) : null}
            <label>
              <span className="mb-2 block text-sm">Notes</span>
              <textarea
                className="field min-h-24"
                value={customer.notes}
                onChange={(event) => update("notes", event.target.value)}
              />
            </label>
            {error ? <p className="text-sm text-burgundy">{error}</p> : null}
            <button type="submit" className="btn btn-burgundy">Place demo order</button>
          </form>
          <aside className="framed h-fit p-6">
            <h2 className="font-display text-3xl text-brown">Your order</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {items.map((line) => (
                <li key={line.id} className="flex justify-between gap-3">
                  <span>
                    {line.item.name} × {line.quantity}
                  </span>
                  <span>{formatPrice(line.item.price * line.quantity)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 flex justify-between font-display text-2xl text-burgundy">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}
