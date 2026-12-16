import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter/wght.css";
import "./globals.css";
import { getSettings } from "@/lib/store";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { seo, footer } = await getSettings();
  const enabledSocial = Object.values(footer.social).filter((s) => s.enabled && s.url).map((s) => s.url);
  return {
    metadataBase: new URL(SITE.url),
    title: { default: seo.defaultTitle, template: seo.titleTemplate },
    description: seo.description,
    keywords: seo.keywords.split(",").map((k) => k.trim()).filter(Boolean),
    applicationName: SITE.name,
    authors: [{ name: SITE.name, url: SITE.url }],
    alternates: { canonical: SITE.url },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: "en_US",
      url: SITE.url,
      title: seo.defaultTitle,
      description: seo.description,
      images: [{ url: seo.ogImage || "/og.png", width: 1200, height: 630, alt: SITE.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.defaultTitle,
      description: seo.description,
      images: [seo.ogImage || "/og.png"],
      ...(seo.twitterHandle ? { site: seo.twitterHandle, creator: seo.twitterHandle } : {}),
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
    ...(seo.googleVerification ? { verification: { google: seo.googleVerification } } : {}),
    other: enabledSocial.length ? { "og:see_also": enabledSocial } : {},
    icons: { icon: "/icon.svg", apple: "/apple-icon.png" },
    formatDetection: { telephone: true, email: true, address: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#0b1530",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
