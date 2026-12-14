import { Link } from "react-router-dom";
import { ArrowRight, Coffee, Globe2, Sparkles } from "lucide-react";
import { cafe, placeLine } from "../data/site.ts";
import { scenes } from "../data/images.ts";
import { bestSellers, chefSpecials, featuredItems } from "../data/menu.ts";
import { reviews } from "../data/reviews.ts";
import { galleryImages } from "../data/gallery.ts";
import { usePageTitle } from "../lib/usePageTitle.ts";
import { MenuCard } from "../components/MenuCard.tsx";
import { Photo } from "../components/Photo.tsx";
import { SectionHeading } from "../components/SectionHeading.tsx";

const collections = [
  { title: "International Foods", text: "Pastries, cakes, café plates and breakfast from Europe, Asia and the Americas.", to: "/menu?group=food" },
  { title: "Worldwide Snacks", text: "Japanese, Korean, Mexican, Italian and street-stall bites from around the world.", to: "/menu?group=snack" },
  { title: "Drinks & Juices", text: "Coffee, fresh juices, milkshakes, mocktails and quiet cups of tea.", to: "/menu?group=drink" },
];

export function HomePage() {
  usePageTitle("Home");

  return (
    <div>
      <section className="relative min-h-[88vh] overflow-hidden">
        <Photo src={scenes.hero} alt="Wonder Café interior" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(53,37,29,0.55),rgba(53,37,29,0.82))]" />
        <div className="relative mx-auto flex min-h-[88vh] max-w-5xl flex-col items-center justify-center px-4 py-20 text-center text-cream">
          <p className="font-logo text-[0.72rem] tracking-[0.34em] text-gold-soft uppercase">The Golden Era Collection</p>
          <h1 className="mt-5 font-logo text-5xl tracking-[0.18em] md:text-7xl">WONDER CAFÉ</h1>
          <p className="mt-4 font-script text-4xl text-gold md:text-5xl">Discover the Taste of the World.</p>
          <p className="mt-6 max-w-2xl font-display text-2xl italic text-cream/90">“{cafe.tagline}”</p>
          <p className="mt-4 text-sm tracking-[0.16em] text-gold-soft uppercase">{placeLine()}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/menu" className="btn btn-gold">
              View the Menu
              <ArrowRight size={16} />
            </Link>
            <Link to="/about" className="btn btn-outline">
              Our Story
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 md:grid-cols-3 md:px-6">
        {[
          { icon: Coffee, title: "Vintage café craft", text: "Slow coffee, warm pastry and a room dressed in antique gold and wood." },
          { icon: Globe2, title: "A world on the table", text: "More than 130 foods, snacks and drinks from many countries, priced in rupees." },
          { icon: Sparkles, title: "Golden Era hospitality", text: "A Thoothukudi café where every visit is meant to feel unhurried and memorable." },
        ].map((item) => (
          <article key={item.title} className="framed p-7 text-center">
            <item.icon className="mx-auto text-burgundy" size={28} />
            <h2 className="mt-4 font-display text-3xl text-brown">{item.title}</h2>
            <p className="mt-3 text-sm leading-6 text-ink/75">{item.text}</p>
          </article>
        ))}
      </section>

      <section className="bg-brown px-4 py-16 text-cream md:px-6">
        <SectionHeading
          light
          eyebrow="The collection"
          title="Three rooms of flavour"
          text="Wander from laminated pastry to street snacks, then finish with coffee, juice or a mocktail."
        />
        <div className="mx-auto mt-10 grid max-w-7xl gap-6 md:grid-cols-3">
          {collections.map((item) => (
            <Link key={item.title} to={item.to} className="border border-gold/40 p-7 transition hover:bg-white/5">
              <h3 className="font-display text-3xl text-gold-soft">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-cream/75">{item.text}</p>
              <span className="mt-5 inline-flex items-center gap-2 font-logo text-[0.65rem] tracking-[0.18em] text-gold uppercase">
                Browse <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <SectionHeading eyebrow="From the kitchen" title="House favourites" text="A first look at the plates guests return for." />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {featuredItems.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/menu" className="btn btn-burgundy">See the full menu</Link>
        </div>
      </section>

      <section className="bg-[#efe2cc] px-4 py-16 md:px-6">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <Photo src={scenes.welcome} alt="Coffee and pastry at Wonder Café" className="h-[420px] w-full object-cover framed" />
          <div>
            <p className="font-logo text-[0.7rem] tracking-[0.28em] text-gold uppercase">Welcome</p>
            <h2 className="mt-3 font-display text-5xl text-brown">A café of stories and sips</h2>
            <p className="drop-cap mt-6 text-base leading-8 text-ink/80">
              Wonder Café is a Golden Era room in {placeLine()}, kept by {cafe.owner}. The menu travels: French tarts,
              Italian plates, Japanese snacks, Korean heat, Mexican colour, fresh juices and careful coffee. The setting
              is vintage European; the welcome is local.
            </p>
            <Link to="/about" className="btn btn-ink mt-6">Read our story</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <SectionHeading eyebrow="Chef’s table" title="Specials of the house" />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {chefSpecials.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section className="bg-burgundy px-4 py-16 md:px-6">
        <SectionHeading light eyebrow="Best sellers" title="Most requested plates" />
        <div className="mx-auto mt-10 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-3">
          {bestSellers.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <SectionHeading eyebrow="Guest book" title="What visitors remember" />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {reviews.map((review) => (
            <blockquote key={review.id} className="framed p-6">
              <p className="font-display text-2xl italic leading-8 text-brown">“{review.quote}”</p>
              <footer className="mt-5 text-sm text-ink/70">
                <strong className="text-burgundy">{review.name}</strong> · {review.place} · {review.rating}/5
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="px-4 pb-8 md:px-6">
        <SectionHeading eyebrow="The room" title="A glimpse of the café" />
        <div className="mx-auto mt-10 grid max-w-7xl grid-cols-2 gap-3 md:grid-cols-4">
          {galleryImages.slice(0, 8).map((image) => (
            <Photo key={image.id} src={image.src} alt={image.alt} className="h-40 w-full object-cover md:h-52" />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link to="/gallery" className="btn btn-ink">Open the gallery</Link>
        </div>
      </section>
    </div>
  );
}
