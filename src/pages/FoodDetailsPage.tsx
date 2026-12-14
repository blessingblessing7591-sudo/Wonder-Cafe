import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { getMenuItem, menuItems } from "../data/menu.ts";
import { formatPrice } from "../lib/format.ts";
import { usePageTitle } from "../lib/usePageTitle.ts";
import { useCart } from "../context/cart-context.ts";
import { DietBadge } from "../components/DietBadge.tsx";
import { MenuCard } from "../components/MenuCard.tsx";
import { Photo } from "../components/Photo.tsx";
import { QuantityControl } from "../components/QuantityControl.tsx";

export function FoodDetailsPage() {
  const { id = "" } = useParams();
  const item = getMenuItem(id);
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  usePageTitle(item?.name ?? "Food Details");

  if (!item) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-5xl text-brown">This plate is not on the menu</h1>
        <Link to="/menu" className="btn btn-burgundy mt-8">Return to the menu</Link>
      </div>
    );
  }

  const related = menuItems
    .filter((entry) => entry.id !== item.id && (entry.category === item.category || entry.country === item.country))
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <Link to="/menu" className="inline-flex items-center gap-2 font-logo text-[0.68rem] tracking-[0.16em] text-burgundy uppercase">
        <ArrowLeft size={16} /> Back to menu
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div className="framed overflow-hidden">
          <Photo src={item.image} alt={item.name} className="h-[420px] w-full object-cover lg:h-[560px]" />
        </div>
        <div>
          <p className="font-logo text-[0.68rem] tracking-[0.2em] text-gold uppercase">
            {item.country} · {item.category}
          </p>
          <h1 className="mt-3 font-display text-5xl text-brown">{item.name}</h1>
          <p className="mt-4 font-display text-3xl text-burgundy">{formatPrice(item.price)}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <DietBadge diet={item.diet} />
            {item.bestSeller ? <span className="border border-gold px-2 py-1 text-xs uppercase tracking-widest">Best seller</span> : null}
            {item.chefSpecial ? <span className="border border-gold px-2 py-1 text-xs uppercase tracking-widest">Chef special</span> : null}
          </div>
          <p className="mt-6 text-base leading-8 text-ink/80">{item.description}</p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <h2 className="font-logo text-[0.68rem] tracking-[0.18em] uppercase">Ingredients</h2>
              <ul className="mt-3 space-y-1 text-sm text-ink/80">
                {item.ingredients.map((ingredient) => (
                  <li key={ingredient}>· {ingredient}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-logo text-[0.68rem] tracking-[0.18em] uppercase">Allergens</h2>
              <p className="mt-3 text-sm leading-6 text-ink/80">
                {item.allergens.length > 0 ? item.allergens.join(", ") : "No common allergens listed."}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <QuantityControl value={quantity} onChange={setQuantity} />
            <button type="button" className="btn btn-burgundy" onClick={() => addItem(item.id, quantity)}>
              <ShoppingBag size={16} />
              Add to Cart
            </button>
            <Link to="/cart" className="btn btn-ink">View cart</Link>
          </div>
        </div>
      </div>

      {related.length > 0 ? (
        <section className="mt-16">
          <h2 className="font-display text-4xl text-brown">You may also like</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {related.map((entry) => (
              <MenuCard key={entry.id} item={entry} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
