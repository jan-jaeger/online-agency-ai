import { NextRequest, NextResponse } from "next/server";
import { grenzeAntwort, pruefeGrenze } from "@/lib/grenze";
import { MARKEN_CONSENT_TEXT, MAX_BYTES, MIME, svgUnsicher, typAusInhalt, typAusName } from "@/lib/markenCheck";

/**
 * Marken-Check: nimmt das Formular samt Logo entgegen, prüft alles noch einmal auf dem
 * Server (Pflichtfelder, Einwilligung, Dateityp an Endung UND Inhalt, Größe, SVG ohne
 * Skripte) und reicht es an den bestehenden Make.com-Webhook weiter: Ereignis
 * «marken_check_angefordert», Feld «daten» (JSON) und Datei «logo».
 * Die Datei wird weder gespeichert noch ausgeliefert. Ohne Webhook-Adresse: nur Ausgabe
 * im Server-Log (lokaler Entwurf). Einrichtung: VEROEFFENTLICHUNG.md, Abschnitt 2.
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const fehler = (text: string, status = 400) => NextResponse.json({ ok: false, error: text }, { status });
const kurz = (v: FormDataEntryValue | null, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");


export async function POST(req: NextRequest) {
  const laenge = Number(req.headers.get("content-length") ?? 0);
  if (laenge > MAX_BYTES + 64 * 1024) return fehler("Die Datei ist größer als 5 MB.", 413);

  // Bremse pro IP: 10 pro Stunde, 30 pro Tag (lib/grenze.ts)
  if (!(await pruefeGrenze(req, "marken-check")).erlaubt) return grenzeAntwort();

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return fehler("Ungültige Anfrage.");
  }

  // Unsichtbares Feld: Menschen lassen es leer, Bots füllen es aus
  if (kurz(form.get("firma_web"), 200)) return NextResponse.json({ ok: true });

  const email = kurz(form.get("email"), 200);
  const vorname = kurz(form.get("vorname"), 80);
  const branche = kurz(form.get("branche"), 120);
  const website = kurz(form.get("website"), 300);
  const einwilligung = form.get("einwilligung") === "ja";
  let quelle: unknown = null;
  try {
    quelle = JSON.parse(kurz(form.get("quelle"), 4000) || "null");
  } catch {
    quelle = null;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fehler("Bitte gib eine gültige E-Mail-Adresse ein.");
  if (!vorname) return fehler("Bitte gib deinen Vornamen ein.");
  if (!einwilligung) return fehler("Bitte bestätige die Einwilligung.");

  const datei = form.get("logo");
  const hatDatei = datei instanceof File && datei.size > 0;
  if (!website && !hatDatei) return fehler("Bitte gib deine Website an oder lade dein Logo hoch.");

  let logo: { blob: Blob; name: string; typ: string; groesse: number } | null = null;
  if (hatDatei) {
    const f = datei as File;
    if (f.size > MAX_BYTES) return fehler("Die Datei ist größer als 5 MB.", 413);
    const typ = typAusName(f.name);
    if (!typ) return fehler("Bitte nur PNG, JPG, SVG oder PDF hochladen.", 415);
    const bytes = new Uint8Array(await f.arrayBuffer());
    if (!typAusInhalt(bytes.subarray(0, 512), typ)) return fehler("Der Inhalt passt nicht zur Dateiendung.", 415);
    if (typ === "svg" && svgUnsicher(new TextDecoder().decode(bytes))) return fehler("Diese SVG-Datei enthält Skripte oder externe Verweise.", 415);
    // Neuer, neutraler Dateiname; der Originalname wird nicht übernommen
    logo = { blob: new Blob([bytes], { type: MIME[typ] }), name: `logo.${typ}`, typ: MIME[typ], groesse: f.size };
  }

  const daten = {
    ereignis: "marken_check_angefordert",
    kontakt: { email, vorname },
    branche: branche || null,
    website: website || null,
    logo: logo ? { dateiname: logo.name, typ: logo.typ, groesse: logo.groesse } : null,
    einwilligung: { erteilt: true, zeitpunkt: new Date().toISOString(), text: MARKEN_CONSENT_TEXT },
    quelle,
    submittedAt: new Date().toISOString(),
  };

  const webhookUrl = process.env.MAKE_WEBHOOK_URL || process.env.NEXT_PUBLIC_MAKE_WEBHOOK_URL;
  if (!webhookUrl) {
    // eslint-disable-next-line no-console
    console.log("[online-Agency.ai] Marken-Check (kein Webhook gesetzt):", JSON.stringify(daten, null, 2));
    return NextResponse.json({ ok: true });
  }

  const aus = new FormData();
  aus.set("ereignis", "marken_check_angefordert");
  aus.set("daten", JSON.stringify(daten));
  if (logo) aus.set("logo", logo.blob, logo.name);
  try {
    const res = await fetch(webhookUrl, { method: "POST", body: aus });
    return NextResponse.json({ ok: res.ok }, { status: res.ok ? 200 : 502 });
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error("[online-Agency.ai] Marken-Check Webhook-Fehler:", e);
    return fehler("Versand fehlgeschlagen.", 502);
  }
}
