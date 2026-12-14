import { useState, type FormEvent } from "react";
import { cafe, displayContact, mapsSearchUrl, placeLine } from "../data/site.ts";
import { usePageTitle } from "../lib/usePageTitle.ts";
import { SectionHeading } from "../components/SectionHeading.tsx";

export function ContactPage() {
  usePageTitle("Contact");
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
      <SectionHeading
        eyebrow="Visit Wonder Café"
        title="Contact"
        text="Write to the café, find Thoothukudi on the map, and see the listed hours. Street address, phone and email will appear here once the owner publishes them."
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <div className="framed p-7">
          <h2 className="font-display text-3xl text-brown">Café details</h2>
          <dl className="mt-6 space-y-4 text-sm leading-6">
            <div>
              <dt className="font-logo text-[0.62rem] tracking-[0.16em] uppercase">Owner</dt>
              <dd>{cafe.owner}</dd>
            </div>
            <div>
              <dt className="font-logo text-[0.62rem] tracking-[0.16em] uppercase">Location</dt>
              <dd>{placeLine()}</dd>
            </div>
            <div>
              <dt className="font-logo text-[0.62rem] tracking-[0.16em] uppercase">Address</dt>
              <dd>{displayContact(cafe.address, "Street address to be announced")}</dd>
            </div>
            <div>
              <dt className="font-logo text-[0.62rem] tracking-[0.16em] uppercase">Phone</dt>
              <dd>{displayContact(cafe.phone, "Phone number to be announced")}</dd>
            </div>
            <div>
              <dt className="font-logo text-[0.62rem] tracking-[0.16em] uppercase">Email</dt>
              <dd>{displayContact(cafe.email, "Email address to be announced")}</dd>
            </div>
            <div>
              <dt className="font-logo text-[0.62rem] tracking-[0.16em] uppercase">Hours</dt>
              <dd>
                {cafe.hours.map((row) => (
                  <p key={row.label}>
                    {row.label}: {row.time}
                  </p>
                ))}
              </dd>
            </div>
          </dl>
          <a className="btn btn-ink mt-6" href={mapsSearchUrl()} target="_blank" rel="noreferrer">
            Open map of {cafe.city}
          </a>
          <div className="mt-6 overflow-hidden border border-gold/40">
            {cafe.mapsEmbedUrl ? (
              <iframe title="Wonder Café map" src={cafe.mapsEmbedUrl} className="h-64 w-full" loading="lazy" />
            ) : (
              <iframe
                title="Map of Thoothukudi"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(placeLine())}&output=embed`}
                className="h-64 w-full"
                loading="lazy"
              />
            )}
          </div>
        </div>

        <form className="framed p-7" onSubmit={onSubmit}>
          <h2 className="font-display text-3xl text-brown">Send a note</h2>
          <p className="mt-2 text-sm text-ink/70">This demo form confirms your message on the page. It does not send email.</p>
          {sent ? (
            <p className="mt-8 border border-gold bg-[#f8f1e3] p-5 font-display text-2xl text-brown">
              Thank you. Your note has been received for this demo.
            </p>
          ) : (
            <div className="mt-6 grid gap-4">
              <label>
                <span className="mb-2 block text-sm">Name</span>
                <input className="field" name="name" required />
              </label>
              <label>
                <span className="mb-2 block text-sm">Email</span>
                <input className="field" type="email" name="email" required />
              </label>
              <label>
                <span className="mb-2 block text-sm">Message</span>
                <textarea className="field min-h-36" name="message" required />
              </label>
              <button type="submit" className="btn btn-burgundy">Send message</button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
