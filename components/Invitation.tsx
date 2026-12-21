"use client";

import { useEffect, useRef, useState } from "react";
import { wedding } from "@/lib/config";
import LangProvider, { useLang } from "./LangProvider";
import Countdown from "./Countdown";
import Schedule from "./Schedule";
import Venue from "./Venue";
import Rsvp from "./Rsvp";
import Share from "./Share";

function Divider() {
  return (
    <div className="mx-auto my-6 flex w-40 items-center gap-3 text-rose" aria-hidden>
      <span className="h-px flex-1 bg-rose/40" />
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21.1 8.4 19.6 11.8 19.5 16.4 12 21 12 21z" />
      </svg>
      <span className="h-px flex-1 bg-rose/40" />
    </div>
  );
}

function LangToggle() {
  const { t, toggle } = useLang();
  return (
    <button
      type="button"
      onClick={toggle}
      className="fixed right-4 top-4 z-40 rounded-full border border-forest/30 bg-cream/90 px-4 py-1.5 text-sm font-medium text-forest shadow-sm backdrop-blur transition hover:bg-forest hover:text-cream"
    >
      {t.switchTo}
    </button>
  );
}

function Content({ guest }: { guest: string }) {
  const { lang, t } = useLang();
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const { bride, groom } = wedding.couple;

  // Stop scrolling behind the cover screen
  useEffect(() => {
    document.body.style.overflow = opened ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [opened]);

  const open = () => {
    setOpened(true);
    // Opening is a user gesture, so browsers allow audio to start here.
    audioRef.current
      ?.play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false)); // music file missing or blocked
  };

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().then(() => setPlaying(true)).catch(() => { });
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  return (
    <main>
      <audio ref={audioRef} src={wedding.music} loop preload="none" />
      <LangToggle />
 <video
          src="/backgrounds/hero.mp4"
          autoPlay loop muted playsInline
          className="absolute inset-0 h-full w-full object-cover"
        />
<div className="fixed inset-0 -z-10 bg-cream/80" />
      {/* Cover */}
      {!opened && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-forest px-6 text-center text-cream">
          <p className="mb-6 text-xs uppercase tracking-[0.4em] text-blush/80">
            {t.tapToOpen}
          </p>
          <h1 className="font-display text-5xl italic sm:text-7xl">
            {bride[lang]}
            <span className="mx-3 text-blush">&amp;</span>
            {groom[lang]}
          </h1>
          <Divider />
          <button
            type="button"
            onClick={open}
            className="btn mt-4 border border-blush/60 text-blush hover:bg-blush hover:text-forest"
          >
            {t.openInvitation}
          </button>
        </div>
      )}

      {/* Hero */}
      <header className="relative overflow-hidden bg-gradient-to-b from-blush/70 via-cream to-cream">
        {/* Looping GIF background */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {/* <video
          src="/backgrounds/hero.mp4"
          autoPlay loop muted playsInline
          className="absolute inset-0 h-full w-full object-cover"
        /> */}
        {/* Soft overlay so the names stay readable; lower /60 for a clearer GIF */}
        {/* <div className="absolute inset-0 bg-cream/60" /> */}
        <div className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-6 py-24 text-center">
          <div className="animate-fadeUp">
            <p className="text-xs uppercase tracking-[0.35em] text-rose">
              {t.togetherWith}
            </p>

            <div className="mt-10">
              <h1 className="font-display text-6xl italic text-forest sm:text-8xl">
                {bride[lang]}
              </h1>
              <p className="my-2 font-display text-3xl text-rose">&amp;</p>
              <h1 className="font-display text-6xl italic text-forest sm:text-8xl">
                {groom[lang]}
              </h1>
            </div>

            <Divider />

            <p className="font-display text-2xl text-forest sm:text-3xl">{t.dateLong}</p>
            <p className="mt-1 text-sm tracking-widest text-ink/60">
              {wedding.venue.name} · Nittambuwa
            </p>
          </div>
        </div>
      </header>

      {/* Personal message */}
      <section className="section">
        <p className="font-display text-2xl text-rose">
          {guest ? `${t.dear} ${guest},` : t.dearAll}
        </p>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-ink/80">
          {t.message}
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="card">
            <p className="font-display text-3xl text-forest">{bride[lang]}</p>
            <p className="mt-2 text-sm text-ink/70">{t.daughterOf}</p>
          </div>
          <div className="card">
            <p className="font-display text-3xl text-forest">{groom[lang]}</p>
            <p className="mt-2 text-sm text-ink/70">{t.sonOf}</p>
          </div>
        </div>
      </section>

      <Countdown />
      <Schedule />
      <Venue />
      <Rsvp guest={guest} />
      <Share />

      <footer className="px-6 pb-24 pt-8 text-center">
        <Divider />
        <p className="font-display text-2xl italic text-forest">{t.footer}</p>
      </footer>

      {/* Music toggle */}
      {opened && (
        <button
          type="button"
          onClick={toggleMusic}
          aria-label={playing ? t.musicOff : t.musicOn}
          title={playing ? t.musicOff : t.musicOn}
          className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-forest text-cream shadow-lg transition hover:bg-forest/90 active:scale-95"
        >
          {playing ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z" />
              <path d="M3 3l18 18" />
            </svg>
          )}
        </button>
      )}
    </main>
  );
}

export default function Invitation({ guest }: { guest: string }) {
  return (
    <LangProvider>
      <Content guest={guest} />
    </LangProvider>
  );
}
