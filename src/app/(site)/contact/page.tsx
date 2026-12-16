import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { IconMail, IconPhone, IconPin } from "@/components/Icons";
import { SITE, addressLine } from "@/lib/site";
import { JsonLd, breadcrumbJsonLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact us",
  description: `Contact RGlobalstack in Chennai, India. Email ${SITE.email} or call ${SITE.phoneDisplay}.`,
  path: "/contact",
});

export default function ContactPage() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    url: `${SITE.url}/contact`,
    mainEntity: { "@id": `${SITE.url}/#org` },
  };
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden>/</span><span>Contact</span></nav>
          <h1>Contact us</h1>
          <p>Questions about a product, an existing order or working with us? Send a message and we’ll get back to you.</p>
        </div>
      </section>
      <section className="section">
        <div className="container split split-form">
          <div className="card" style={{ padding: 32 }}><ContactForm /></div>
          <aside className="stack">
            <div className="card contact-item"><div className="icon-tile"><IconMail /></div><div><strong>Email</strong><a href={`mailto:${SITE.email}`}>{SITE.email}</a></div></div>
            <div className="card contact-item"><div className="icon-tile"><IconPhone /></div><div><strong>Phone</strong><a href={`tel:${SITE.phoneE164}`}>{SITE.phoneDisplay}</a><div className="muted" style={{ fontSize: "var(--text-sm)" }}>Monday to Saturday, 10:00–19:00 IST</div></div></div>
            <div className="card contact-item"><div className="icon-tile"><IconPin /></div><div><strong>Registered office</strong><address className="muted" style={{ fontStyle: "normal" }}>{addressLine}</address></div></div>
            <div className="card" style={{ background: "var(--rg-blue-50)", borderColor: "var(--rg-blue-200)" }}>
              <strong>Looking for pricing?</strong>
              <p className="muted" style={{ margin: "6px 0 12px" }}>The quote form collects the details we need to price your order in one go.</p>
              <Link href="/get-quote" className="btn btn-sm">Get a quote</Link>
            </div>
          </aside>
        </div>
      </section>
      <JsonLd data={ld} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
    </>
  );
}
