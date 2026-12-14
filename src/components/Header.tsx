import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useCart } from "../context/cart-context.ts";
import { Logo } from "./Logo.tsx";

const links = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/about", label: "About Us" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-gold/40 bg-brown/95 text-cream backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <Link to="/" onClick={() => setOpen(false)} aria-label="Wonder Café home">
          <Logo compact light />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `font-logo text-[0.68rem] tracking-[0.18em] uppercase transition ${
                  isActive ? "text-gold" : "text-cream/85 hover:text-gold"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/cart"
            className="relative inline-flex h-11 w-11 items-center justify-center border border-gold/50 text-cream transition hover:bg-gold hover:text-brown"
            aria-label={`Cart, ${count} items`}
          >
            <ShoppingBag size={18} />
            {count > 0 ? (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-burgundy px-1 text-[0.65rem] text-cream">
                {count}
              </span>
            ) : null}
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center border border-gold/50 text-cream lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-gold/30 bg-brown px-4 py-5 lg:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `border border-gold/20 px-4 py-3 font-logo text-[0.72rem] tracking-[0.18em] uppercase ${
                    isActive ? "bg-gold text-brown" : "text-cream"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <NavLink
              to="/cart"
              onClick={() => setOpen(false)}
              className="border border-gold/20 px-4 py-3 font-logo text-[0.72rem] tracking-[0.18em] text-cream uppercase"
            >
              Cart
            </NavLink>
            <NavLink
              to="/checkout"
              onClick={() => setOpen(false)}
              className="btn btn-gold mt-1"
            >
              Checkout
            </NavLink>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
