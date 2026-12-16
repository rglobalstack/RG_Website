import Link from "next/link";
import { SITE } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Terms of sale", description: "General terms that apply to quotes and orders placed with RGlobalstack.", path: "/terms" });

export default function Terms() {
  return (
    <>
      <section className="page-hero"><div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden>/</span><span>Terms of sale</span></nav>
        <h1>Terms of sale</h1><p>Last updated: 16 December 2026</p>
      </div></section>
      <section className="section"><div className="container prose">
        <p>These general terms apply to quotes and orders with {SITE.name}. The quote or proforma invoice for your order sets out the specific price, condition, quantities, incoterm, payment terms and transit window, and takes precedence where it differs from this page.</p>
        <h2>Quotes</h2>
        <p>Quotes are valid for the period stated on them. Stock of specific models can change, so availability is confirmed when the order is accepted.</p>
        <h2>Product condition</h2>
        <p>Each line on a quote states whether goods are new or tested pre-owned. Pre-owned drives are supplied with a health report showing remaining life, and are sanitised before dispatch.</p>
        <h2>Test reports</h2>
        <p>Quality and test reports are supplied with each order for the units shipped. Please check goods against the reports on arrival and tell us of any discrepancy within 7 days of delivery.</p>
        <h2>Delivery</h2>
        <p>We commit a transit window for your destination on the quote, typically 10 to 15 days from dispatch. Delays caused by customs inspections, incorrect consignee details or events outside our control are not counted within the window. Risk passes according to the agreed incoterm.</p>
        <h2>Duties and taxes</h2>
        <p>Import duties and taxes are the buyer’s responsibility unless the quote states DDP.</p>
        <h2>Warranty and returns</h2>
        <p>Warranty terms are stated per product on the quote. Return requests must be raised by email with the order reference and the serial or assembly ID.</p>
        <h2>Contact</h2>
        <p>Questions about these terms: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
      </div></section>
    </>
  );
}
