import Link from "next/link";
import "./globals.css";

export default function NotFound() {
  return (
    <div className="admin-auth">
      <div className="card" style={{ textAlign: "center" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/mark.svg" alt="" width={56} height={56} style={{ margin: "0 auto 16px" }} />
        <h1 style={{ fontSize: "var(--text-3xl)" }}>Page not found</h1>
        <p className="muted">The page you’re looking for has moved or doesn’t exist.</p>
        <div className="btn-row" style={{ justifyContent: "center" }}>
          <Link href="/" className="btn">Go to the home page</Link>
          <Link href="/products" className="btn btn-secondary">Browse products</Link>
        </div>
      </div>
    </div>
  );
}
