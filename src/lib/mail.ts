import "server-only";
import nodemailer, { type Transporter } from "nodemailer";
import { SITE } from "./site";

/**
 * Sends mail through any SMTP provider (Zoho Mail, Google Workspace,
 * Microsoft 365, Brevo, Amazon SES, Resend SMTP...). Credentials only ever
 * come from environment variables on the server.
 */
let transport: Transporter | null = null;

export function mailConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

function getTransport() {
  if (!transport) {
    const port = Number(process.env.SMTP_PORT || 465);
    transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
  }
  return transport;
}

export const MAIL_TO = process.env.MAIL_TO || SITE.email;
export const MAIL_FROM = process.env.MAIL_FROM || `RGlobalstack Website <${process.env.SMTP_USER || SITE.email}>`;

export async function sendMail(opts: { to: string; subject: string; text: string; html: string; replyTo?: string }) {
  if (!mailConfigured()) {
    console.warn(`[mail] SMTP not configured; would send "${opts.subject}" to ${opts.to}`);
    return false;
  }
  await getTransport().sendMail({ from: MAIL_FROM, ...opts });
  return true;
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Renders a submitted form as a simple branded email (text + HTML). */
export function renderEnquiry(title: string, rows: [string, string][]) {
  const text = `${title}\n\n` + rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<!doctype html><html><body style="margin:0;background:#f6f8fc;font-family:Arial,Helvetica,sans-serif;color:#111a2e">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:24px 0"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#fff;border:1px solid #e2e7ef;border-radius:12px;overflow:hidden">
<tr><td style="background:#0b1530;padding:18px 24px;color:#fff;font-size:18px;font-weight:bold">RG<span style="color:#36e08f">lobal</span>stack &middot; ${esc(title)}</td></tr>
<tr><td style="padding:20px 24px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;line-height:1.5">
${rows
  .map(
    ([k, v]) =>
      `<tr><td style="padding:8px 12px 8px 0;color:#5f6b7d;vertical-align:top;width:38%;border-bottom:1px solid #eef2f8">${esc(k)}</td><td style="padding:8px 0;vertical-align:top;border-bottom:1px solid #eef2f8;white-space:pre-wrap">${esc(v || "—")}</td></tr>`
  )
  .join("")}
</table></td></tr>
<tr><td style="padding:14px 24px;background:#f6f8fc;color:#7c8799;font-size:12px">Sent from the website form at ${esc(SITE.url)}. Reply to this email to answer the sender directly.</td></tr>
</table></td></tr></table></body></html>`;
  return { text, html };
}
