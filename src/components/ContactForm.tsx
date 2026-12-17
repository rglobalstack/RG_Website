"use client";

import Link from "next/link";
import { FieldError, FormResult, Honeypot, useEnquiry } from "./EnquiryForm";

export default function ContactForm() {
  const { status, onSubmit, onInput } = useEnquiry("contact");
  const inv = (n: string) => (status.fieldErrors?.[n] ? { "aria-invalid": true as const, "aria-describedby": `${n}-error` } : {});
  return (
    <form className="form" onSubmit={onSubmit} onInput={onInput} noValidate>
      <Honeypot />
      <div className="form-row">
        <div className="field">
          <label htmlFor="c-name">Your name<span className="req">*</span></label>
          <input id="c-name" name="name" className="input" required maxLength={120} autoComplete="name" placeholder="e.g. Priya Sharma" {...inv("name")} />
          <FieldError status={status} name="name" />
        </div>
        <div className="field">
          <label htmlFor="c-email">Email<span className="req">*</span></label>
          <input id="c-email" name="email" type="email" className="input" required maxLength={200} autoComplete="email" placeholder="e.g. priya@yourcompany.com" {...inv("email")} />
          <FieldError status={status} name="email" />
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="c-company">Company</label>
          <input id="c-company" name="company" className="input" maxLength={160} autoComplete="organization" placeholder="e.g. Northwind Data Centres" />
        </div>
        <div className="field">
          <label htmlFor="c-phone">Phone</label>
          <input id="c-phone" name="phone" type="tel" className="input" maxLength={40} autoComplete="tel" placeholder="e.g. +44 20 7946 0000" {...inv("phone")} />
          <FieldError status={status} name="phone" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="c-subject">Topic</label>
        <select id="c-subject" name="subject" className="select" defaultValue="General question">
          {["General question", "Existing order", "Becoming a reseller or partner", "Supplier enquiry", "Something else"].map((o) => <option key={o}>{o}</option>)}
        </select>
      </div>
      <div className="field">
        <label htmlFor="c-message">Message<span className="req">*</span></label>
        <textarea id="c-message" name="message" className="textarea" required maxLength={4000} placeholder="e.g. Do you ship to Germany, and can you share a sample test report for your NVMe drives?" {...inv("message")} />
        <FieldError status={status} name="message" />
      </div>
      <label className="check">
        <input type="checkbox" name="consent" value="yes" required {...inv("consent")} />
        <span>I agree that RGlobalstack may use these details to reply, as described in the <Link href="/privacy-policy">privacy policy</Link>.</span>
      </label>
      <FieldError status={status} name="consent" />
      <FormResult status={status} />
      <div>
        <button type="submit" className="btn btn-lg" disabled={status.kind === "sending"}>
          {status.kind === "sending" ? "Sending…" : "Send message"}
        </button>
      </div>
    </form>
  );
}
