import Link from "next/link";
import { forgotAction } from "@/lib/admin-actions";
import { ActionForm, Submit } from "@/components/admin/ActionForm";

export default function ForgotPage() {
  return (
    <div className="admin-auth">
      <div className="card">
        <h1 style={{ fontSize: "var(--text-2xl)", marginBottom: 6 }}>Reset your password</h1>
        <p className="muted" style={{ fontSize: "var(--text-sm)" }}>Enter the admin email. We’ll send a link that works for 10 minutes.</p>
        <ActionForm action={forgotAction}>
          <div className="field">
            <label htmlFor="email">Admin email</label>
            <input id="email" name="email" type="email" className="input" required autoComplete="username" />
          </div>
          <Submit className="btn btn-block" pending="Sending…">Send reset link</Submit>
        </ActionForm>
        <p style={{ marginTop: 16, fontSize: "var(--text-sm)", textAlign: "center" }}><Link href="/control-centre">Back to sign in</Link></p>
      </div>
    </div>
  );
}
