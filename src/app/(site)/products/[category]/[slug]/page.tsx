import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProductImage from "@/components/ProductImage";
import { PRODUCTS, TRANSIT, getCategory, getProduct, productPath, productsIn } from "@/lib/catalog";
import { getAllMedia } from "@/lib/content";
import { JsonLd, breadcrumbJsonLd, pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

type Params = Promise<{ category: string; slug: string }>;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ category: p.category, slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { category, slug } = await params;
  const p = getProduct(category, slug);
  if (!p) return {};
  const media = await getAllMedia();
  return pageMeta({ title: p.name, description: p.short, path: productPath(p), keywords: p.keywords, image: media[p.slug]?.image });
}

export default async function ProductPage({ params }: { params: Params }) {
  const { category, slug } = await params;
  const p = getProduct(category, slug);
  const c = getCategory(category);
  if (!p || !c) notFound();
  const media = await getAllMedia();
  const m = media[p.slug];
  const related = productsIn(c.slug).filter((x) => x.slug !== p.slug).slice(0, 3);

  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description.join(" "),
    category: c.name,
    brand: { "@type": "Brand", name: SITE.name },
    image: m?.image ? `${SITE.url}${m.image}` : `${SITE.url}/og.png`,
    url: `${SITE.url}${productPath(p)}`,
    additionalProperty: p.specs.map(([name, value]) => ({ "@type": "PropertyValue", name, value })),
  };

  return (
    <>
      <section className="page-hero" style={{ paddingBottom: 0 }}>
        <div className="container" style={{ paddingBottom: 40 }}>
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden>/</span><Link href="/products">Products</Link><span aria-hidden>/</span>
            <Link href={`/products/${c.slug}`}>{c.shortName}</Link><span aria-hidden>/</span><span>{p.name}</span>
          </nav>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 48 }}>
        <div className="container pd-grid">
          <div className={`pd-media${m?.image ? " photo" : ""}`}><ProductImage item={p} media={m} priority /></div>
          <div>
            <div className="meta" style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
              {p.tags.map((t) => <span key={t} className="badge badge-blue">{t}</span>)}
            </div>
            <h1 style={{ fontSize: "var(--text-4xl)" }}>{p.name}</h1>
            {p.description.map((d) => <p key={d.slice(0, 20)} className="muted" style={{ fontSize: "var(--text-lg)" }}>{d}</p>)}
            <dl className="kv">{p.keyFacts.map((k) => (<div key={k.label}><dt>{k.label}</dt><dd>{k.value}</dd></div>))}</dl>
            <div className="btn-row" style={{ marginBottom: 28 }}>
              <Link href={`/get-quote?product=${p.slug}`} className="btn btn-lg">Request a quote</Link>
              <Link href="/contact" className="btn btn-lg btn-secondary">Ask a question</Link>
            </div>
            <div className="alert alert-info" style={{ marginBottom: 28 }}>
              <span>Delivered in a committed 10–15 day window, depending on your country. Typical: Asia and the Middle East {TRANSIT[0].days} days, Europe {TRANSIT[2].days}, North America and Australia {TRANSIT[3].days}.</span>
            </div>

            <h2 style={{ fontSize: "var(--text-2xl)" }}>Highlights</h2>
            <ul className="checks">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>

            <h2 style={{ fontSize: "var(--text-2xl)", marginTop: 32 }}>Specifications</h2>
            <div className="table-wrap">
              <table className="table spec-table">
                <tbody>{p.specs.map(([k, v]) => (<tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>))}</tbody>
              </table>
            </div>
            <p className="muted" style={{ fontSize: "var(--text-xs)", marginTop: 8 }}>Exact models, figures and condition are confirmed on your quote.</p>

            <h2 style={{ fontSize: "var(--text-2xl)", marginTop: 32 }}>Reports included with this product</h2>
            <ul className="checks">{p.reports.map((r) => <li key={r}>{r}</li>)}</ul>

            <h2 style={{ fontSize: "var(--text-2xl)", marginTop: 32 }}>Typical applications</h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{p.applications.map((a) => <span key={a} className="badge badge-outline">{a}</span>)}</div>
          </div>
        </div>
      </section>
      {related.length > 0 && (
        <section className="section section-subtle">
          <div className="container">
            <div className="section-head"><span className="eyebrow">Related</span><h2>More {c.shortName === "Fiber cables" ? "fiber cables" : c.shortName}</h2></div>
            <div className="grid grid-3">
              {related.map((r) => (
                <Link key={r.slug} href={productPath(r)} className="card card-hover product-card">
                  <div className={`media${media[r.slug]?.image ? " photo" : ""}`}><ProductImage item={r} media={media[r.slug]} /></div>
                  <div className="body"><h3>{r.name}</h3><p>{r.short}</p><span className="link-arrow">View details</span></div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      <JsonLd data={productLd} />
      <JsonLd data={breadcrumbJsonLd([
        { name: "Home", path: "/" }, { name: "Products", path: "/products" },
        { name: c.name, path: `/products/${c.slug}` }, { name: p.name, path: productPath(p) },
      ])} />
    </>
  );
}
