import Link from "next/link";
import type { Metadata } from "next";
import { Circuit, Routes } from "@/components/Art";
import ProductImage from "@/components/ProductImage";
import { IconBox, IconDoc, IconGlobe, IconReport, IconRuler, IconServer, IconShield, IconTruck } from "@/components/Icons";
import { CATEGORIES, FAQ, PRODUCTS, TRANSIT, productPath } from "@/lib/catalog";
import { getAllMedia } from "@/lib/content";
import { JsonLd } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: SITE.url },
};

const WHY = [
  { icon: IconReport, title: "A report with every order", text: "SMART logs, erase certificates and fiber test results come with the shipment, tied to each serial number or assembly." },
  { icon: IconTruck, title: "Transit assurance, 10–15 days", text: "We commit a door-to-door window for your country on the quote, then share tracking and export documents the day it ships." },
  { icon: IconRuler, title: "Built to your bill of materials", text: "Fiber lengths, polarity and labels made to order. SSD batches matched by model, firmware and health." },
  { icon: IconDoc, title: "Export-ready paperwork", text: "Commercial invoice, packing list and HS codes prepared for smooth customs clearance at your end." },
];

const STEPS = [
  { t: "Send your requirement", d: "Models or specs, quantities and the destination country." },
  { t: "Get a priced quote", d: "Condition, test plan, transit window and payment terms, usually within one business day." },
  { t: "We test and pack", d: "Every drive and assembly is tested; reports are compiled before dispatch." },
  { t: "Ship and track", d: "Tracking and documents shared on dispatch; delivered in 10–15 days." },
];

const USES = [
  { icon: IconServer, t: "AI and GPU clusters", d: "Fast NVMe scratch and 400G/800G MPO fabrics." },
  { icon: IconGlobe, t: "Colocation and hyperscale", d: "Bulk drives and backbone trunks for new halls." },
  { icon: IconShield, t: "Enterprise IT", d: "Fleet top-ups, RAID rebuilds and cross-connects." },
  { icon: IconBox, t: "Integrators and resellers", d: "Reliable stock for your own customer builds." },
];

