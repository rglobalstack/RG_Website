import { contactSchema, enquiryRoute } from "@/lib/enquiry";

export const POST = enquiryRoute({
  schema: contactSchema,
  kind: "contact",
  build: (d) => ({
    subject: `Website contact: ${d.subject} from ${d.name}`,
    title: "New contact message",
    replyTo: d.email,
    ack: "Thank you for getting in touch. We'll reply by email soon.",
    rows: [
      ["Topic", d.subject],
      ["Name", d.name],
      ["Email", d.email],
      ["Company", d.company || "—"],
      ["Phone", d.phone || "—"],
      ["Message", d.message],
    ],
  }),
});
