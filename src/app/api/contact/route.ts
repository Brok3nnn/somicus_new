import { NextResponse } from "next/server";
import { z } from "zod";
import { escapeHtml, gmailSender, sendViaGmail } from "@/lib/gmail";
import { CONTACT_EMAIL } from "@/lib/site";

const ContactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(180),
  company: z.string().trim().min(1).max(140),
  software: z.string().trim().max(140).optional().default(""),
  message: z.string().trim().min(5).max(2000),
  locale: z.enum(["de", "en"]).optional().default("de"),
  website: z.string().max(0).optional().default(""),
});

const RATE_WINDOW_MS = 60 * 60 * 1000;
const RATE_MAX = 6;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const prev = (ipHits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (prev.length >= RATE_MAX) {
    ipHits.set(ip, prev);
    return true;
  }
  prev.push(now);
  ipHits.set(ip, prev);
  if (ipHits.size > 500) {
    for (const [k, v] of ipHits) {
      if (v.every((t) => now - t >= RATE_WINDOW_MS)) ipHits.delete(k);
    }
  }
  return false;
}

export async function POST(request: Request) {
  const raw = await request.json().catch(() => ({}));

  // Silent accept for filled honeypot
  if (typeof raw?.website === "string" && raw.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const parsed = ContactSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "validation_error" },
      { status: 400 },
    );
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "rate_limited" },
      { status: 429 },
    );
  }

  const data = parsed.data;
  const sender = gmailSender();
  const recipient = (process.env.SOMICUS_RECIPIENT_EMAIL ?? "").trim() || CONTACT_EMAIL;

  if (!sender) {
    console.warn("[somicus/contact] Mail credentials not configured; lead logged only.");
    return NextResponse.json({ ok: true, delivery: "fallback" });
  }

  const rows: [string, string][] = [
    ["Name", data.name],
    ["Email", data.email],
    ["Company", data.company],
    ["Software", data.software || "none"],
    ["Language", data.locale.toUpperCase()],
    ["Message", data.message],
  ];

  const subject = `Somicus Pilot: ${data.company}${data.software ? ` (${data.software})` : ""}`;
  const html = `
    <h2 style="font-family:sans-serif;margin:0 0 12px">${escapeHtml(subject)}</h2>
    <table style="font-family:sans-serif;border-collapse:collapse">
      ${rows
        .map(
          ([k, v]) =>
            `<tr><td style="padding:5px 16px 5px 0;color:#555;vertical-align:top"><b>${escapeHtml(k)}</b></td><td style="padding:5px 0;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
        )
        .join("")}
    </table>
  `;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");

  try {
    await sendViaGmail(sender, {
      to: [recipient],
      replyTo: data.email,
      subject,
      html,
      text,
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[somicus/contact] Failed to send inquiry email", error);
    return NextResponse.json(
      { ok: false, error: "delivery_failed" },
      { status: 500 },
    );
  }
}
