"use client";

import { useEffect, useRef, useState } from "react";
import { FORMS, FORM_ENDPOINT, MIN_FILL_MS, looksLikeSpam, toPayload, type FormKind } from "@/lib/forms";
import { SITE } from "@/lib/site";

type Status = { kind: "idle" | "sending" | "ok" | "error"; message?: string; fieldErrors?: Record<string, string> };

/** Checks the form in the browser, then sends it to the form service, which emails it to us. */
export function useEnquiry(kind: FormKind) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const shownAt = useRef(0);
  useEffect(() => { shownAt.current = Date.now(); }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data: Record<string, string> = {};
    new FormData(form).forEach((v, k) => { if (typeof v === "string") data[k] = v; });

    // Invisible bot checks: a hidden field people never see, or a form sent
    // faster than a person could fill it. Pretend it worked.
    const tooFast = !shownAt.current || Date.now() - shownAt.current < MIN_FILL_MS;
    if (data.website || tooFast) {
      form.reset();
      setStatus({ kind: "ok", message: "Thank you. We have received your message." });
      return;
    }
    delete data.website;
    if (looksLikeSpam(data)) {
      setStatus({ kind: "error", message: `Please include no more than two web links, or email the details to ${SITE.email}.` });
      return;
    }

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
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const built = def.build(parsed.data as any);
    setStatus({ kind: "sending" });
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(toPayload(built)),
      });
      const body = await res.json().catch(() => ({}));
      const failed = !res.ok || body.success === false || body.success === "false";
      if (!failed) {
        form.reset();
        setStatus({ kind: "ok", message: built.ack });
      } else {
        setStatus({ kind: "error", message: `We couldn't send your message just now. Please try again, or email us at ${SITE.email}.` });
      }
    } catch {
      setStatus({ kind: "error", message: `We couldn't reach our form service. Check your connection, or email us at ${SITE.email}.` });
    }
  }
  return { status, onSubmit };
}

export function FieldError({ status, name }: { status: Status; name: string }) {
  const msg = status.fieldErrors?.[name];
  return msg ? <span className="error" id={`${name}-error`}>{msg}</span> : null;
}

export function FormResult({ status }: { status: Status }) {
  if (status.kind === "ok") return <div className="alert alert-success" role="status">{status.message}</div>;
  if (status.kind === "error") return <div className="alert alert-error" role="alert">{status.message}</div>;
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
