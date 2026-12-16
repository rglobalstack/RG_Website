"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/control-centre/dashboard", label: "Overview" },
  { href: "/control-centre/products", label: "Product images" },
  { href: "/control-centre/footer", label: "Footer & social" },
  { href: "/control-centre/seo", label: "SEO & about text" },
  { href: "/control-centre/enquiries", label: "Enquiries" },
  { href: "/control-centre/account", label: "Account" },
];

export default function AdminNav() {
  const path = usePathname();
  return (
    <nav aria-label="Control centre">
      {LINKS.map((l) => <Link key={l.href} href={l.href} aria-current={path === l.href ? "page" : undefined}>{l.label}</Link>)}
      <Link href="/" target="_blank">View site ↗</Link>
    </nav>
  );
}
