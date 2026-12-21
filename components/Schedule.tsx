"use client";

import { wedding } from "@/lib/config";
import { useLang } from "./LangProvider";

// Calendar timestamps must be UTC: 20270122T033000Z
const toCal = (iso: string) =>
  new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

export default function Schedule() {
  const { t } = useLang();

  const title = `Wedding of ${wedding.couple.bride.en} & ${wedding.couple.groom.en}`;
  const location = `${wedding.venue.name}, ${wedding.venue.address}`;
  const dates = `${toCal(wedding.start)}/${toCal(wedding.end)}`;

  const googleUrl =
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    `&text=${encodeURIComponent(title)}` +
    `&dates=${dates}` +
    `&location=${encodeURIComponent(location)}` +
    `&details=${encodeURIComponent("Poruwa ceremony at 9.30 am")}`;

  const downloadIcs = () => {
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Wedding Invitation//EN",
      "BEGIN:VEVENT",
      `UID:wedding-${toCal(wedding.start)}@invitation`,
      `DTSTAMP:${toCal(new Date().toISOString())}`,
      `DTSTART:${toCal(wedding.start)}`,
      `DTEND:${toCal(wedding.end)}`,
      `SUMMARY:${title}`,
      `LOCATION:${location.replace(/,/g, "\\,")}`,
      "DESCRIPTION:Poruwa ceremony at 9.30 am",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "wedding.ics";
    a.click();
    URL.revokeObjectURL(url);
  };

  const items = [
    { time: t.scheduleFrom, title: t.scheduleFromDesc, desc: "" },
    { time: t.poruwaTime, title: t.poruwaTitle, desc: t.poruwaDesc },
  ];

  return (
    <section className="section">
      <h2 className="section-title">{t.scheduleTitle}</h2>

      <div className="card mx-auto max-w-md space-y-6 text-left">
        {items.map((item) => (
          <div key={item.time} className="flex gap-4">
            <div className="w-28 shrink-0 font-display text-xl font-semibold text-rose">
              {item.time}
            </div>
            <div>
              <div className="font-medium text-forest">{item.title}</div>
              {item.desc && <div className="text-sm text-ink/70">{item.desc}</div>}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <p className="mb-3 text-sm uppercase tracking-widest text-ink/60">
          {t.addToCalendar}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href={googleUrl} target="_blank" rel="noreferrer" className="btn-outline">
            {t.googleCalendar}
          </a>
          <button type="button" onClick={downloadIcs} className="btn-outline">
            {t.downloadIcs}
          </button>
        </div>
      </div>
    </section>
  );
}
