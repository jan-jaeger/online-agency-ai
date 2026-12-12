import { NextRequest, NextResponse } from "next/server";
import { grenzeAntwort, pruefeGrenze } from "@/lib/grenze";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Anfrage aus dem 4-Schritte-Funnel («anfrage_gesendet»). Läuft über unseren Server, damit die
 * Webhook-Adresse nie im Browser-Code steht und die Bremse pro IP greift (10 pro Stunde,
 * 30 pro Tag). Die Daten gehen unverändert an denselben Make.com-Webhook wie bisher – im
 * Szenario ändert sich dadurch nichts.
 * Webhook: MAKE_WEBHOOK_URL (nur Server), ersatzweise NEXT_PUBLIC_MAKE_WEBHOOK_URL (wird hier nur
 * auf dem Server gelesen, kein Browser-Code verwendet sie mehr).
 * Ohne Webhook-Adresse: kein Versand (nur für lokale Tests), keine Formulardaten im Protokoll.
 */
const MAX_BYTES = 100_000;
const fehler = (text: string, status = 400) => NextResponse.json({ ok: false, error: text }, { status });

export async function POST(req: NextRequest) {
  if (Number(req.headers.get("content-length") ?? 0) > MAX_BYTES) return fehler("Anfrage zu groß.", 413);
  if (!(await pruefeGrenze(req, "anfrage")).erlaubt) return grenzeAntwort();

  let roh: string;
  try {
    roh = await req.text();
  } catch {
    return fehler("Ungültige Anfrage.");
  }
  if (roh.length > MAX_BYTES) return fehler("Anfrage zu groß.", 413);
  let daten: Record<string, unknown> & { contact?: { email?: unknown; name?: unknown } };
  try {
    daten = JSON.parse(roh);
  } catch {
    return fehler("Ungültige Anfrage.");
  }
  if (!daten || typeof daten !== "object" || Array.isArray(daten)) return fehler("Ungültige Anfrage.");
  const email = typeof daten.contact?.email === "string" ? daten.contact.email : "";
  const name = typeof daten.contact?.name === "string" ? daten.contact.name.trim() : "";
  if (!/\S+@\S+\.\S+/.test(email) || !name) return fehler("Ungültige Anfrage.");

  // Gleicher Aufbau wie bisher: «ereignis» vorn, danach die Felder aus dem Funnel
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { ereignis: _ignoriert, ...felder } = daten;
  const body = JSON.stringify({ ereignis: "anfrage_gesendet", ...felder });

  const webhookUrl = process.env.MAKE_WEBHOOK_URL || process.env.NEXT_PUBLIC_MAKE_WEBHOOK_URL;
  if (!webhookUrl) {
    // eslint-disable-next-line no-console
    console.warn("[online-Agency.ai] Anfrage: kein Webhook gesetzt, Anfrage nicht weitergeleitet.");
    return NextResponse.json({ ok: true });
  }
  try {
    const res = await fetch(webhookUrl, { method: "POST", headers: { "Content-Type": "application/json" }, body });
    return NextResponse.json({ ok: res.ok }, { status: res.ok ? 200 : 502 });
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error("[online-Agency.ai] Anfrage Webhook-Fehler:", e);
    return fehler("Versand fehlgeschlagen.", 502);
  }
}
