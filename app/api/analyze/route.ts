import { NextRequest, NextResponse } from "next/server";
import { analyzeWebsite, parseTargetUrl } from "@/lib/analyzeWebsite";
import { grenzeAntwort, pruefeGrenze } from "@/lib/grenze";

// Muss auf Node laufen (nicht Edge), weil cheerio einen echten HTML-Parser braucht.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  let body: { url?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Ungültiger Request-Body." },
      { status: 400 }
    );
  }

  const rawUrl = body.url?.trim();
  if (!rawUrl) {
    return NextResponse.json(
      { ok: false, error: "Bitte eine URL angeben." },
      { status: 400 }
    );
  }

  const target = parseTargetUrl(rawUrl);
  if (!target) {
    return NextResponse.json(
      { ok: false, error: "Das ist keine gültige, öffentlich erreichbare URL." },
      { status: 400 }
    );
  }

  // Bremse pro IP: 10 Prüfungen pro Stunde, 30 pro Tag (Vergleich: jede Adresse zählt einmal)
  if (!(await pruefeGrenze(req, "analyse")).erlaubt) return grenzeAntwort();

  const result = await analyzeWebsite(target);

  if (!result.ok) {
    return NextResponse.json(result, { status: 200 });
  }

  // "html" ist nur intern relevant (z. B. für den Lead-Scout) — die
  // öffentliche Analyzer-Antwort bleibt exakt wie zuvor, ohne das Roh-HTML.
  const { html, ...publicResult } = result;

  return NextResponse.json(publicResult);
}
