import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import { loginAction } from "@/lib/admin-actions";
import { ActionForm, Submit } from "@/components/admin/ActionForm";

export default async function LoginPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  if (await currentUser()) redirect("/control-centre/dashboard");
  const sp = await searchParams;
  return (
    <div className="admin-auth">
      <div className="card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/logo-light.svg" alt="RGlobalstack" width={160} height={48} style={{ marginBottom: 20 }} />
        <h1 style={{ fontSize: "var(--text-2xl)", marginBottom: 6 }}>Control centre</h1>
        <p className="muted" style={{ fontSize: "var(--text-sm)" }}>Sign in to manage product images, the footer and site settings.</p>
        {sp.reset && <div className="alert alert-success" style={{ marginBottom: 16 }}>Your password is set. Sign in with it now.</div>}
        {sp.changed && <div className="alert alert-success" style={{ marginBottom: 16 }}>Password changed. Sign in again.</div>}
        <ActionForm action={loginAction}>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" className="input" required autoComplete="username" />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input id="password" name="password" type="password" className="input" required autoComplete="current-password" />
          </div>
          <Submit className="btn btn-block" pending="Signing in…">Sign in</Submit>
        </ActionForm>
        <p style={{ marginTop: 16, fontSize: "var(--text-sm)", textAlign: "center" }}><Link href="/control-centre/forgot-password">Forgot password?</Link></p>
      </div>
    </div>
  );
}
