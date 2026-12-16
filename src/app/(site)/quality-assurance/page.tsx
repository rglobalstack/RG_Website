import Link from "next/link";
import { IconCable, IconChip, IconDoc, IconShield } from "@/components/Icons";
import { JsonLd, breadcrumbJsonLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Quality assurance and test reports",
  description:
    "How RGlobalstack tests enterprise SSDs and pre-terminated fiber assemblies before export, and the QA and reliability reports that ship with every order.",
  path: "/quality-assurance",
  keywords: ["SSD test report", "SMART health report", "NIST 800-88 certificate", "fiber insertion loss report", "end-face inspection"],
});

const SSD_STEPS = [
  { t: "Identify and log", d: "Model, capacity, firmware and serial number are recorded and photographed on arrival." },
  { t: "Health check", d: "SMART and NVMe log pages are read: power-on hours, percentage used, spare capacity, media and integrity errors. Drives outside the grade are rejected." },
  { t: "Full verification", d: "A full-surface write and read verification pass confirms every block before the drive is graded." },
  { t: "Sanitise", d: "Pre-owned drives are purged using the method in NIST SP 800-88 (cryptographic or block erase), and a certificate is issued per serial." },
  { t: "Pack and seal", d: "Anti-static bag, foam tray and export carton, labelled to match the report." },
];
const FIBER_STEPS = [
  { t: "Build to spec", d: "Fibre type, connector, polarity, length and labels are checked against your order sheet before termination." },
  { t: "Inspect end faces", d: "Every ferrule is inspected and cleaned against IEC 61300-3-35 pass criteria." },
  { t: "Measure loss", d: "Insertion loss and return loss are measured per fibre, per connector, and recorded against the assembly ID." },
  { t: "Verify polarity", d: "Polarity is confirmed against the ordered method (Type A, B or C)." },
  { t: "Final check and pack", d: "Length, labels and dust caps are checked; assemblies are coiled and boxed to protect connectors." },
];

export default function QualityPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden>/</span><span>Quality reports</span></nav>
          <h1>Every unit tested. Every result in writing.</h1>
          <p>Our quality assurance and reliability reports travel with your shipment, so your team can verify each drive and cable on arrival.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid-4">
            {[
              { I: IconChip, t: "Per-serial SSD reports", d: "Health, verification and firmware for every drive." },
              { I: IconShield, t: "Erase certificates", d: "NIST SP 800-88 purge record for pre-owned drives." },
              { I: IconCable, t: "Fiber loss results", d: "Insertion and return loss for every connector." },
              { I: IconDoc, t: "Shared before dispatch", d: "Reports are sent with the export documents." },
            ].map(({ I, t, d }) => (
              <div key={t} className="card"><div className="icon-tile"><I /></div><h3>{t}</h3><p className="muted">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-subtle">
        <div className="container split" style={{ alignItems: "start" }}>
          <div>
            <span className="eyebrow">Enterprise SSDs</span>
            <h2>How we test drives</h2>
            <div className="steps steps-vertical">
              {SSD_STEPS.map((s) => (<div key={s.t} className="step"><h3>{s.t}</h3><p>{s.d}</p></div>))}
            </div>
          </div>
          <div className="report" style={{ position: "sticky", top: 100 }}>
            <div className="report-head"><strong>What the SSD report contains</strong><span>per serial</span></div>
            <div className="report-body">
              <div className="report-line"><span>Identity</span><b>Model · capacity · serial · firmware</b></div>
              <div className="report-line"><span>Health</span><b>% used · spare · POH</b></div>
              <div className="report-line"><span>Errors</span><b>Media · CRC · integrity</b></div>
              <div className="report-line"><span>Verification</span><b>Full write/read PASS/FAIL</b></div>
              <div className="report-line"><span>Sanitisation</span><b>Method · date · operator</b></div>
              <div className="report-line"><span>Grade</span><b>New / A / B, stated on quote</b></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split" style={{ alignItems: "start" }}>
          <div className="report">
            <div className="report-head"><strong>What the fiber report contains</strong><span>per assembly</span></div>
            <div className="report-body">
              <div className="report-line"><span>Assembly</span><b>ID · type · length · labels</b></div>
              <div className="report-line"><span>Insertion loss</span><b>dB per fibre, per end</b></div>
              <div className="report-line"><span>Return loss</span><b>dB per connector</b></div>
              <div className="report-line"><span>End face</span><b>PASS per ferrule</b></div>
              <div className="report-line"><span>Polarity</span><b>Method A / B / C verified</b></div>
            </div>
          </div>
          <div>
            <span className="eyebrow">Pre-terminated fiber</span>
            <h2>How we test assemblies</h2>
            <div className="steps steps-vertical">
              {FIBER_STEPS.map((s) => (<div key={s.t} className="step"><h3>{s.t}</h3><p>{s.d}</p></div>))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-subtle">
        <div className="container">
          <div className="cta-band">
            <h2>Want to see a sample report before you order?</h2>
            <p>Ask for one with your quote and we’ll send a recent example for the product you’re buying.</p>
            <div className="btn-row"><Link href="/get-quote" className="btn btn-accent btn-lg">Get a quote</Link></div>
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Quality reports", path: "/quality-assurance" }])} />
    </>
  );
}
