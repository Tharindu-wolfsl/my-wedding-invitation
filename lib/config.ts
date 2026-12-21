// All wedding details live here. Edit this file to reuse the template.

export const wedding = {
  couple: {
    bride: {
      en: "Dinushi",
      si: "දිනූෂි", // confirm Sinhala spelling
    },
    groom: {
      en: "Tharindu",
      si: "තරිඳු", // confirm Sinhala spelling
    },
  },

  // Event times are Sri Lanka time (UTC+05:30)
  start: "2027-01-22T09:00:00+05:30", // countdown target & calendar start
  poruwa: "2027-01-22T09:30:00+05:30",
  end: "2027-01-22T15:00:00+05:30", // assumed end time for the calendar entry

  venue: {
    name: "The Pharo",
    address: "No. 137, Kandy - Colombo Rd, Nittambuwa",
    mapsLink:
      "https://www.google.com/maps/place/The+Pharo/@7.1471073,80.0972124,17z/data=!3m1!4b1!4m9!3m8!1s0x3ae2fdaf4429a071:0x8effc247173db692!5m2!4m1!1i2!8m2!3d7.1471073!4d80.0972124!16s%2Fg%2F11p4h72lgx",
    embed: "https://maps.google.com/maps?q=7.1471073,80.0972124&z=16&output=embed",
  },

  // International format, digits only (0766354069 -> 94766354069)
  whatsapp: "94766354069",
  whatsappDisplay: "076 635 4069",

  music: "/music/wedding.mp3",

  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

/** Turn a URL segment like "Mr.%20Tharindu" or "Mr-Tharindu" into a display name. */
export function parseGuestName(raw?: string): string {
  if (!raw) return "";
  let name = raw;
  try {
    name = decodeURIComponent(raw);
  } catch {
    // keep raw value
  }
  return name.replace(/[-_+]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 60);
}
