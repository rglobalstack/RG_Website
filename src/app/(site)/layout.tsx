import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CATEGORIES, PRODUCTS, productPath } from "@/lib/catalog";
import { SITE } from "@/lib/site";
import { JsonLd, orgJsonLd } from "@/lib/seo";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const groups = CATEGORIES.map((c) => ({
    title: c.name,
    href: `/products/${c.slug}`,
    items: PRODUCTS.filter((p) => p.category === c.slug).map((p) => ({
      href: productPath(p),
      label: p.name,
      note: p.keyFacts[0] ? `${p.keyFacts[0].label}: ${p.keyFacts[0].value}` : "",
    })),
  }));
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="utility-bar">
        <div className="container">
          <div className="u-left">
            <span>Tested in India · Delivered in 10–15 days to Asia, Europe, the Americas and Australia</span>
          </div>
          <div className="u-right">
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={`tel:${SITE.phoneE164}`}>{SITE.phoneDisplay}</a>
          </div>
        </div>
      </div>
      <Header groups={groups} />
      <main id="main">{children}</main>
      <Footer />
      <JsonLd data={orgJsonLd()} />
    </>
  );
}
