import { NextRequest, NextResponse } from "next/server";

/**
 * Passwortschutz für das interne Werkzeug /intern/lead-scout und seine Schnittstelle
 * /api/lead-scout (HTTP Basic Auth). Benutzer und Passwort kommen aus den Umgebungsvariablen
 * LEADSCOUT_USER und LEADSCOUT_PASSWORD. Fehlt eine davon, bleibt alles gesperrt.
 * Antworten tragen immer «noindex».
 */
export const config = { matcher: ["/intern/:path*", "/api/lead-scout/:path*"] };

const NOINDEX = { "X-Robots-Tag": "noindex, nofollow" };

/** Vergleich in konstanter Zeit (verrät nicht über die Antwortzeit, wie viel stimmt) */
function gleich(a: string, b: string): boolean {
  const x = new TextEncoder().encode(a);
  const y = new TextEncoder().encode(b);
  let diff = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) diff |= (x[i] ?? 0) ^ (y[i] ?? 0);
  return diff === 0;
}

export function middleware(req: NextRequest) {
  const user = process.env.LEADSCOUT_USER;
  const pass = process.env.LEADSCOUT_PASSWORD;
  if (!user || !pass) {
    return new NextResponse("Gesperrt: Der Zugang ist nicht eingerichtet.", {
      status: 403,
      headers: { ...NOINDEX, "Content-Type": "text/plain; charset=utf-8" },
    });
  }
  const kopf = req.headers.get("authorization") ?? "";
  if (kopf.startsWith("Basic ")) {
    try {
      const roh = atob(kopf.slice(6));
      const text = new TextDecoder().decode(Uint8Array.from(roh, (c) => c.charCodeAt(0)));
      const [u, ...rest] = text.split(":");
      const ok = gleich(u, user) && gleich(rest.join(":"), pass);
      if (ok) {
        const res = NextResponse.next();
        res.headers.set("X-Robots-Tag", "noindex, nofollow");
        return res;
      }
    } catch {
      /* ungültige Kopfzeile */
    }
  }
  return new NextResponse("Anmeldung erforderlich.", {
    status: 401,
    headers: { ...NOINDEX, "WWW-Authenticate": 'Basic realm="Intern", charset="UTF-8"', "Content-Type": "text/plain; charset=utf-8" },
  });
}
