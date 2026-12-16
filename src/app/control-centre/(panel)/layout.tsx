import { requireUser } from "@/lib/auth";
import { logoutAction } from "@/lib/admin-actions";
import AdminNav from "@/components/admin/AdminNav";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  return (
    <div className="admin-shell">
      <aside className="admin-side">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/logo-dark.svg" alt="RGlobalstack" width={150} height={45} />
        <AdminNav />
        <div className="who">
          Signed in as<br /><strong style={{ color: "#fff" }}>{user.email}</strong>
          <form action={logoutAction} style={{ marginTop: 10 }}>
            <button className="btn btn-on-dark btn-sm" type="submit">Sign out</button>
          </form>
        </div>
      </aside>
      <main className="admin-main">{children}</main>
    </div>
  );
}
