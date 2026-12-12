import { lookup as dnsLookup } from "node:dns";
import http from "node:http";
import https from "node:https";
import net from "node:net";
import zlib from "node:zlib";
import type { LookupFunction } from "node:net";

/**
 * Sicherer Abruf fremder Websites für die Analyse (Schutz gegen SSRF):
 * - nur http/https, nur die Standard-Ports 80/443, keine Zugangsdaten in der Adresse
 * - keine internen bzw. privaten Adressen (localhost, 127.x, 10.x, 172.16–31.x, 192.168.x,
 *   169.254.x, 100.64.x, IPv6 lokal usw.) – geprüft wird die tatsächlich aufgelöste IP-Adresse
 *   beim Verbindungsaufbau, damit auch DNS-Tricks («DNS-Rebinding») nicht durchkommen
 * - Weiterleitungen höchstens 5, jede Zieladresse wird erneut geprüft
 * - Zeitlimit für den ganzen Abruf, Höchstgröße der Seite (auch nach dem Entpacken)
 */
export const ABRUF = { zeitlimitMs: 12_000, maxBytes: 3_000_000, maxWeiterleitungen: 5 } as const;

export class AbrufFehler extends Error {
  constructor(public grund: "adresse" | "zeit" | "groesse" | "netz" | "status" | "weiterleitung", text: string) {
    super(text);
  }
}

