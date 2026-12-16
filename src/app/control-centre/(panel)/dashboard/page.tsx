import Link from "next/link";
import { read } from "@/lib/store";
import { mailConfigured } from "@/lib/mail";
import { IMAGE_SLOTS } from "@/lib/admin-keys";

export default async function Dashboard() {
  const db = await read();
  const uploaded = IMAGE_SLOTS.filter((s) => db.media[s.key]?.image).length;
  const socialOn = Object.values(db.settings.footer.social).filter((s) => s.enabled).length;
  const recent = db.enquiries.slice(0, 5);
  return (
    <>
      <h1>Overview</h1>
      {!mailConfigured() && (
        <div className="alert alert-warning" style={{ marginBottom: 24 }}>
          Email sending isn’t set up on the server yet, so form enquiries are only saved here. Add the SMTP settings to the server’s environment file to have them emailed to contact@rglobalstack.com.
        </div>
      )}
      <div className="stats" style={{ marginBottom: 32 }}>
        <div className="stat"><div className="value">{db.enquiries.filter((e) => e.kind === "quote").length}</div><div className="label">Quote requests</div></div>
        <div className="stat"><div className="value">{db.enquiries.filter((e) => e.kind === "contact").length}</div><div className="label">Contact messages</div></div>
        <div className="stat"><div className="value">{uploaded}<small>/{IMAGE_SLOTS.length}</small></div><div className="label">Product photos uploaded</div></div>
        <div className="stat"><div className="value">{socialOn}<small>/3</small></div><div className="label">Social links on</div></div>
      </div>
      <div className="card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <h3 style={{ margin: 0 }}>Latest enquiries</h3>
          <Link href="/control-centre/enquiries" className="link-arrow">All enquiries</Link>
        </div>
        {recent.length === 0 ? <p className="muted">No enquiries yet.</p> : (
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>When</th><th>Type</th><th>From</th><th>Emailed</th></tr></thead>
              <tbody>
                {recent.map((e) => (
                  <tr key={e.id}>
                    <td>{new Date(e.createdAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}</td>
                    <td>{e.kind === "quote" ? "Quote" : "Contact"}</td>
                    <td>{e.data.Name} {e.data.Company && e.data.Company !== "—" ? `· ${e.data.Company}` : ""}</td>
                    <td>{e.emailed ? <span className="badge badge-green">Yes</span> : <span className="badge badge-amber">No</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
