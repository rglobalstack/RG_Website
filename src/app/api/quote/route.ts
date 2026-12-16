import { enquiryRoute, quoteSchema } from "@/lib/enquiry";
import { PRODUCTS } from "@/lib/catalog";

const CAT: Record<string, string> = { "enterprise-ssd": "Enterprise SSDs", "fiber-cables": "Pre-terminated fiber cables", both: "SSDs and fiber cables" };

export const POST = enquiryRoute({
  schema: quoteSchema,
  kind: "quote",
  build: (d) => ({
    subject: `Quote request: ${CAT[d.category]} for ${d.company} (${d.country})`,
    title: "New quote request",
    replyTo: d.email,
    ack: "Thank you. Your quote request is with our team, and we'll reply by email within one business day.",
    rows: [
      ["Category", CAT[d.category]],
      ["Product line", PRODUCTS.find((p) => p.slug === d.product)?.name || "Not specified"],
      ["Quantity", d.quantity],
      ["Models / specifications", d.details],
      ["Name", d.name],
      ["Company", d.company],
      ["Email", d.email],
      ["Phone", d.phone || "—"],
      ["Delivery country", d.country],
      ["Needed by", d.requiredBy || "—"],
      ["Shipping terms", d.incoterm || "—"],
      ["Sample report requested", d.sampleReport === "yes" ? "Yes" : "No"],
    ],
  }),
});
