"use client";

import { useEffect, useRef, useState } from "react";
import { FORMS, FORM_ENDPOINT, MIN_FILL_MS, looksLikeSpam, toPayload, type FormKind } from "@/lib/forms";
import { SITE } from "@/lib/site";

type Status = { kind: "idle" | "sending" | "ok" | "error"; message?: string; detail?: string; fieldErrors?: Record<string, string> };

/** How long to wait for the form service before giving up, so the button never stays on "Sending…". */
const SEND_TIMEOUT_MS = 20000;

/** Add ?debug=1 to the page address to see the form service's own reply under an error. */
const debugOn = () => typeof window !== "undefined" && new URLSearchParams(window.location.search).has("debug");

/** Checks the form in the browser, then sends it to the form service, which emails it to us. */
export function useEnquiry(kind: FormKind) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const shownAt = useRef(0);
  useEffect(() => { shownAt.current = Date.now(); }, []);

  /** Clear a field's error as soon as the visitor edits it; errors only appear after Send. */
  function onInput(e: React.FormEvent<HTMLFormElement>) {
    const name = (e.target as HTMLInputElement).name;
    setStatus((s) => {
      if (!s.fieldErrors?.[name]) return s;
      const fieldErrors = { ...s.fieldErrors };
      delete fieldErrors[name];
      return { ...s, fieldErrors };
    });
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data: Record<string, string> = {};
    new FormData(form).forEach((v, k) => { if (typeof v === "string") data[k] = v; });

    // Invisible bot check: a hidden field people never see. Pretend it worked.
    if (data.website) {
      form.reset();
      setStatus({ kind: "ok", message: "Thank you. We have received your message." });
      return;
    }
    delete data.website;
    const def = FORMS[kind];
    const parsed = def.schema.safeParse(data);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const k = String(issue.path[0] ?? "form");
        if (!fieldErrors[k]) fieldErrors[k] = issue.message;
      }
      setStatus({ kind: "error", message: "Please check the highlighted fields.", fieldErrors });
      const first = form.querySelector<HTMLElement>(`[name="${Object.keys(fieldErrors)[0]}"]`);
      first?.focus();
      return;
    }
    // A valid form sent faster than a person could fill it is a bot: pretend it worked.
    if (!shownAt.current || Date.now() - shownAt.current < MIN_FILL_MS) {
      form.reset();
      setStatus({ kind: "ok", message: "Thank you. We have received your message." });
      return;
    }
    if (looksLikeSpam(data)) {
      setStatus({ kind: "error", message: `Please include no more than two web links, or email the details to ${SITE.email}.` });
      return;
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const built = def.build(parsed.data as any);
    setStatus({ kind: "sending" });
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), SEND_TIMEOUT_MS);
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(toPayload(built)),
        signal: ctrl.signal,
      });
      const raw = await res.text();
      let body: { success?: unknown; message?: unknown } = {};
      try { body = JSON.parse(raw); } catch { /* not JSON */ }
      const failed = !res.ok || body.success === false || body.success === "false";
      if (!failed) {
        form.reset();
        setStatus({ kind: "ok", message: built.ack, detail: debugOn() ? `HTTP ${res.status}: ${String(body.message ?? "")} ${raw.slice(0, 300)}`.trim() : undefined });
      } else {
        setStatus({
          kind: "error",
          message: `We couldn't send your message just now. Please try again, or email us at ${SITE.email}.`,
          detail: debugOn() ? `HTTP ${res.status}: ${String(body.message ?? raw).slice(0, 400)}` : undefined,
        });
      }
    } catch (err) {
      const timedOut = err instanceof DOMException && err.name === "AbortError";
      setStatus({
        kind: "error",
        message: timedOut
          ? `Our form service is taking too long to answer. Please try again in a minute, or email us at ${SITE.email}.`
          : `We couldn't reach our form service. Check your connection, or email us at ${SITE.email}.`,
        detail: debugOn() ? String(err) : undefined,
      });
    } finally {
      clearTimeout(timer);
    }
  }
  return { status, onSubmit, onInput };
}

export function FieldError({ status, name }: { status: Status; name: string }) {
  const msg = status.fieldErrors?.[name];
  return msg ? <span className="error" id={`${name}-error`}>{msg}</span> : null;
}

export function FormResult({ status }: { status: Status }) {
  if (status.kind === "ok")
    return (
      <div className="alert alert-success" role="status">
        <div>
          {status.message}
          {status.detail && <small style={{ display: "block", marginTop: 6 }}>Form service reply: {status.detail}</small>}
        </div>
      </div>
    );
  if (status.kind === "error")
    return (
      <div className="alert alert-error" role="alert">
        <div>
          {status.message}
          {status.detail && <small style={{ display: "block", marginTop: 6 }}>Form service reply: {status.detail}</small>}
        </div>
      </div>
    );
  return null;
}

export function Honeypot() {
  return (
    <div className="hp-field" aria-hidden="true">
      <label htmlFor="website">Leave this field empty</label>
      <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}
