import { Link } from "react-router-dom";
import { cafe, displayContact, mapsSearchUrl, placeLine } from "../data/site.ts";
import { Logo } from "./Logo.tsx";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-gold/40 bg-brown text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-3 md:px-6">
        <div>
          <Logo light />
          <p className="mt-4 max-w-sm font-display text-xl italic text-gold-soft">“{cafe.tagline}”</p>
          <p className="mt-3 text-sm leading-6 text-cream/75">
            {cafe.collection}. {placeLine()}.
          </p>
        </div>
        <div>
          <h2 className="font-logo text-[0.7rem] tracking-[0.22em] text-gold uppercase">Visit</h2>
          <ul className="mt-4 space-y-2 text-sm text-cream/80">
            <li>Owner: {cafe.owner}</li>
            <li>{displayContact(cafe.address, "Street address to be announced")}</li>
            <li>{placeLine()}</li>
            <li>
              <a className="underline decoration-gold/60 underline-offset-4 hover:text-gold" href={mapsSearchUrl()} target="_blank" rel="noreferrer">
                Open map of {cafe.city}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="font-logo text-[0.7rem] tracking-[0.22em] text-gold uppercase">Explore</h2>
          <div className="mt-4 flex flex-col gap-2 text-sm">
            <Link className="hover:text-gold" to="/menu">Menu</Link>
            <Link className="hover:text-gold" to="/gallery">Gallery</Link>
            <Link className="hover:text-gold" to="/about">About Us</Link>
            <Link className="hover:text-gold" to="/contact">Contact</Link>
            <Link className="hover:text-gold" to="/cart">Cart</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-gold/20 px-4 py-4 text-center font-logo text-[0.62rem] tracking-[0.18em] text-gold-soft uppercase">
        Wonder Café · The Golden Era Collection · Discover the Taste of the World
      </div>
    </footer>
  );
}
