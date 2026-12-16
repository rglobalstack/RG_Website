import Link from "next/link";
import QuoteForm from "@/components/QuoteForm";
import { IconClock, IconReport, IconTruck } from "@/components/Icons";
import { COUNTRIES, PRODUCTS } from "@/lib/catalog";
import { SITE } from "@/lib/site";
import { JsonLd, breadcrumbJsonLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Get a quote for enterprise SSDs or fiber cables",
  description:
    "Request pricing for enterprise SSDs or custom pre-terminated fiber assemblies. We reply with condition, test plan and a 10 to 15 day transit window, usually within one business day.",
  path: "/get-quote",
});

export default async function GetQuotePage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const productParam = typeof sp.product === "string" ? sp.product : undefined;
  const product = PRODUCTS.find((p) => p.slug === productParam);
  const categoryParam = typeof sp.category === "string" ? sp.category : undefined;
  const category = product?.category || (["enterprise-ssd", "fiber-cables"].includes(categoryParam || "") ? categoryParam : undefined);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden>/</span><span>Get a quote</span></nav>
          <h1>Get a quote</h1>
          <p>Tell us what you need and where it’s going. We’ll reply with pricing, condition, a test plan and your transit window.</p>
        </div>
      </section>
      <section className="section">
        <div className="container split split-form">
          <div className="card" style={{ padding: "32px" }}>
            <QuoteForm
              countries={COUNTRIES}
              products={PRODUCTS.map((p) => ({ value: p.slug, label: p.name, category: p.category }))}
              defaultCategory={category}
              defaultProduct={product?.slug}
            />
          </div>
          <aside className="stack">
            <div className="card">
              <div className="contact-item"><div className="icon-tile"><IconClock /></div><div><strong>Reply within one business day</strong><span className="muted">Usually much sooner, Monday to Saturday (IST).</span></div></div>
            </div>
            <div className="card">
              <div className="contact-item"><div className="icon-tile"><IconReport /></div><div><strong>Test plan included</strong><span className="muted">Each quote lists the reports that come with the order.</span></div></div>
            </div>
            <div className="card">
              <div className="contact-item"><div className="icon-tile"><IconTruck /></div><div><strong>10–15 day delivery window</strong><span className="muted">Committed per destination country on the quote.</span></div></div>
            </div>
            <div className="card" style={{ background: "var(--rg-navy-900)", color: "#fff", borderColor: "transparent" }}>
              <strong>Prefer email?</strong>
              <p style={{ color: "var(--color-text-inverse-muted)", margin: "6px 0 0" }}>Send your bill of materials to <a href={`mailto:${SITE.email}`} style={{ color: "var(--rg-green-400)" }}>{SITE.email}</a></p>
            </div>
          </aside>
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Get a quote", path: "/get-quote" }])} />
    </>
  );
}
