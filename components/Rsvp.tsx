"use client";

import { useState } from "react";
import { wedding } from "@/lib/config";
import { useLang } from "./LangProvider";

type Status = "idle" | "sending" | "done" | "error";

export default function Rsvp({ guest }: { guest: string }) {
  const { t } = useLang();
  const [name, setName] = useState(guest);
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState(1);
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, attending, guests, note, invitedAs: guest }),
      });
      const json = await res.json();
      setStatus(json.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  };

  const waText = encodeURIComponent(
    `${attending === "yes" ? t.whatsappPrefillYes : t.whatsappPrefillNo}${name ? ` - ${name}` : ""}`
  );
  const waLink = `https://wa.me/${wedding.whatsapp}?text=${waText}`;

  return (
    <section className="section">
      <h2 className="section-title">{t.rsvpTitle}</h2>
      <p className="mb-8 text-ink/70">{t.rsvpSub}</p>

      {status === "done" ? (
        <div className="card mx-auto max-w-md font-display text-2xl text-forest">
          {attending === "yes" ? t.thanksYes : t.thanksNo}
        </div>
      ) : (
        <form onSubmit={submit} className="card mx-auto max-w-md space-y-5 text-left">
          <label className="block">
            <span className="mb-1 block text-sm text-ink/70">{t.name}</span>
            <input
              required
              maxLength={80}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-rose/30 bg-white px-4 py-2.5 outline-none focus:border-forest"
            />
          </label>

          <fieldset>
            <legend className="mb-2 text-sm text-ink/70">{t.attending}</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {(["yes", "no"] as const).map((value) => (
                <label
                  key={value}
                  className={`cursor-pointer rounded-lg border px-4 py-2.5 text-center text-sm transition ${
                    attending === value
                      ? "border-forest bg-forest text-cream"
                      : "border-rose/30 bg-white"
                  }`}
                >
                  <input
                    type="radio"
                    name="attending"
                    value={value}
                    checked={attending === value}
                    onChange={() => setAttending(value)}
                    className="sr-only"
                  />
                  {value === "yes" ? t.yes : t.no}
                </label>
              ))}
            </div>
          </fieldset>

          {attending === "yes" && (
            <label className="block">
              <span className="mb-1 block text-sm text-ink/70">{t.guestsCount}</span>
              <select
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full rounded-lg border border-rose/30 bg-white px-4 py-2.5 outline-none focus:border-forest"
              >
                {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </label>
          )}

          <label className="block">
            <span className="mb-1 block text-sm text-ink/70">{t.note}</span>
            <textarea
              rows={3}
              maxLength={500}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full rounded-lg border border-rose/30 bg-white px-4 py-2.5 outline-none focus:border-forest"
            />
          </label>

          {status === "error" && (
            <p className="rounded-lg bg-rose/10 px-4 py-3 text-sm text-rose">
              {t.rsvpError}
            </p>
          )}

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="submit"
              disabled={status === "sending"}
              className="btn-primary flex-1 disabled:opacity-60"
            >
              {status === "sending" ? t.sending : t.send}
            </button>
            <a href={waLink} target="_blank" rel="noreferrer" className="btn-outline flex-1">
              {t.replyWhatsapp}
            </a>
          </div>
        </form>
      )}
    </section>
  );
}
