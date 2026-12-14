import { Link } from "react-router-dom";
import { usePageTitle } from "../lib/usePageTitle.ts";

export function NotFoundPage() {
  usePageTitle("Page not found");

  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center">
      <p className="font-logo text-[0.7rem] tracking-[0.24em] text-gold uppercase">404</p>
      <h1 className="mt-3 font-display text-5xl text-brown">This room is closed</h1>
      <p className="mt-4 text-ink/75">The page you asked for is not on the Wonder Café map.</p>
      <Link to="/" className="btn btn-burgundy mt-8">Return home</Link>
    </div>
  );
}
