import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import type { MenuItem } from "../types.ts";
import { formatPrice } from "../lib/format.ts";
import { useCart } from "../context/cart-context.ts";
import { DietBadge } from "./DietBadge.tsx";
import { Photo } from "./Photo.tsx";

export function MenuCard({ item }: { item: MenuItem }) {
  const { addItem } = useCart();

  return (
    <article className="framed group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_44px_rgba(53,37,29,0.14)]">
      <Link to={`/menu/${item.id}`} className="relative block overflow-hidden">
        <Photo
          src={item.image}
          alt={item.name}
          className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          {item.bestSeller ? (
            <span className="bg-burgundy px-2 py-1 font-logo text-[0.6rem] tracking-[0.16em] text-cream uppercase">
              Best seller
            </span>
          ) : null}
          {item.chefSpecial ? (
            <span className="bg-brown px-2 py-1 font-logo text-[0.6rem] tracking-[0.16em] text-gold-soft uppercase">
              Chef special
            </span>
          ) : null}
          {item.newArrival ? (
            <span className="bg-gold px-2 py-1 font-logo text-[0.6rem] tracking-[0.16em] text-brown uppercase">
              New
            </span>
          ) : null}
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-logo text-[0.62rem] tracking-[0.18em] text-gold uppercase">{item.country}</p>
            <h3 className="mt-1 font-display text-2xl text-brown">
              <Link to={`/menu/${item.id}`} className="hover:text-burgundy">
                {item.name}
              </Link>
            </h3>
          </div>
          <p className="font-display text-xl text-burgundy">{formatPrice(item.price)}</p>
        </div>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-ink/75">{item.description}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <DietBadge diet={item.diet} />
          <span className="text-xs tracking-wide text-ink/60">{item.category}</span>
        </div>
        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          <Link to={`/menu/${item.id}`} className="btn btn-ink flex-1">
            Details
          </Link>
          <button type="button" className="btn btn-burgundy flex-1" onClick={() => addItem(item.id)}>
            <ShoppingBag size={15} />
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}
