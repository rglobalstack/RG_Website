"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { FieldError, FormResult, Honeypot, useEnquiry } from "./EnquiryForm";

type Opt = { value: string; label: string };

export default function QuoteForm({
  countries, products, defaultCategory, defaultProduct,
}: { countries: string[]; products: (Opt & { category: string })[]; defaultCategory?: string; defaultProduct?: string }) {
  const { status, onSubmit, onInput } = useEnquiry("quote");
  const formRef = useRef<HTMLFormElement>(null);

  // Pre-fill from links such as /get-quote/?product=nvme-u2-u3 (the site is static, so this runs in the browser).
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const sp = new URLSearchParams(window.location.search);
    const product = products.find((p) => p.value === sp.get("product"));
    const cat = product?.category || sp.get("category");
    if (product) { const sel = form.elements.namedItem("product") as HTMLSelectElement | null; if (sel) sel.value = product.value; }
    if (cat === "enterprise-ssd" || cat === "fiber-cables") {
      const radio = form.querySelector<HTMLInputElement>(`input[name="category"][value="${cat}"]`);
      if (radio) radio.checked = true;
    }
  }, [products]);
  const inv = (n: string) => (status.fieldErrors?.[n] ? { "aria-invalid": true as const, "aria-describedby": `${n}-error` } : {});

  return (
    <form ref={formRef} className="form" onSubmit={onSubmit} onInput={onInput} noValidate>
      <Honeypot />
      <fieldset style={{ border: 0, padding: 0, margin: 0 }} className="form">
        <legend className="label" style={{ marginBottom: 8 }}>What do you need?<span className="req" style={{ color: "var(--color-danger)" }}>*</span></legend>
        <div className="segmented" role="radiogroup">
          {[
            { v: "enterprise-ssd", l: "Enterprise SSDs" },
            { v: "fiber-cables", l: "Fiber cables" },
            { v: "both", l: "Both" },
          ].map((o) => (
            <label key={o.v}>
              <input type="radio" name="category" value={o.v} defaultChecked={(defaultCategory || "enterprise-ssd") === o.v} required />
              <span>{o.l}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="form-row">
        <div className="field">
          <label htmlFor="product">Product line</label>
          <select id="product" name="product" className="select" defaultValue={defaultProduct || ""}>
            <option value="">Not sure / multiple</option>
            {products.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="quantity">Quantity<span className="req">*</span></label>
          <input id="quantity" name="quantity" className="input" required maxLength={80} placeholder="e.g. 48 drives or 120 cables" {...inv("quantity")} />
          <FieldError status={status} name="quantity" />
        </div>
      </div>

      <div className="field">
        <label htmlFor="details">Models or specifications<span className="req">*</span></label>
        <textarea id="details" name="details" className="textarea" required maxLength={4000}
          placeholder={"e.g. 7.68 TB NVMe U.2 PCIe Gen4, read-intensive\nor MPO-12 OM4 trunk, Type B, female-female, 15 m, LSZH"} {...inv("details")} />
        <span className="hint">Paste a bill of materials if you have one. Part numbers welcome.</span>
        <FieldError status={status} name="details" />
      </div>

      <div className="form-row">
        <div className="field">
          <label htmlFor="name">Your name<span className="req">*</span></label>
          <input id="name" name="name" className="input" required maxLength={120} autoComplete="name" placeholder="e.g. Priya Sharma" {...inv("name")} />
          <FieldError status={status} name="name" />
        </div>
        <div className="field">
          <label htmlFor="company">Company<span className="req">*</span></label>
          <input id="company" name="company" className="input" required maxLength={160} autoComplete="organization" placeholder="e.g. Northwind Data Centres" {...inv("company")} />
          <FieldError status={status} name="company" />
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="email">Work email<span className="req">*</span></label>
          <input id="email" name="email" type="email" className="input" required maxLength={200} autoComplete="email" placeholder="e.g. priya@yourcompany.com" {...inv("email")} />
          <FieldError status={status} name="email" />
        </div>
        <div className="field">
          <label htmlFor="phone">Phone or WhatsApp</label>
          <input id="phone" name="phone" type="tel" className="input" maxLength={40} autoComplete="tel" placeholder="e.g. +44 20 7946 0000" {...inv("phone")} />
          <FieldError status={status} name="phone" />
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="country">Delivery country<span className="req">*</span></label>
          <select id="country" name="country" className="select" required defaultValue="" {...inv("country")}>
            <option value="" disabled>Select a country</option>
            {countries.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <FieldError status={status} name="country" />
        </div>
        <div className="field">
          <label htmlFor="requiredBy">Needed by</label>
          <input id="requiredBy" name="requiredBy" type="date" className="input" />
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="incoterm">Preferred shipping terms</label>
          <select id="incoterm" name="incoterm" className="select" defaultValue="Not sure">
            {["Not sure", "DAP (delivered, duties paid by buyer)", "DDP (delivered, duties paid)", "EXW", "FCA", "CIF"].map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div className="field" style={{ alignContent: "end" }}>
          <label className="check"><input type="checkbox" name="sampleReport" value="yes" /> Send me a sample test report with the quote</label>
        </div>
      </div>
      <label className="check">
        <input type="checkbox" name="consent" value="yes" required {...inv("consent")} />
        <span>I agree that RGlobalstack may use these details to reply to my request, as described in the <Link href="/privacy-policy">privacy policy</Link>.</span>
      </label>
      <FieldError status={status} name="consent" />
      <FormResult status={status} />
      <div>
        <button type="submit" className="btn btn-lg" disabled={status.kind === "sending"}>
          {status.kind === "sending" ? "Sending…" : "Request my quote"}
        </button>
      </div>
    </form>
  );
}
