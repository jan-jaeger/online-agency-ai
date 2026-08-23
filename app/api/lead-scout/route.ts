import { NextRequest, NextResponse } from "next/server";
import * as cheerio from "cheerio";
import { analyzeWebsite, parseTargetUrl, type Check } from "@/lib/analyzeWebsite";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface IndustryRule {
  category: string;
  keywords: string[];
  schemaTypes: string[];
}

const INDUSTRY_RULES: IndustryRule[] = [
  {
    category: "Hotel & Beherbergung",
    schemaTypes: ["hotel", "lodgingbusiness", "resort", "bedandbreakfast"],
    keywords: ["übernachtung", "zimmer buchen", "check-in", "resort", "pension", "ferienwohnung", "zimmerpreise"],
  },
  {
    category: "Gastronomie",
    schemaTypes: ["restaurant", "cafeorcoffeeshop", "bar"],
    keywords: ["speisekarte", "reservierung", "tisch reservieren", "gastronomie", "à la carte"],
  },
  {
    category: "Handwerk",
    schemaTypes: ["homeandconstructionbusiness"],
    keywords: ["handwerksbetrieb", "meisterbetrieb", "werkstatt", "innung", "handwerkskammer"],
  },
  {
    category: "Industrie & Fertigung",
    schemaTypes: [],
    keywords: ["fertigung", "produktionsstätte", "maschinenbau", "zulieferer", "industrieunternehmen"],
  },
  {
    category: "Gesundheit & Medizin",
    schemaTypes: ["physician", "medicalclinic", "dentist"],
    keywords: ["praxis", "sprechstunde", "patienten", "therapie", "behandlung"],
  },
  {
    category: "Handel & E-Commerce",
    schemaTypes: ["store", "onlinestore"],
    keywords: ["warenkorb", "jetzt kaufen", "versandkosten", "online-shop"],
  },
];

function detectIndustry($: cheerio.CheerioAPI, bodyText: string): string {
  // 1. Zuverlässigstes Signal: schema.org-Strukturdaten, die die Website
  // selbst über sich hinterlegt hat.
  const schemaTypes = new Set<string>();
  $('script[type="application/ld+json"]').each((_, el) => {
    try {
      const json = JSON.parse($(el).text());
      const items = Array.isArray(json) ? json : [json];
      items.forEach((item) => {
        const type = item?.["@type"];
        if (typeof type === "string") schemaTypes.add(type.toLowerCase());
        if (Array.isArray(type)) type.forEach((t) => schemaTypes.add(String(t).toLowerCase()));
      });
    } catch {
      // ungültiges JSON-LD ignorieren
    }
  });

  for (const rule of INDUSTRY_RULES) {
    if (rule.schemaTypes.some((t) => schemaTypes.has(t))) return rule.category;
  }

  // 2. Rückfall: Schlüsselwort-Häufigkeit im sichtbaren Text
  const lowerText = bodyText.toLowerCase();
  let bestCategory = "Dienstleistung (allgemein)";
  let bestScore = 0;
  for (const rule of INDUSTRY_RULES) {
    const score = rule.keywords.reduce(
      (sum, kw) => sum + (lowerText.includes(kw) ? 1 : 0),
      0
    );
    if (score > bestScore) {
      bestScore = score;
      bestCategory = rule.category;
    }
  }
  return bestCategory;
}

function findEmail($: cheerio.CheerioAPI, html: string): string | null {
  // 1. Zuverlässigstes Signal: ein echter mailto-Link
  const mailtoHref = $('a[href^="mailto:"]').first().attr("href");
  if (mailtoHref) {
    const email = mailtoHref.replace("mailto:", "").split("?")[0].trim();
    if (email) return email;
  }

  // 2. Rückfall: E-Mail-Muster irgendwo im sichtbaren Text suchen
  const bodyText = $("body").text();
  const match = bodyText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  return match ? match[0] : null;
}

const STATUS_ICON: Record<string, string> = { pass: "✓", warn: "!", fail: "×" };

function buildEmailDraft(params: {
  domain: string;
  industry: string;
  score: number;
  checks: Check[];
}): { subject: string; body: string } {
  const { domain, industry, score, checks } = params;

  const checkLines = checks
    .map((c) => `${STATUS_ICON[c.status]} ${c.label}: ${c.detail}`)
    .join("\n");

  const subject = `Kurze Beobachtung zu ${domain}`;

  const body = `Hallo [Ansprechpartner],

ich bin auf ${domain} gestoßen und habe kurz technisch reingeschaut — sieht nach einem ${
    industry === "Dienstleistung (allgemein)" ? "spannenden Betrieb" : `spannenden Betrieb aus dem Bereich ${industry}`
  } aus.

Bei einer kurzen automatisierten Analyse (Score: ${score}/100) kam Folgendes raus:

Gefundene Punkte
${checkLines}

Ich helfe Unternehmen dabei, bei Google und in KI-Suchsystemen wie ChatGPT besser gefunden zu werden. Falls dich interessiert, wo ${domain} im Detail steht: Ich biete eine kostenlose 30-Sekunden-Analyse an — unverbindlich.

https://www.online-agency.ai

Beste Grüße
Jan J.
online-Agency.ai`;

  return { subject, body };
}

export async function POST(req: NextRequest) {
  let requestBody: { url?: string };
  try {
    requestBody = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Ungültiger Request-Body." }, { status: 400 });
  }

  const rawUrl = requestBody.url?.trim();
  if (!rawUrl) {
    return NextResponse.json({ ok: false, error: "Bitte eine URL angeben." }, { status: 400 });
  }

  const target = parseTargetUrl(rawUrl);
  if (!target) {
    return NextResponse.json(
      { ok: false, error: "Das ist keine gültige, öffentlich erreichbare URL." },
      { status: 400 }
    );
  }

  const result = await analyzeWebsite(target);

  if (!result.ok) {
    return NextResponse.json(result, { status: 200 });
  }

  const $ = cheerio.load(result.html);
  const bodyText = $("body").text().replace(/\s+/g, " ");

  const industry = detectIndustry($, bodyText);
  const email = findEmail($, result.html);
  const draft = buildEmailDraft({
    domain: target.hostname,
    industry,
    score: result.score,
    checks: result.checks,
  });

  return NextResponse.json({
    ok: true,
    url: result.url,
    score: result.score,
    checks: result.checks,
    loadTimeMs: result.loadTimeMs,
    industry,
    email,
    draft,
  });
}
