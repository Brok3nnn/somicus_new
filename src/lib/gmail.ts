import nodemailer, { type SendMailOptions } from "nodemailer";

export interface GmailSender {
  address: string;
  password: string;
}

export function gmailSender(): GmailSender | null {
  const address = (process.env.SOMICUS_CONTACT_EMAIL ?? "").trim();
  const password = (process.env.SOMICUS_CONTACT_GMAIL_APP_PASSWORD ?? "").replace(/\s/g, "");
  return address && password ? { address, password } : null;
}

export function escapeHtml(str: string): string {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function sendViaGmail(
  sender: GmailSender,
  message: Pick<SendMailOptions, "to" | "replyTo" | "subject" | "html" | "text">,
): Promise<void> {
  const { address, password } = sender;
  const transport = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user: address, pass: password },
    dnsTimeout: 5_000,
    connectionTimeout: 5_000,
    greetingTimeout: 5_000,
    socketTimeout: 10_000,
  });
  try {
    const result = await transport.sendMail({
      ...message,
      from: { name: "Somicus", address },
    });
    if (!result.accepted.length) {
      throw new Error("Gmail did not accept the email");
    }
  } finally {
    transport.close?.();
  }
}
