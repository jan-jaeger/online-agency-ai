import { createHash } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Bremse pro IP-Adresse für Live-Analyse, Konkurrenz-Vergleich, Funnel-Anfrage, Bericht und Marken-Check.
 *
 * Grenzen je Bereich: 10 pro Stunde und 30 pro Tag (feste Zeitfenster).
 *
 * Speicher:
 * - Sind UPSTASH_REDIS_REST_URL und UPSTASH_REDIS_REST_TOKEN gesetzt (kostenloser Tarif reicht),
 *   zählt Upstash – dann gilt die Grenze zuverlässig über alle Server-Instanzen hinweg.
 * - Sonst zählt jede Server-Instanz im eigenen Arbeitsspeicher. Das ist eine «weiche» Bremse:
 *   Auf Vercel können mehrere Instanzen parallel laufen und neu starten, dann beginnt die Zählung
 *   dort von vorn. Gegen schnelle Massenabfragen hilft sie trotzdem.
 * - Fällt Upstash aus, wird automatisch im Arbeitsspeicher weitergezählt (die Seite bleibt nutzbar).
 *
 * Datenschutz: Die IP-Adresse wird nicht gespeichert, sondern nur ein Prüfwert (SHA-256) aus IP,
 * Bereich und Tag. Einträge verfallen nach spätestens 24 Stunden.
 */
export type GrenzBereich = "analyse" | "anfrage" | "bericht" | "marken-check";

export const GRENZEN = { proStunde: 10, proTag: 30 } as const;
const STUNDE = 3_600_000;
const TAG = 86_400_000;

export function clientIp(req: NextRequest): string {
  const real = req.headers.get("x-real-ip")?.trim();
  if (real) return real;
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  return req.ip ?? "unbekannt";
}

function schluessel(ip: string, bereich: GrenzBereich, fenster: string): string {
  const tag = new Date().toISOString().slice(0, 10);
  const h = createHash("sha256").update(`${tag}|${bereich}|${ip}`).digest("hex").slice(0, 32);
  return `oa:grenze:${bereich}:${fenster}:${h}`;
}

/* ---------- Arbeitsspeicher (Rückfall) ---------- */
const speicher = new Map<string, { n: number; bis: number }>();
let aufgeraeumt = 0;

function zaehleLokal(k: string, dauer: number, jetzt: number): number {
  if (jetzt - aufgeraeumt > 60_000) {
    aufgeraeumt = jetzt;
    speicher.forEach((v, key) => {
      if (v.bis <= jetzt) speicher.delete(key);
    });
  }
  const e = speicher.get(k);
  if (!e || e.bis <= jetzt) {
    speicher.set(k, { n: 1, bis: jetzt + dauer });
    return 1;
  }
  e.n += 1;
  return e.n;
}

/* ---------- Upstash (optional, REST, ohne Zusatzpaket) ---------- */
async function zaehleUpstash(k: string, dauer: number): Promise<number | null> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  try {
    const res = await fetch(`${url.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify([
        ["INCR", k],
        ["EXPIRE", k, String(dauer / 1000)],
      ]),
      cache: "no-store",
      signal: AbortSignal.timeout(1500),
    });
    if (!res.ok) return null;
    const out = (await res.json()) as { result?: unknown }[];
    const n = Number(out?.[0]?.result);
    return Number.isFinite(n) ? n : null;
  } catch {
    return null;
  }
}

async function zaehle(k: string, dauer: number, jetzt: number): Promise<number> {
  return (await zaehleUpstash(k, dauer)) ?? zaehleLokal(k, dauer, jetzt);
}

/**
 * Zählt eine Nutzung und meldet, ob sie noch erlaubt ist. Abgewiesene Versuche zählen nicht
 * für den Tag mit. Der Vergleich ruft die Analyse je Adresse einzeln auf – jede geprüfte
 * Adresse zählt einmal.
 */
export async function pruefeGrenze(req: NextRequest, bereich: GrenzBereich): Promise<{ erlaubt: boolean }> {
  const ip = clientIp(req);
  const jetzt = Date.now();
  const nStunde = await zaehle(schluessel(ip, bereich, `h${Math.floor(jetzt / STUNDE)}`), STUNDE, jetzt);
  if (nStunde > GRENZEN.proStunde) return { erlaubt: false };
  const nTag = await zaehle(schluessel(ip, bereich, `d${Math.floor(jetzt / TAG)}`), TAG, jetzt);
  return { erlaubt: nTag <= GRENZEN.proTag };
}

/** Einheitliche Antwort bei Überschreitung (Text steht in components/lead/GrenzeHinweis.tsx) */
export function grenzeAntwort() {
  return NextResponse.json(
    { ok: false, grenze: true, error: "Du hast heute schon viel geprüft – schreib uns, wir schauen es uns an." },
    { status: 429, headers: { "Retry-After": "3600" } },
  );
}
