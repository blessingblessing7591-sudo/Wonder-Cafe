import { useMemo, useState } from "react";
import { galleryImages } from "../data/gallery.ts";
import { usePageTitle } from "../lib/usePageTitle.ts";
import { Photo } from "../components/Photo.tsx";
import { SectionHeading } from "../components/SectionHeading.tsx";

const filters = ["All", "Interior", "Pastries", "Coffee", "Plates", "Drinks"] as const;

export function GalleryPage() {
  usePageTitle("Gallery");
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [active, setActive] = useState<string | null>(null);

  const images = useMemo(
    () => (filter === "All" ? galleryImages : galleryImages.filter((image) => image.category === filter)),
    [filter],
  );

  const current = galleryImages.find((image) => image.id === active);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
      <SectionHeading
        eyebrow="The Golden Era Collection"
        title="Gallery"
        text="Wooden rooms, warm lamps, pastry counters and plates from around the world."
      />
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            className={`btn ${filter === item ? "btn-burgundy" : "btn-ink"}`}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image) => (
          <button
            key={image.id}
            type="button"
            className="group overflow-hidden framed text-left"
            onClick={() => setActive(image.id)}
          >
            <Photo src={image.src} alt={image.alt} className="h-64 w-full object-cover transition duration-500 group-hover:scale-105" />
            <span className="block px-4 py-3 text-sm text-ink/75">{image.alt}</span>
          </button>
        ))}
      </div>

      {current ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-brown/85 p-4"
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
        >
          <div className="max-w-4xl" onClick={(event) => event.stopPropagation()}>
            <Photo src={current.src} alt={current.alt} className="max-h-[80vh] w-full object-contain" />
            <p className="mt-3 text-center text-cream">{current.alt}</p>
            <button type="button" className="btn btn-gold mx-auto mt-4 flex" onClick={() => setActive(null)}>
              Close
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
