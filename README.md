# Wedding Invitation: Dinushi & Tharindu

Next.js 14 + Tailwind CSS. English by default, Sinhala with one tap (or `?lang=si`).

## Features
- Cover screen ("Open Invitation") that starts the background music
- Personalised guest names from the URL: `/Mr.%20Tharindu`, `/Mr-Tharindu`, `/Mrs_Silva`
- Live countdown, order of the day, Add to calendar (Google + .ics)
- Venue map (Google Maps embed) and directions link
- RSVP form saved to Google Sheets, with a WhatsApp reply fallback
- Share via WhatsApp / copy link
- Mobile-first, fonts for English and Sinhala

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000  and  http://localhost:3000/Mr-Tharindu
```

## Customise
- Names, date, venue, phone, music path: `lib/config.ts`
- All English / Sinhala wording: `lib/i18n.ts`
- Colours: the five values under `colors` in `tailwind.config.ts`
- Music: put your song at `public/music/wedding.mp3`

## RSVP to Google Sheets
1. Create a Google Sheet. Open **Extensions > Apps Script**.
2. Paste the contents of `apps-script/Code.gs` and save.
3. **Deploy > New deployment > Web app**. Execute as: *Me*. Who has access: *Anyone*. Copy the web app URL.
4. Set it as `APPS_SCRIPT_URL` in `.env.local` (and in Vercel, below).

Without `APPS_SCRIPT_URL`, the form shows an error and guests can use the WhatsApp button instead.

## Deploy to Vercel
1. Push this folder to GitHub, then import it in Vercel.
2. Add environment variables: `NEXT_PUBLIC_SITE_URL` (your Vercel URL) and `APPS_SCRIPT_URL`.
3. Send each guest their own link, e.g. `https://your-site.vercel.app/Mr-Tharindu`.

## To confirm before sending
- Sinhala spellings of the names (දිනූෂි, තරිඳු) and the Sinhala wording in `lib/i18n.ts`
- The calendar end time (set to 1.00 pm in `lib/config.ts`)
