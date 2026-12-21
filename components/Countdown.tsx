"use client";

import { useEffect, useState } from "react";
import { wedding } from "@/lib/config";
import { useLang } from "./LangProvider";

function diff(target: number) {
  const ms = Math.max(target - Date.now(), 0);
  return {
    done: ms === 0,
    days: Math.floor(ms / 86_400_000),
    hours: Math.floor((ms / 3_600_000) % 24),
    minutes: Math.floor((ms / 60_000) % 60),
    seconds: Math.floor((ms / 1000) % 60),
  };
}

export default function Countdown() {
  const { t } = useLang();
  const target = new Date(wedding.start).getTime();
  // null on first render avoids a server/client hydration mismatch
  const [left, setLeft] = useState<ReturnType<typeof diff> | null>(null);

  useEffect(() => {
    setLeft(diff(target));
    const id = setInterval(() => setLeft(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const cells = left
    ? [
        [left.days, t.days],
        [left.hours, t.hours],
        [left.minutes, t.minutes],
        [left.seconds, t.seconds],
      ]
    : [];

  return (
    <section className="section">
      <h2 className="section-title">{t.countdownTitle}</h2>
      {left?.done ? (
        <p className="font-display text-2xl text-rose">{t.celebrating}</p>
      ) : (
        <div className="grid grid-cols-4 gap-3">
          {cells.map(([value, label]) => (
            <div key={String(label)} className="card px-2 py-5">
              <div className="font-display text-3xl font-semibold text-forest sm:text-5xl">
                {String(value).padStart(2, "0")}
              </div>
              <div className="mt-1 text-xs uppercase tracking-widest text-rose sm:text-sm">
                {label}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
