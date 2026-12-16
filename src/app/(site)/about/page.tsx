import Link from "next/link";
import { getSettings } from "@/lib/content";
import { SITE, addressLine } from "@/lib/site";
import { JsonLd, breadcrumbJsonLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About RGlobalstack",
  description:
    "RGlobalstack is a Chennai, India based exporter of enterprise SSDs and pre-terminated fiber assemblies, serving buyers across Asia, Europe, the Americas and Australia.",
  path: "/about",
});

export default async function AboutPage() {
  const { about } = await getSettings();
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden>/</span><span>About</span></nav>
          <h1>{about.headline}</h1>
          <p>Storage and connectivity for data centres, tested in Chennai and delivered worldwide.</p>
        </div>
      </section>
      <section className="section">
        <div className="container split" style={{ alignItems: "start" }}>
          <div className="prose">
            {about.body.split(/\n\s*\n/).map((para) => <p key={para.slice(0, 24)} style={{ fontSize: "var(--text-lg)" }}>{para}</p>)}
          </div>
          <div className="stack">
            <div className="card">
              <h3>Markets we serve</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 12 }}>
                {["Asia", "Middle East", "Europe", "North America", "South America", "Australia & New Zealand"].map((m) => <span key={m} className="badge badge-blue">{m}</span>)}
              </div>
            </div>
            <div className="card">
              <h3>What we stand by</h3>
              <ul className="checks" style={{ marginTop: 12 }}>
                <li>Every unit tested before it ships</li>
                <li>Quality reports with every order</li>
                <li>A committed 10–15 day transit window</li>
                <li>Clear condition grading, stated up front</li>
              </ul>
            </div>
            <div className="card">
              <h3>Registered office</h3>
              <p className="muted" style={{ marginTop: 8 }}>{SITE.legalName}<br />{addressLine}</p>
              <p style={{ margin: 0 }}><a href={`mailto:${SITE.email}`}>{SITE.email}</a> · <a href={`tel:${SITE.phoneE164}`}>{SITE.phoneDisplay}</a></p>
            </div>
          </div>
        </div>
      </section>
      <section className="section section-subtle">
        <div className="container">
          <div className="cta-band">
            <h2>Let’s talk about your next build</h2>
            <p>Send a requirement and we’ll come back with pricing, a test plan and a delivery window.</p>
            <div className="btn-row"><Link href="/get-quote" className="btn btn-accent btn-lg">Get a quote</Link><Link href="/contact" className="btn btn-on-dark btn-lg">Contact us</Link></div>
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
    </>
  );
}
