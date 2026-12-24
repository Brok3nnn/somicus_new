import { CONTACT_EMAIL, PILOT_EMAILS } from "@/lib/site";
import { parsePilotRequest } from "@/lib/pilot-request";

/**
 * Sends a pilot request to the team through Brevo. Nothing is stored here.
 * Needs BREVO_API_KEY and a sender that is verified there (MAIL_FROM, by default the contact address).
 * Without a key it answers 503, and the form offers a prepared email instead.
 */
export async function POST(request: Request) {
  // Only our own page may use this address
  const origin = request.headers.get("origin");
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== request.headers.get("host")) {
    return Response.json({ ok: false }, { status: 403 });
  }

  const raw = await request.text();
  if (raw.length > 12_000) return Response.json({ ok: false }, { status: 413 });
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  // Hidden field that only bots fill in. They get a normal answer and nothing is sent.
  if (typeof body === "object" && body !== null && "website" in body && body.website) {
    return Response.json({ ok: true });
  }

  const data = parsePilotRequest(body);
  if (!data) return Response.json({ ok: false }, { status: 400 });

  const key = process.env.BREVO_API_KEY;
  if (!key) return Response.json({ ok: false }, { status: 503 });

  try {
    const sent = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": key, "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({
        sender: { name: "Somicus Website", email: process.env.MAIL_FROM || CONTACT_EMAIL },
        to: PILOT_EMAILS.map((email) => ({ email })),
        replyTo: { email: data.email, name: data.name },
        subject: `Pilotanfrage von ${data.name}`,
        textContent: `Name: ${data.name}\nE-Mail: ${data.email}\nSoftware: ${data.software || "keine Angabe"}\n\nAufgabe:\n${data.task}\n`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (sent.ok) return Response.json({ ok: true });
    console.error("Pilot request not sent, Brevo status", sent.status);
  } catch (error) {
    console.error("Pilot request not sent", error instanceof Error ? error.name : "unknown");
  }
  return Response.json({ ok: false }, { status: 502 });
}
