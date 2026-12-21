"use client";

import { wedding } from "@/lib/config";
import { useLang } from "./LangProvider";

export default function Venue() {
  const { t } = useLang();
  const { venue } = wedding;

  return (
    <section className="section">
      <h2 className="section-title">{t.venueTitle}</h2>
      <p className="font-display text-3xl text-forest">{venue.name}</p>
      <p className="mt-1 text-ink/70">{venue.address}</p>

      <div className="mt-6 overflow-hidden rounded-2xl border border-rose/20 shadow-sm">
        <iframe
          title={venue.name}
          src={venue.embed}
          className="h-72 w-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <a
        href={venue.mapsLink}
        target="_blank"
        rel="noreferrer"
        className="btn-primary mt-6"
      >
        {t.getDirections}
      </a>
    </section>
  );
}