export default async function Home() {
  const media = await getAllMedia();
  const featured = [PRODUCTS[0], PRODUCTS[1], PRODUCTS[4], PRODUCTS[6]];

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const siteLd = { "@context": "https://schema.org", "@type": "WebSite", name: SITE.name, url: SITE.url };

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <Circuit className="circuit" />
        <div className="container split">
          <div>
            <span className="eyebrow">Data centre hardware, exported from India</span>
            <h1>
              Enterprise SSDs and pre-terminated fiber, <span className="hl">tested</span> and delivered in 10–15 days.
            </h1>
            <p className="lead">
              RGlobalstack supplies NVMe, SATA and SAS drives and custom fiber assemblies to data centres, integrators
              and resellers worldwide. Every order ships with its quality reports.
            </p>
            <div className="btn-row">
              <Link href="/get-quote" className="btn btn-lg btn-accent">Get a quote</Link>
              <Link href="/products" className="btn btn-lg btn-on-dark">Browse products</Link>
            </div>
            <div className="trust-row">
              <span>Test report with every order</span>
              <span>10–15 day transit window</span>
              <span>Quotes in one business day</span>
            </div>
          </div>

          <div className="pulse" aria-label="Example order status with test results">
            <div className="pulse-head">
              <strong>Example order · Frankfurt</strong>
              <span className="badge badge-dark"><span className="dot" style={{ color: "#36E08F" }} />In transit</span>
            </div>
            <div className="pulse-grid">
              <div className="pulse-tile"><div className="k">Drives tested</div><div className="v">48/48<small>pass</small></div></div>
              <div className="pulse-tile"><div className="k">Transit window</div><div className="v">12–14<small>days</small></div></div>
            </div>
            <div className="pulse-row"><span>SMART health check</span><span className="bar"><i style={{ width: "100%" }} /></span><span className="badge badge-green">Ready</span></div>
            <div className="pulse-row"><span>Data erase certificate</span><span className="bar"><i style={{ width: "100%" }} /></span><span className="badge badge-green">Ready</span></div>
            <div className="pulse-row"><span>MPO loss test · 24 links</span><span className="bar"><i style={{ width: "100%" }} /></span><span className="badge badge-green">Ready</span></div>
            <div className="pulse-row"><span>Export documents</span><span className="bar"><i style={{ width: "86%" }} /></span><span className="badge badge-blue">Shared</span></div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-sm section-subtle">
        <div className="container">
          <div className="stats">
            <div className="stat"><div className="value">10–15<small>days</small></div><div className="label">Door-to-door transit window</div></div>
            <div className="stat"><div className="value">100<small>%</small></div><div className="label">Units tested before dispatch</div></div>
            <div className="stat"><div className="value">4<small>regions</small></div><div className="label">Asia, Europe, the Americas, Australia</div></div>
            <div className="stat"><div className="value">1<small>day</small></div><div className="label">Typical quote turnaround</div></div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Shop by category</span>
            <h2>Two product lines, done properly</h2>
            <p>We focus on the parts that most often hold up a deployment: storage and connectivity.</p>
          </div>
          <div className="grid grid-2">
            {CATEGORIES.map((c) => (
              <Link key={c.slug} href={`/products/${c.slug}`} className="cat-card">
                <div className="cat-body">
                  <span className="eyebrow">{c.shortName}</span>
                  <h3 style={{ fontSize: "var(--text-2xl)", color: "#fff" }}>{c.name}</h3>
                  <p>{c.intro}</p>
                  <ul>{c.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                  <span className="btn btn-accent btn-sm">View {c.shortName}</span>
                </div>
                <div className="cat-art"><ProductImage item={c} media={media[`category:${c.slug}`]} /></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="section section-subtle">
        <div className="container">
          <div className="section-head" style={{ display: "flex", justifyContent: "space-between", alignItems: "end", maxWidth: "none", gap: 24, flexWrap: "wrap" }}>
            <div style={{ maxWidth: 640 }}>
              <span className="eyebrow">Popular lines</span>
              <h2 style={{ marginBottom: 0 }}>What buyers ask us for most</h2>
            </div>
            <Link href="/products" className="link-arrow">See all products</Link>
          </div>
          <div className="grid grid-4">
            {featured.map((p) => (
              <Link key={p.slug} href={productPath(p)} className="card card-hover product-card">
                <div className={`media${media[p.slug]?.image ? " photo" : ""}`}><ProductImage item={p} media={media[p.slug]} /></div>
                <div className="body">
                  <div className="meta">{p.tags.slice(0, 2).map((t) => <span key={t} className="badge badge-blue">{t}</span>)}</div>
                  <h3>{p.name}</h3>
                  <p>{p.short}</p>
                  <span className="link-arrow">View details</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Why RGlobalstack</span>
            <h2>Proof of quality, and a delivery date you can plan around</h2>
            <p>Buying hardware across borders usually means trusting a listing. We send the evidence instead.</p>
          </div>
          <div className="grid grid-4">
            {WHY.map((w, i) => (
              <div key={w.title} className="card num-card">
                <span className="num">0{i + 1}</span>
                <div className="icon-tile"><w.icon /></div>
                <h3>{w.title}</h3>
                <p className="muted">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality reports */}
      <section className="section section-dark">
        <div className="container split">
          <div>
            <span className="eyebrow">Quality assurance</span>
            <h2 style={{ color: "#fff" }}>The reports that ship with your order</h2>
            <p>Each report is tied to a serial number or assembly ID, so your receiving team can check every unit against it.</p>
            <div className="grid grid-2" style={{ marginTop: 24 }}>
              <div>
                <h4 style={{ color: "#fff" }}>Enterprise SSDs</h4>
                <ul className="checks">
                  <li>SMART health and life used</li>
                  <li>Full read and write verification</li>
                  <li>Firmware version record</li>
                  <li>NIST 800-88 erase certificate</li>
                </ul>
              </div>
              <div>
                <h4 style={{ color: "#fff" }}>Fiber assemblies</h4>
                <ul className="checks">
                  <li>Insertion and return loss</li>
                  <li>End-face inspection</li>
                  <li>Polarity verification</li>
                  <li>Length and label check</li>
                </ul>
              </div>
            </div>
            <Link href="/quality-assurance" className="btn btn-on-dark" style={{ marginTop: 8 }}>How we test</Link>
          </div>
          <div className="report" aria-label="Sample SSD test report">
            <div className="report-head"><strong>SSD test report</strong><span>RG-QA · sample</span></div>
            <div className="report-body">
              <div className="report-line"><span>Model</span><b>NVMe U.2 7.68 TB, PCIe 4.0</b></div>
              <div className="report-line"><span>Serial</span><b>S4XXNA0R1234</b></div>
              <div className="report-line"><span>Health remaining</span><b style={{ color: "var(--rg-green-600)" }}>98%</b></div>
              <div className="report-line"><span>Power-on hours</span><b>2,140</b></div>
              <div className="report-line"><span>Media errors</span><b>0</b></div>
              <div className="report-line"><span>Read / write verify</span><b style={{ color: "var(--rg-green-600)" }}>PASS</b></div>
              <div className="report-line"><span>Sanitisation</span><b>NIST 800-88 Purge</b></div>
            </div>
          </div>
        </div>
      </section>

      {/* Transit assurance */}
      <section className="section">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Transit assurance</span>
            <h2>From Chennai to your dock in 10–15 days</h2>
            <p>Your committed window is written on the quote, based on the destination country.</p>
          </div>
          <Routes className="routes" />
          <div className="grid grid-3" style={{ marginTop: 32 }}>
            {TRANSIT.slice(0, 5).map((r) => (
              <div key={r.region} className="card region">
                <span className="muted" style={{ fontWeight: 600, fontSize: "var(--text-sm)" }}>{r.region}</span>
                <span className="days">{r.days}<small>days</small></span>
                <span className="countries">{r.countries}</span>
              </div>
            ))}
            <div className="card region" style={{ background: "var(--rg-blue-50)", borderColor: "var(--rg-blue-200)" }}>
              <span className="muted" style={{ fontWeight: 600, fontSize: "var(--text-sm)" }}>Somewhere else?</span>
              <span style={{ fontWeight: 650 }}>Ask for a window to your country.</span>
              <Link href="/shipping" className="link-arrow">Shipping details</Link>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section section-subtle">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">How ordering works</span>
            <h2>Four steps from requirement to delivery</h2>
          </div>
          <div className="steps">
            {STEPS.map((s) => (
              <div key={s.t} className="step">
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Who we supply</span>
            <h2>Built for teams that run infrastructure</h2>
          </div>
          <div className="grid grid-4">
            {USES.map((u) => (
              <div key={u.t} className="card">
                <div className="icon-tile"><u.icon /></div>
                <h3>{u.t}</h3>
                <p className="muted">{u.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-subtle">
        <div className="container container-narrow">
          <div className="section-head center">
            <span className="eyebrow">FAQ</span>
            <h2>Questions buyers ask</h2>
          </div>
          <div className="faq">
            {FAQ.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <div>{f.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <div className="cta-band">
            <h2>Tell us what you need. We’ll quote with a test plan and a delivery window.</h2>
            <p>Send models, specs or a full bill of materials. We reply within one business day.</p>
            <div className="btn-row">
              <Link href="/get-quote" className="btn btn-lg btn-accent">Get a quote</Link>
              <Link href="/contact" className="btn btn-lg btn-on-dark">Contact us</Link>
            </div>
          </div>
        </div>
      </section>

      <JsonLd data={faqLd} />
      <JsonLd data={siteLd} />
    </>
  );
}
