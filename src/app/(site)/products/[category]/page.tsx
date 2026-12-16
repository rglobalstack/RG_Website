import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProductImage from "@/components/ProductImage";
import { CATEGORIES, getCategory, productPath, productsIn } from "@/lib/catalog";
import { getAllMedia } from "@/lib/content";
import { JsonLd, breadcrumbJsonLd, pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const c = getCategory((await params).category);
  if (!c) return {};
  return pageMeta({ title: c.name, description: c.intro, path: `/products/${c.slug}`, keywords: c.keywords });
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const c = getCategory((await params).category);
  if (!c) notFound();
  const media = await getAllMedia();
  const items = productsIn(c.slug);
  const listLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: c.name,
    itemListElement: items.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE.url}${productPath(p)}`, name: p.name })),
  };
  return (
    <>
      <section className="page-hero">
        <div className="container split">
          <div>
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span aria-hidden>/</span><Link href="/products">Products</Link><span aria-hidden>/</span><span>{c.shortName}</span>
            </nav>
            <h1>{c.headline}</h1>
            <p>{c.intro}</p>
            <div className="btn-row" style={{ marginTop: 28 }}>
              <Link href={`/get-quote?category=${c.slug}`} className="btn btn-accent btn-lg">Request a quote</Link>
              <Link href="/quality-assurance" className="btn btn-on-dark btn-lg">See our test reports</Link>
            </div>
          </div>
          <div style={{ maxWidth: 520, justifySelf: "center", width: "100%" }}><ProductImage item={c} media={media[`category:${c.slug}`]} priority /></div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="grid grid-2">
            {items.map((p) => (
              <Link key={p.slug} href={productPath(p)} className="card card-hover product-card">
                <div className={`media${media[p.slug]?.image ? " photo" : ""}`}><ProductImage item={p} media={media[p.slug]} /></div>
                <div className="body">
                  <div className="meta">{p.tags.map((t) => <span key={t} className="badge badge-blue">{t}</span>)}</div>
                  <h2 style={{ fontSize: "var(--text-xl)", marginBottom: 8 }}>{p.name}</h2>
                  <p>{p.short}</p>
                  <dl className="kv" style={{ marginTop: 0 }}>
                    {p.keyFacts.map((k) => (<div key={k.label}><dt>{k.label}</dt><dd>{k.value}</dd></div>))}
                  </dl>
                  <span className="link-arrow">Specifications and reports</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-subtle">
        <div className="container">
          <div className="cta-band">
            <h2>Need a mix of models or a full bill of materials?</h2>
            <p>Send it as it is. We’ll match each line, state the condition and quote a delivery window to your country.</p>
            <div className="btn-row"><Link href={`/get-quote?category=${c.slug}`} className="btn btn-accent btn-lg">Get a quote</Link></div>
          </div>
        </div>
      </section>
      <JsonLd data={listLd} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Products", path: "/products" }, { name: c.name, path: `/products/${c.slug}` }])} />
    </>
  );
}
