import { NextRequest, NextResponse } from "next/server";
import { grenzeAntwort, pruefeGrenze } from "@/lib/grenze";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * «Bericht anfordern» (Live-Analyse und Vergleich) läuft über unseren Server, damit die Bremse
 * pro IP greift (10 pro Stunde, 30 pro Tag). Die Daten gehen unverändert an denselben
 * Make.com-Webhook wie bisher – im Szenario ändert sich dadurch nichts.
 * Webhook: MAKE_WEBHOOK_URL (nur Server), ersatzweise NEXT_PUBLIC_MAKE_WEBHOOK_URL.
 */
const MAX_BYTES = 200_000;
const fehler = (text: string, status = 400) => NextResponse.json({ ok: false, error: text }, { status });

export async function POST(req: NextRequest) {
  if (Number(req.headers.get("content-length") ?? 0) > MAX_BYTES) return fehler("Anfrage zu groß.", 413);
  if (!(await pruefeGrenze(req, "bericht")).erlaubt) return grenzeAntwort();

  let roh: string;
  try {
    roh = await req.text();
  } catch {
    return fehler("Ungültige Anfrage.");
  }
  if (roh.length > MAX_BYTES) return fehler("Anfrage zu groß.", 413);
  let daten: { ereignis?: unknown; kontakt?: { email?: unknown }; einwilligung?: { erteilt?: unknown } };
  try {
    daten = JSON.parse(roh);
  } catch {
    return fehler("Ungültige Anfrage.");
  }
  const email = typeof daten?.kontakt?.email === "string" ? daten.kontakt.email : "";
  if (daten?.ereignis !== "bericht_angefordert" || !/\S+@\S+\.\S+/.test(email) || daten?.einwilligung?.erteilt !== true) {
    return fehler("Ungültige Anfrage.");
  }

  const webhookUrl = process.env.MAKE_WEBHOOK_URL || process.env.NEXT_PUBLIC_MAKE_WEBHOOK_URL;
  if (!webhookUrl) {
    // eslint-disable-next-line no-console
    console.warn("[online-Agency.ai] Bericht: kein Webhook gesetzt, Anfrage nicht weitergeleitet.");
    return NextResponse.json({ ok: true });
  }
  try {
    const res = await fetch(webhookUrl, { method: "POST", headers: { "Content-Type": "application/json" }, body: roh });
    return NextResponse.json({ ok: res.ok }, { status: res.ok ? 200 : 502 });
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error("[online-Agency.ai] Bericht Webhook-Fehler:", e);
    return fehler("Versand fehlgeschlagen.", 502);
  }
}
