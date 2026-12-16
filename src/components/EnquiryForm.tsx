"use client";

import { useState } from "react";

type Status = { kind: "idle" | "sending" | "ok" | "error"; message?: string; fieldErrors?: Record<string, string> };

/** Posts the form as JSON to the given API route and shows the result inline. */
export function useEnquiry(endpoint: string) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data: Record<string, string> = {};
    new FormData(form).forEach((v, k) => { if (typeof v === "string") data[k] = v; });
    setStatus({ kind: "sending" });
    try {
      const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const body = await res.json().catch(() => ({}));
      if (res.ok) {
        form.reset();
        setStatus({ kind: "ok", message: body.message });
      } else {
        setStatus({ kind: "error", message: body.error || "Something went wrong. Please try again.", fieldErrors: body.fieldErrors });
      }
    } catch {
      setStatus({ kind: "error", message: "We couldn't reach the server. Check your connection and try again." });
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
