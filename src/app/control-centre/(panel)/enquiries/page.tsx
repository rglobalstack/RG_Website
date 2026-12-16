import { read } from "@/lib/store";

export default async function Enquiries() {
  const { enquiries } = await read();
  return (
    <>
      <h1>Enquiries</h1>
      <p className="muted">A copy of every form submission, newest first (last 1,000). Each one is also emailed to contact@rglobalstack.com when email is set up.</p>
      {enquiries.length === 0 && <div className="card"><p className="muted" style={{ margin: 0 }}>No enquiries yet.</p></div>}
      <div className="stack">
        {enquiries.map((e) => (
          <details key={e.id} className="card" style={{ padding: "16px 20px" }}>
            <summary style={{ cursor: "pointer", display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
              <span className={`badge ${e.kind === "quote" ? "badge-blue" : "badge-outline"}`}>{e.kind === "quote" ? "Quote" : "Contact"}</span>
              <strong>{e.data.Name}</strong>
              <span className="muted">{e.data.Company && e.data.Company !== "—" ? e.data.Company : e.data.Email}</span>
              <span className="muted" style={{ marginLeft: "auto", fontSize: "var(--text-xs)" }}>{new Date(e.createdAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST</span>
              {!e.emailed && <span className="badge badge-amber">Not emailed</span>}
            </summary>
            <div className="table-wrap" style={{ marginTop: 12 }}>
              <table className="table spec-table"><tbody>
                {Object.entries(e.data).map(([k, v]) => <tr key={k}><th>{k}</th><td style={{ whiteSpace: "pre-wrap" }}>{v}</td></tr>)}
              </tbody></table>
            </div>
          </details>
        ))}
      </div>
    </>
  );
}
