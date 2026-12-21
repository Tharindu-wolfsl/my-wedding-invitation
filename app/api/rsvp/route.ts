import { NextResponse } from "next/server";

// Forwards RSVP replies to a Google Apps Script web app that writes to Google Sheets.
export async function POST(req: Request) {
  const target = process.env.APPS_SCRIPT_URL;
  if (!target) {
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_json" }, { status: 400 });
  }

  const name = String(data.name ?? "").trim().slice(0, 80);
  const attending = data.attending === "yes" || data.attending === "no" ? data.attending : "";
  const guests = Math.min(Math.max(Number(data.guests) || 1, 1), 10);
  const note = String(data.note ?? "").trim().slice(0, 500);
  const invitedAs = String(data.invitedAs ?? "").trim().slice(0, 80);

  if (!name || !attending) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  try {
    const res = await fetch(target, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        name,
        attending,
        guests: attending === "yes" ? guests : 0,
        note,
        invitedAs,
      }),
      redirect: "follow",
    });
    if (!res.ok) throw new Error(`Apps Script responded ${res.status}`);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "upstream" }, { status: 502 });
  }
}
