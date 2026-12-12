import type { FunnelPayload, ReportRequestPayload } from "./types";

/**
 * Versand an Make.com – immer über unseren Server, die Webhook-Adresse steht nie im Browser-Code.
 * Jede Nachricht trägt ein Feld «ereignis», damit Make.com verzweigen kann:
 *  - anfrage_gesendet     Anfrage über den 4-Schritte-Funnel – über /api/anfrage
 *  - bericht_angefordert  ausführlicher Bericht gegen E-Mail (Analyse oder Vergleich) – über /api/bericht
 * Auf dem Server gilt die Bremse pro IP; dort wird «ereignis» gesetzt und an den Webhook
 * (MAKE_WEBHOOK_URL) weitergeleitet. Ohne Webhook-Adresse: kein Versand (nur für lokale Tests).
 * Keine Konsolen-Ausgabe von Formulardaten.
 * Aufbau der Felder und E-Mail-Vorlage: VEROEFFENTLICHUNG.md, vorlagen/bericht-email.html
 */
export async function submitFunnelToWebhook(payload: FunnelPayload): Promise<{ ok: boolean }> {
  try {
    const res = await fetch("/api/anfrage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = (await res.json().catch(() => ({}))) as { ok?: boolean };
    return { ok: res.ok && Boolean(json.ok) };
  } catch {
    return { ok: false };
  }
}

/**
 * Bericht anfordern: über unseren Server (/api/bericht), dort gilt die Bremse pro IP.
 * grenze = true, wenn die Grenze erreicht ist (freundlicher Hinweis statt Fehler).
 */
export async function submitReportRequest(payload: ReportRequestPayload): Promise<{ ok: boolean; grenze?: boolean }> {
  try {
    const res = await fetch("/api/bericht", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = (await res.json().catch(() => ({}))) as { ok?: boolean; grenze?: boolean };
    return { ok: res.ok && Boolean(json.ok), grenze: Boolean(json.grenze) };
  } catch {
    return { ok: false };
  }
}
