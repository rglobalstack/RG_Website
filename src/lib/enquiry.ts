import "server-only";
import crypto from "crypto";
import { z } from "zod";
import { mutate } from "./store";
import { MAIL_TO, renderEnquiry, sendMail } from "./mail";
import { clientIp, rateLimit } from "./rate-limit";

const text = (max: number) => z.string().trim().max(max);
const required = (label: string, max: number) => z.string({ error: `Please enter ${label}.` }).trim().min(1, `Please enter ${label}.`).max(max, `${label} is too long.`);
const phone = z.string().trim().max(40).regex(/^[+()\d\s.-]*$/, "Use digits, spaces and + only.").optional().default("");

export const quoteSchema = z.object({
  category: z.enum(["enterprise-ssd", "fiber-cables", "both"]),
  product: text(80).optional().default(""),
  quantity: required("a quantity", 80),
  details: required("the models or specifications", 4000),
  name: required("your name", 120),
  company: required("your company", 160),
  email: z.string().trim().email("Please enter a valid email address.").max(200),
  phone,
  country: required("the delivery country", 80),
  requiredBy: text(20).optional().default(""),
  incoterm: text(60).optional().default(""),
  sampleReport: text(5).optional().default(""),
  consent: z.literal("yes", { message: "Please tick the consent box." }),
  website: z.string().max(0).optional().default(""),
});

export const contactSchema = z.object({
  name: required("your name", 120),
  email: z.string().trim().email("Please enter a valid email address.").max(200),
  company: text(160).optional().default(""),
  phone,
  subject: text(80).optional().default("General question"),
  message: required("a message", 4000),
  consent: z.literal("yes", { message: "Please tick the consent box." }),
  website: z.string().max(0).optional().default(""),
});

type Handler<T> = { schema: z.ZodType<T>; kind: "quote" | "contact"; build: (d: T) => { subject: string; title: string; rows: [string, string][]; replyTo: string; ack: string } };

export function enquiryRoute<T extends Record<string, unknown>>(h: Handler<T>) {
  return async function POST(req: Request) {
    if (!(req.headers.get("content-type") || "").includes("application/json")) {
      return Response.json({ error: "Unsupported request." }, { status: 415 });
    }
    const ip = await clientIp();
    if (!rateLimit(`${h.kind}:${ip}`, 5, 10 * 60 * 1000)) {
      return Response.json({ error: "Too many requests. Please wait a few minutes and try again." }, { status: 429 });
    }
    let raw: unknown;
    try { raw = await req.json(); } catch { return Response.json({ error: "Invalid request." }, { status: 400 }); }

    // Honeypot: pretend success for bots.
    if (raw && typeof raw === "object" && (raw as Record<string, unknown>).website) {
      return Response.json({ ok: true, message: "Thank you. We have received your message." });
    }
    const parsed = h.schema.safeParse(raw);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const k = String(issue.path[0] ?? "form");
        if (!fieldErrors[k]) fieldErrors[k] = issue.message;
      }
      return Response.json({ error: "Please check the highlighted fields.", fieldErrors }, { status: 422 });
    }
    const d = parsed.data;
    const out = h.build(d);
    const id = crypto.randomUUID();
    const { text: body, html } = renderEnquiry(out.title, [...out.rows, ["Reference", id.slice(0, 8).toUpperCase()]]);

    let emailed = false;
    try {
      emailed = await sendMail({ to: MAIL_TO, subject: out.subject, text: body, html, replyTo: out.replyTo });
    } catch (e) {
      console.error(`[${h.kind}] email failed`, e);
    }
    // Keep a copy so no enquiry is lost if email delivery fails.
    await mutate((db) => {
      db.enquiries.unshift({ id, kind: h.kind, createdAt: new Date().toISOString(), emailed, data: Object.fromEntries(out.rows) });
      db.enquiries = db.enquiries.slice(0, 1000);
    });
    return Response.json({ ok: true, message: out.ack });
  };
}
