import Link from "next/link";
import { getSettings } from "@/lib/store";
import { CATEGORIES, PRODUCTS, productPath } from "@/lib/catalog";
import { SITE, addressLine } from "@/lib/site";
import { IconInstagram, IconLinkedIn, IconX } from "./Icons";

const SOCIAL_ICONS = { instagram: IconInstagram, linkedin: IconLinkedIn, x: IconX } as const;

export default async function Footer() {
  const s = await getSettings();
  const socials = (Object.keys(SOCIAL_ICONS) as (keyof typeof SOCIAL_ICONS)[])
    .map((k) => ({ key: k, ...s.footer.social[k] }))
    .filter((x) => x.enabled && /^https:\/\//.test(x.url));
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo-dark.svg" alt="RGlobalstack" width={146} height={44} loading="lazy" />
            <p>{s.about.footerBlurb}</p>
            {socials.length > 0 && (
              <div className="footer-social">
                {socials.map(({ key, url, label }) => {
                  const Icon = SOCIAL_ICONS[key];
                  return (
                    <a key={key} href={url} target="_blank" rel="noopener noreferrer me" aria-label={label} title={label}>
                      <Icon />
                    </a>
                  );
                })}
              </div>
            )}
          </div>
          {CATEGORIES.map((c) => (
            <div key={c.slug}>
              <h4><Link href={`/products/${c.slug}`} style={{ color: "#fff" }}>{c.shortName}</Link></h4>
              <ul>
                {PRODUCTS.filter((p) => p.category === c.slug).map((p) => (
                  <li key={p.slug}><Link href={productPath(p)}>{p.name.replace(/ enterprise SSDs| SSDs/, "")}</Link></li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link href="/about">About us</Link></li>
              <li><Link href="/quality-assurance">Quality reports</Link></li>
              <li><Link href="/shipping">Transit assurance</Link></li>
              <li><Link href="/get-quote">Get a quote</Link></li>
              <li><Link href="/contact">Contact us</Link></li>
            </ul>
          </div>
          <div>
            <h4>Get in touch</h4>
            <ul>
              {s.footer.showEmail && <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>}
              {s.footer.showPhone && <li><a href={`tel:${SITE.phoneE164}`}>{SITE.phoneDisplay}</a></li>}
              {s.footer.showAddress && <li><address style={{ fontStyle: "normal" }}>{addressLine}</address></li>}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {year} {s.footer.copyrightName}. All rights reserved.</span>
          <nav aria-label="Legal">
            <Link href="/privacy-policy">Privacy policy</Link>
            <Link href="/terms">Terms of sale</Link>
            <Link href="/sitemap.xml">Sitemap</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