/* ---------- IP-Prüfung ---------- */
function ipv4Zahl(ip: string): number {
  return ip.split(".").reduce((a, b) => a * 256 + Number(b), 0);
}
const V4_GESPERRT: [string, number][] = [
  ["0.0.0.0", 8], // «dieses Netz»
  ["10.0.0.0", 8], // privat
  ["100.64.0.0", 10], // Provider-NAT
  ["127.0.0.0", 8], // localhost
  ["169.254.0.0", 16], // link-lokal, Cloud-Metadaten
  ["172.16.0.0", 12], // privat
  ["192.0.0.0", 24], // IETF
  ["192.0.2.0", 24], // Doku
  ["192.88.99.0", 24], // 6to4-Relay
  ["192.168.0.0", 16], // privat
  ["198.18.0.0", 15], // Tests
  ["198.51.100.0", 24], // Doku
  ["203.0.113.0", 24], // Doku
  ["224.0.0.0", 4], // Multicast
  ["240.0.0.0", 4], // reserviert, Broadcast
];
function v4Gesperrt(ip: string): boolean {
  const n = ipv4Zahl(ip);
  return V4_GESPERRT.some(([netz, bits]) => {
    const maske = bits === 0 ? 0 : (0xffffffff << (32 - bits)) >>> 0;
    return ((n & maske) >>> 0) === ((ipv4Zahl(netz) & maske) >>> 0);
  });
}
function v6Gesperrt(ip: string): boolean {
  const a = ip.toLowerCase().split("%")[0];
  if (a === "::" || a === "::1") return true;
  // IPv4 in IPv6 eingebettet (::ffff:1.2.3.4, ::1.2.3.4, 64:ff9b::1.2.3.4)
  const v4 = /(\d{1,3}(?:\.\d{1,3}){3})$/.exec(a);
  if (v4 && net.isIPv4(v4[1])) return v4Gesperrt(v4[1]) || /^(::ffff:0:|64:ff9b:1:)/.test(a);
  // ::ffff:7f00:1 (hex-Schreibweise der eingebetteten IPv4)
  const hexV4 = /^(?:::ffff:|64:ff9b::)([0-9a-f]{1,4}):([0-9a-f]{1,4})$/.exec(a);
  if (hexV4) {
    const n = parseInt(hexV4[1], 16) * 65536 + parseInt(hexV4[2], 16);
    return v4Gesperrt([n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join("."));
  }
  const erstes = parseInt(a.split(":")[0] || "0", 16);
  if ((erstes & 0xfe00) === 0xfc00) return true; // fc00::/7 eindeutig lokal
  if ((erstes & 0xffc0) === 0xfe80) return true; // fe80::/10 link-lokal
  if ((erstes & 0xffc0) === 0xfec0) return true; // fec0::/10 site-lokal (alt)
  if ((erstes & 0xff00) === 0xff00) return true; // Multicast
  if (a.startsWith("2001:db8:") || a.startsWith("2001:0db8:")) return true; // Doku
  if (a.startsWith("100::")) return true; // Discard
  return false;
}
export function ipGesperrt(ip: string): boolean {
  if (net.isIPv4(ip)) return v4Gesperrt(ip);
  if (net.isIPv6(ip)) return v6Gesperrt(ip);
  return true;
}

/* ---------- Adress-Prüfung (vor dem Abruf, bei jeder Weiterleitung) ---------- */
export function adresseErlaubt(u: URL): boolean {
  if (u.protocol !== "http:" && u.protocol !== "https:") return false;
  if (u.username || u.password) return false;
  if (u.port && u.port !== "80" && u.port !== "443") return false;
  const host = u.hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (!host) return false;
  if (host === "localhost" || host.endsWith(".localhost") || host.endsWith(".local") || host.endsWith(".internal")) return false;
  if (net.isIP(host)) return !ipGesperrt(host);
  // Ein-Wort-Namen (z. B. «intranet») gehören meist ins eigene Netz
  if (!host.includes(".")) return false;
  return true;
}

/** DNS-Auflösung beim Verbindungsaufbau: jede gefundene Adresse muss öffentlich sein */
const pruefendesLookup: LookupFunction = (hostname, options, callback) => {
  dnsLookup(hostname, { ...options, all: true }, (err, adressen) => {
    if (err) return callback(err, "", 4);
    const liste = adressen as { address: string; family: number }[];
    if (!liste.length || liste.some((x) => ipGesperrt(x.address))) {
      const e = new Error("Gesperrte Zieladresse") as NodeJS.ErrnoException;
      e.code = "EADRGESPERRT";
      return callback(e, "", 4);
    }
    if ((options as { all?: boolean }).all) return (callback as unknown as (e: null, a: typeof liste) => void)(null, liste);
    callback(null, liste[0].address, liste[0].family);
  });
};

/* ---------- Ein Abruf ohne automatische Weiterleitung ---------- */
interface Antwort {
  status: number;
  location?: string;
  body: string;
}

function einAbruf(u: URL, signal: AbortSignal, userAgent: string): Promise<Antwort> {
  return new Promise((resolve, reject) => {
    const mod = u.protocol === "https:" ? https : http;
    const req = mod.request(
      u,
      {
        method: "GET",
        lookup: pruefendesLookup,
        signal,
        headers: { "User-Agent": userAgent, Accept: "text/html,application/xhtml+xml;q=0.9,*/*;q=0.5", "Accept-Encoding": "gzip, deflate, br" },
      },
      (res) => {
        const status = res.statusCode ?? 0;
        if (status >= 300 && status < 400) {
          res.resume();
          return resolve({ status, location: res.headers.location, body: "" });
        }
        const laenge = Number(res.headers["content-length"] || 0);
        const enc = String(res.headers["content-encoding"] || "").toLowerCase();
        if (!enc && laenge > ABRUF.maxBytes) {
          res.destroy();
          return reject(new AbrufFehler("groesse", "Die Seite ist zu groß für die Schnellprüfung."));
        }
        let strom: NodeJS.ReadableStream = res;
        if (enc === "gzip" || enc === "x-gzip") strom = res.pipe(zlib.createGunzip());
        else if (enc === "deflate") strom = res.pipe(zlib.createInflate());
        else if (enc === "br") strom = res.pipe(zlib.createBrotliDecompress());
        const teile: Buffer[] = [];
        let summe = 0;
        let abgeschnitten = false;
        strom.on("data", (c: Buffer) => {
          if (abgeschnitten) return;
          summe += c.length;
          if (summe > ABRUF.maxBytes) {
            // Wie bisher: nur der Anfang wird ausgewertet, der Rest nicht mehr geladen
            teile.push(c.subarray(0, c.length - (summe - ABRUF.maxBytes)));
            abgeschnitten = true;
            res.destroy();
            return resolve({ status, body: Buffer.concat(teile).toString("utf8") });
          }
          teile.push(c);
        });
        strom.on("end", () => !abgeschnitten && resolve({ status, body: Buffer.concat(teile).toString("utf8") }));
        strom.on("error", (e) => !abgeschnitten && reject(e));
      },
    );
    req.on("error", reject);
    req.end();
  });
}

/** Ruft eine Seite sicher ab und folgt höchstens 5 geprüften Weiterleitungen */
export async function sichererAbruf(start: URL, userAgent: string): Promise<{ url: URL; status: number; body: string }> {
  const signal = AbortSignal.timeout(ABRUF.zeitlimitMs);
  let aktuell = start;
  for (let i = 0; i <= ABRUF.maxWeiterleitungen; i++) {
    if (!adresseErlaubt(aktuell)) throw new AbrufFehler("adresse", "Diese Adresse ist nicht öffentlich erreichbar.");
    let a: Antwort;
    try {
      a = await einAbruf(aktuell, signal, userAgent);
    } catch (e) {
      if (e instanceof AbrufFehler) throw e;
      const err = e as NodeJS.ErrnoException;
      if (err?.code === "EADRGESPERRT") throw new AbrufFehler("adresse", "Diese Adresse ist nicht öffentlich erreichbar.");
      if (signal.aborted || err?.name === "AbortError" || err?.name === "TimeoutError")
        throw new AbrufFehler("zeit", `Zeitüberschreitung — die Seite hat länger als ${ABRUF.zeitlimitMs / 1000}s gebraucht.`);
      throw new AbrufFehler("netz", "Die Seite konnte nicht erreicht werden (Netzwerk- oder DNS-Fehler).");
    }
    if (a.status >= 300 && a.status < 400 && a.location) {
      try {
        aktuell = new URL(a.location, aktuell);
      } catch {
        throw new AbrufFehler("weiterleitung", "Die Seite leitet auf eine ungültige Adresse weiter.");
      }
      continue;
    }
    return { url: aktuell, status: a.status, body: a.body };
  }
  throw new AbrufFehler("weiterleitung", "Die Seite leitet zu oft weiter.");
}
