import Link from "next/link";
import { Routes } from "@/components/Art";
import { TRANSIT } from "@/lib/catalog";
import { JsonLd, breadcrumbJsonLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Transit assurance and international shipping",
  description:
    "RGlobalstack ships enterprise SSDs and fiber assemblies from Chennai, India with a committed 10 to 15 day door-to-door transit window, depending on the destination country.",
  path: "/shipping",
  keywords: ["international shipping SSD", "export from India", "transit time", "door to door delivery"],
});

export default function ShippingPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden>/</span><span>Transit assurance</span></nav>
          <h1>A delivery window you can plan around: 10 to 15 days</h1>
          <p>We commit a door-to-door transit window for your country on every quote, and keep you updated from dispatch to delivery.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <Routes />
          <div className="table-wrap" style={{ marginTop: 32 }}>
            <table className="table">
              <thead><tr><th>Region</th><th>Committed transit window</th><th>Example countries</th></tr></thead>
              <tbody>
                {TRANSIT.map((r) => (
                  <tr key={r.region}><td><strong>{r.region}</strong></td><td className="mono">{r.days} days</td><td>{r.countries}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="muted" style={{ fontSize: "var(--text-sm)", marginTop: 12 }}>
            Windows run from dispatch in Chennai to delivery at your address. The exact window for your country is written on your quote.
          </p>
        </div>
      </section>
      <section className="section section-subtle">
        <div className="container">
          <div className="section-head"><span className="eyebrow">What’s included</span><h2>How transit assurance works</h2></div>
          <div className="grid grid-3">
            <div className="card num-card"><span className="num">01</span><h3>Window on the quote</h3><p className="muted">We state the door-to-door window for your destination before you confirm the order.</p></div>
            <div className="card num-card"><span className="num">02</span><h3>Tracking from day one</h3><p className="muted">You get the tracking number, commercial invoice and packing list the day the shipment leaves.</p></div>
            <div className="card num-card"><span className="num">03</span><h3>Export-grade packing</h3><p className="muted">Anti-static, shock-absorbing packing for drives; coiled, capped and boxed assemblies for fiber.</p></div>
            <div className="card num-card"><span className="num">04</span><h3>Customs-ready documents</h3><p className="muted">HS codes and product descriptions prepared to help your broker clear the goods quickly.</p></div>
            <div className="card num-card"><span className="num">05</span><h3>Incoterms that suit you</h3><p className="muted">We can quote on the incoterm you prefer, such as DAP or DDP where available.</p></div>
            <div className="card num-card"><span className="num">06</span><h3>One point of contact</h3><p className="muted">Questions during transit go to the same team that prepared your quote.</p></div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="cta-band">
            <h2>Shipping somewhere not listed?</h2>
            <p>Tell us the destination and we’ll confirm the window and shipping options with your quote.</p>
            <div className="btn-row"><Link href="/get-quote" className="btn btn-accent btn-lg">Get a quote</Link><Link href="/contact" className="btn btn-on-dark btn-lg">Contact us</Link></div>
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Transit assurance", path: "/shipping" }])} />
    </>
  );
}
