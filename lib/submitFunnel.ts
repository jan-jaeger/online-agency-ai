import type { FunnelPayload, ReportRequestPayload } from "./types";

/**
 * Versand an Make.com (bestehender Webhook, Umgebungsvariable
 * NEXT_PUBLIC_MAKE_WEBHOOK_URL in .env.local). Jede Nachricht trägt ein Feld
 * «ereignis», damit Make.com verzweigen kann:
 *  - anfrage_gesendet     Anfrage über den 4-Schritte-Funnel
 *  - bericht_angefordert  ausführlicher Bericht gegen E-Mail (Analyse oder Vergleich) – geht
 *                         über /api/bericht (Server), damit die Bremse pro IP greift
 * Ohne Webhook-Adresse: nur Ausgabe in der Konsole, kein Netzwerkaufruf.
 * Aufbau der Felder und E-Mail-Vorlage: VEROEFFENTLICHUNG.md, vorlagen/bericht-email.html
 */
async function send(payload: object): Promise<{ ok: boolean }> {
  const webhookUrl = process.env.NEXT_PUBLIC_MAKE_WEBHOOK_URL;

  // eslint-disable-next-line no-console
  console.log("[online-Agency.ai] Webhook-Payload (JSON):", JSON.stringify(payload, null, 2));

  if (!webhookUrl) {
    await new Promise((resolve) => setTimeout(resolve, 900));
    return { ok: true };
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return { ok: response.ok };
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("[online-Agency.ai] Webhook-Fehler:", error);
    return { ok: false };
  }
}

export function submitFunnelToWebhook(payload: FunnelPayload) {
  return send({ ereignis: "anfrage_gesendet", ...payload });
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
