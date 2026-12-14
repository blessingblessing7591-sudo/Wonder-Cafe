import { cafe, placeLine } from "../data/site.ts";
import { scenes } from "../data/images.ts";
import { usePageTitle } from "../lib/usePageTitle.ts";
import { Photo } from "../components/Photo.tsx";
import { SectionHeading } from "../components/SectionHeading.tsx";

export function AboutPage() {
  usePageTitle("About Us");

  return (
    <div>
      <section className="relative overflow-hidden">
        <Photo src={scenes.interior} alt="Wonder Café interior" className="h-[42vh] w-full object-cover" />
        <div className="absolute inset-0 bg-brown/55" />
        <div className="absolute inset-0 flex items-center justify-center px-4 text-center text-cream">
          <div>
            <p className="font-logo text-[0.7rem] tracking-[0.28em] text-gold-soft uppercase">About Wonder Café</p>
            <h1 className="mt-3 font-display text-5xl md:text-6xl">The Golden Era Collection</h1>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:px-6 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Our house"
            title="A vintage café in Thoothukudi"
            text="Wonder Café is kept by Amalya Eunice. The room is dressed for the 1920s to 1950s: antique gold, cream walls, dark wood and burgundy cloth."
          />
          <p className="drop-cap mt-8 text-base leading-8 text-ink/80">
            The kitchen looks outward. Guests can order a French lemon tart, a Japanese snack, a Korean plate, an Italian
            pizza, a Mexican bite, a fresh juice or a quiet espresso. The promise is simple: every bite tells a story,
            every sip creates a memory.
          </p>
          <p className="mt-4 text-base leading-8 text-ink/80">
            {cafe.name} sits in {placeLine()}. The menu is priced in Indian rupees, and the welcome is meant to feel
            unhurried, like a long afternoon in an old European café.
          </p>
        </div>
        <Photo src={scenes.table} alt="Café table with warm lighting" className="h-[420px] w-full object-cover framed" />
      </section>

      <section className="bg-brown px-4 py-16 text-cream md:px-6">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
          {[
            { title: "The room", text: "Wooden tables, warm lamps and vintage borders. A place to linger over coffee rather than rush a meal." },
            { title: "The kitchen", text: "International pastries, worldwide snacks and a drinks list of coffee, juice, milkshake and mocktail." },
            { title: "The host", text: `${cafe.owner} keeps Wonder Café as a Golden Era collection: elegant, generous and open to the world.` },
          ].map((item) => (
            <article key={item.title} className="border border-gold/30 p-7">
              <h2 className="font-display text-3xl text-gold-soft">{item.title}</h2>
              <p className="mt-3 text-sm leading-7 text-cream/80">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <SectionHeading eyebrow="Hours" title="When the lamps are lit" />
        <div className="mx-auto mt-8 max-w-xl framed p-8 text-center">
          {cafe.hours.map((row) => (
            <p key={row.label} className="flex justify-between gap-4 border-b border-gold/20 py-3 text-sm last:border-0">
              <span>{row.label}</span>
              <span className="text-burgundy">{row.time}</span>
            </p>
          ))}
        </div>
      </section>
    </div>
  );
}
