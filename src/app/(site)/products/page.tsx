import Link from "next/link";
import ProductImage from "@/components/ProductImage";
import { CATEGORIES, productPath, productsIn } from "@/lib/catalog";
import { getAllMedia } from "@/lib/content";
import { JsonLd, breadcrumbJsonLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Products: enterprise SSDs and pre-terminated fiber cables",
  description:
    "Browse enterprise NVMe, EDSFF, SATA and SAS SSDs and custom pre-terminated fiber assemblies: MPO trunks, LC patch cords, breakout harnesses and armoured trunks.",
  path: "/products",
  keywords: ["enterprise SSD", "fiber cable assemblies", "data centre hardware supplier"],
});

export default async function ProductsPage() {
  const media = await getAllMedia();
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden>/</span><span>Products</span></nav>
          <h1>Enterprise storage and fiber connectivity</h1>
          <p>Every product below is quoted with its condition, a test plan and a committed transit window to your country.</p>
        </div>
      </section>
      {CATEGORIES.map((c, idx) => (
        <section key={c.slug} className={`section${idx % 2 ? " section-subtle" : ""}`}>
          <div className="container">
            <div className="section-head" style={{ display: "flex", justifyContent: "space-between", alignItems: "end", maxWidth: "none", gap: 24, flexWrap: "wrap" }}>
              <div style={{ maxWidth: 680 }}>
                <span className="eyebrow">{c.shortName}</span>
                <h2>{c.name}</h2>
                <p>{c.intro}</p>
              </div>
              <Link href={`/products/${c.slug}`} className="link-arrow">All {c.shortName === "Fiber cables" ? "fiber cables" : c.shortName}</Link>
            </div>
            <div className="grid grid-4">
              {productsIn(c.slug).map((p) => (
                <Link key={p.slug} href={productPath(p)} className="card card-hover product-card">
                  <div className={`media${media[p.slug]?.image ? " photo" : ""}`}><ProductImage item={p} media={media[p.slug]} /></div>
                  <div className="body">
                    <div className="meta">{p.tags.slice(0, 3).map((t) => <span key={t} className="badge badge-blue">{t}</span>)}</div>
                    <h3>{p.name}</h3>
                    <p>{p.short}</p>
                    <span className="link-arrow">View details</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Products", path: "/products" }])} />
    </>
  );
}
