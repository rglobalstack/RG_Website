import { ActionForm, Submit } from "@/components/admin/ActionForm";
import { changePasswordAction } from "@/lib/admin-actions";
import { requireUser, MIN_PASSWORD } from "@/lib/auth";

export default async function Account() {
  const user = await requireUser();
  return (
    <>
      <h1>Account</h1>
      <div className="card" style={{ maxWidth: 520 }}>
        <h3>Change password</h3>
        <p className="muted" style={{ fontSize: "var(--text-sm)" }}>Signed in as {user.email}. Changing the password signs out every other session.</p>
        <ActionForm action={changePasswordAction}>
          <div className="field"><label htmlFor="current">Current password</label><input id="current" name="current" type="password" className="input" required autoComplete="current-password" /></div>
          <div className="field"><label htmlFor="next">New password</label><input id="next" name="next" type="password" className="input" required minLength={MIN_PASSWORD} autoComplete="new-password" /><span className="hint">At least {MIN_PASSWORD} characters, with letters and numbers.</span></div>
          <div className="field"><label htmlFor="confirm">Confirm new password</label><input id="confirm" name="confirm" type="password" className="input" required minLength={MIN_PASSWORD} autoComplete="new-password" /></div>
          <div><Submit>Change password</Submit></div>
        </ActionForm>
      </div>
    </>
  );
}
