import Link from "next/link";
import { tokenIsValid, MIN_PASSWORD } from "@/lib/auth";
import { resetAction } from "@/lib/admin-actions";
import { ActionForm, Submit } from "@/components/admin/ActionForm";

export default async function ResetPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const token = (await searchParams).token || "";
  const valid = token ? await tokenIsValid(token) : false;
  return (
    <div className="admin-auth">
      <div className="card">
        <h1 style={{ fontSize: "var(--text-2xl)", marginBottom: 6 }}>Choose a new password</h1>
        {!valid ? (
          <>
            <div className="alert alert-error" style={{ margin: "12px 0" }}>This link has expired or was already used. Reset links work for 10 minutes.</div>
            <Link href="/control-centre/forgot-password" className="btn btn-block">Send a new link</Link>
          </>
        ) : (
          <ActionForm action={resetAction}>
            <input type="hidden" name="token" value={token} />
            <div className="field">
              <label htmlFor="password">New password</label>
              <input id="password" name="password" type="password" className="input" required minLength={MIN_PASSWORD} autoComplete="new-password" />
              <span className="hint">At least {MIN_PASSWORD} characters, with letters and numbers.</span>
            </div>
            <div className="field">
              <label htmlFor="confirm">Confirm new password</label>
              <input id="confirm" name="confirm" type="password" className="input" required minLength={MIN_PASSWORD} autoComplete="new-password" />
            </div>
            <Submit className="btn btn-block">Save password</Submit>
          </ActionForm>
        )}
      </div>
    </div>
  );
}
