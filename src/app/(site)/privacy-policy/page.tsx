import Link from "next/link";
import { SITE, addressLine } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Privacy policy", description: "How RGlobalstack collects, uses and protects the information you share through this website.", path: "/privacy-policy" });

export default function Privacy() {
  return (
    <>
      <section className="page-hero"><div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden>/</span><span>Privacy policy</span></nav>
        <h1>Privacy policy</h1><p>Last updated: 16 December 2026</p>
      </div></section>
      <section className="section"><div className="container prose">
        <p>This policy explains what information {SITE.name} (“we”, “us”) collects through {SITE.url}, why, and the choices you have.</p>
        <h2>Information we collect</h2>
        <ul>
          <li><strong>Enquiry details.</strong> When you use the quote or contact forms we collect your name, company, email, phone number, delivery country and the details of your request.</li>
          <li><strong>Technical data.</strong> Our website host (GitHub Pages) and our form service may record basic request data such as IP address and browser type for security and to prevent abuse. We do not use advertising or tracking cookies.</li>
        </ul>
        <h2>How we use it</h2>
        <ul>
          <li>To reply to your enquiry, prepare quotes and fulfil orders.</li>
          <li>To keep the website secure, including spam filtering.</li>
          <li>To meet legal, tax and export record-keeping obligations.</li>
        </ul>
        <p>We do not sell your information. We share it only with service providers who help us run the business (for example website hosting, the form service that delivers enquiries to our inbox, email hosting, couriers and customs brokers), and only as needed for that purpose.</p>
        <h2>Retention</h2>
        <p>Enquiries are kept for as long as needed to respond and for a reasonable period afterwards. Order records are kept for the period required by law.</p>
        <h2>Your rights</h2>
        <p>You can ask us to access, correct or delete the personal information we hold about you by emailing <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. Depending on where you live, you may have further rights under laws such as India’s Digital Personal Data Protection Act, 2023 or the EU/UK GDPR.</p>
        <h2>Contact</h2>
        <p>{SITE.legalName}, {addressLine}. Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
      </div></section>
    </>
  );
}
