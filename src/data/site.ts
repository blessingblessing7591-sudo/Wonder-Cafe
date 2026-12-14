/**
 * Café details the owner can edit.
 * Leave phone, email, address, Instagram or Facebook as an empty string.
 * The site will show a placeholder instead of inventing a contact detail.
 * Opening hours below are the listed café hours — change them here if needed.
 */
export const cafe = {
  name: "Wonder Café",
  era: "Golden Era Café",
  collection: "Golden Era Collection",
  tagline: "Every Bite Tells a Story, Every Sip Creates a Memory.",
  owner: "Amalya Eunice",
  city: "Thoothukudi",
  state: "Tamil Nadu",
  country: "India",
  phone: "",
  email: "",
  address: "",
  instagram: "",
  facebook: "",
  /** Paste a Google Maps embed URL here when the exact pin is ready. */
  mapsEmbedUrl: "",
  hours: [
    { label: "Monday – Thursday", time: "8:00 AM – 10:00 PM" },
    { label: "Friday – Sunday", time: "8:00 AM – 11:00 PM" },
  ],
};

export function placeLine() {
  return `${cafe.city}, ${cafe.state}, ${cafe.country}`;
}

export function mapsQuery() {
  return cafe.address.trim() ? cafe.address.trim() : placeLine();
}

export function mapsSearchUrl() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery())}`;
}

export function displayContact(value: string, placeholder: string) {
  return value.trim() ? value.trim() : placeholder;
}
