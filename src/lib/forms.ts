import { z } from "zod";
import { PRODUCTS } from "./catalog";
import { SITE } from "./site";

/**
 * Form handling for the static site. Forms are checked in the browser and then
 * posted to a form service that emails contact@rglobalstack.com.
 * Default: Web3Forms (key below). FormSubmit is used only when FORM_ENDPOINT is set and no key is.
 *
 * Web3Forms access key for contact@rglobalstack.com. It is public by design:
 * it can only send mail to the address it was made for. A repository variable
 * WEB3FORMS_KEY overrides it; set FORM_ENDPOINT and an empty key to use another service.
 */
const DEFAULT_WEB3FORMS_KEY = "dea0a754-620c-4fe0-a329-3fb782214bf2";
const envKey = (process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "").trim();
const envEndpoint = (process.env.NEXT_PUBLIC_FORM_ENDPOINT || "").trim();
export const WEB3FORMS_KEY = envKey || (envEndpoint ? "" : DEFAULT_WEB3FORMS_KEY);

/** Separate Web3Forms key set up for the Get a quote page. A repository variable WEB3FORMS_QUOTE_KEY overrides it. */
const DEFAULT_QUOTE_KEY = "059d5bba-6716-46e3-900f-fb5cd89fa8fe";
const envQuoteKey = (process.env.NEXT_PUBLIC_WEB3FORMS_QUOTE_KEY || "").trim();
export const WEB3FORMS_QUOTE_KEY = WEB3FORMS_KEY ? envQuoteKey || DEFAULT_QUOTE_KEY : "";

export const FORM_ENDPOINT = WEB3FORMS_KEY
  ? "https://api.web3forms.com/submit"
  : envEndpoint || `https://formsubmit.co/ajax/${SITE.email}`;

const text = (max: number) => z.string().trim().max(max);
const required = (label: string, max: number) =>
  z.string({ error: `Please enter ${label}.` }).trim().min(1, `Please enter ${label}.`).max(max, `${label} is too long.`);
const phone = z.string().trim().max(40).regex(/^[+()\d\s.-]*$/, "Use digits, spaces and + only.").optional().default("");

export const quoteSchema = z.object({
  category: z.enum(["enterprise-ssd", "fiber-cables", "both"], { error: "Please choose what you need." }),
  product: text(80).optional().default(""),
  quantity: required("a quantity", 80),
  details: required("the models or specifications", 4000),
  name: required("your name", 120),
  company: required("your company", 160),
  email: z.string({ error: "Please enter your email address." }).trim().min(1, "Please enter your email address.").email("Please enter a valid email address, like name@company.com.").max(200),
  phone,
  country: required("the delivery country", 80),
  requiredBy: text(20).optional().default(""),
  incoterm: text(60).optional().default(""),
  sampleReport: text(5).optional().default(""),
  consent: z.literal("yes", { message: "Please tick the consent box." }),
});

export const contactSchema = z.object({
  name: required("your name", 120),
  email: z.string({ error: "Please enter your email address." }).trim().min(1, "Please enter your email address.").email("Please enter a valid email address, like name@company.com.").max(200),
  company: text(160).optional().default(""),
  phone,
  subject: text(80).optional().default("General question"),
  message: required("a message", 4000),
  consent: z.literal("yes", { message: "Please tick the consent box." }),
});

export type Built = { subject: string; email: string; rows: [string, string][]; ack: string; key?: string };

const CAT: Record<string, string> = { "enterprise-ssd": "Enterprise SSDs", "fiber-cables": "Pre-terminated fiber cables", both: "SSDs and fiber cables" };

export const FORMS = {
  quote: {
    schema: quoteSchema,
    build: (d: z.infer<typeof quoteSchema>): Built => ({
      subject: `Quote request: ${CAT[d.category]} for ${d.company} (${d.country})`,
      email: d.email,
      key: WEB3FORMS_QUOTE_KEY,
      ack: "Thank you. Your quote request is with our team, and we'll reply by email within one business day.",
      rows: [
        ["Category", CAT[d.category]],
        ["Product line", PRODUCTS.find((p) => p.slug === d.product)?.name || "Not specified"],
        ["Quantity", d.quantity],
        ["Models and specifications", d.details],
        ["Name", d.name],
        ["Company", d.company],
        ["Phone", d.phone || "—"],
        ["Delivery country", d.country],
        ["Needed by", d.requiredBy || "—"],
        ["Shipping terms", d.incoterm || "—"],
        ["Sample report requested", d.sampleReport === "yes" ? "Yes" : "No"],
      ],
    }),
  },
  contact: {
    schema: contactSchema,
    build: (d: z.infer<typeof contactSchema>): Built => ({
      subject: `Website contact: ${d.subject} from ${d.name}`,
      email: d.email,
      ack: "Thank you for getting in touch. We'll reply by email soon.",
      rows: [
        ["Topic", d.subject],
        ["Name", d.name],
        ["Company", d.company || "—"],
        ["Phone", d.phone || "—"],
        ["Message", d.message],
      ],
    }),
  },
} as const;

export type FormKind = keyof typeof FORMS;

/** Payload for the form service in use (Web3Forms when a key is set, otherwise FormSubmit). */
export function toPayload(b: Built): Record<string, string> {
  if (WEB3FORMS_KEY) {
    const w: Record<string, string> = {
      access_key: b.key || WEB3FORMS_KEY,
      subject: b.subject,
      from_name: "RGlobalstack website",
    };
    for (const [k, v] of b.rows) w[k] = v;
    w.email = b.email; // Web3Forms uses this field as the reply-to address
    return w;
  }
  const out: Record<string, string> = {
    _subject: b.subject,
    _replyto: b.email,
    _template: "table",
    _captcha: "false",
    _honey: "", // FormSubmit drops any message where this is filled in
    // FormSubmit drops messages that contain any of these phrases.
    _blacklist: "casino, viagra, cialis, crypto investment, forex signals, seo services, backlinks, guest post, web design services, loan offer",
  };
  for (const [k, v] of b.rows) out[k] = v;
  out.email = b.email; // FormSubmit uses this field as the reply-to address
  return out;
}

/** Shortest time a person takes to fill in a form; faster submissions are treated as bots. */
export const MIN_FILL_MS = 3000;

/** More than two links in free text is almost always spam. */
export function looksLikeSpam(data: Record<string, string>): boolean {
  const text = Object.values(data).join(" ");
  const links = text.match(/https?:\/\/|www\./gi) || [];
  return links.length > 2;
}
