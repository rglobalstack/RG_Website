/**
 * Site content you can edit without code knowledge.
 *
 * This site is hosted on GitHub Pages, which only serves fixed pages, so there is
 * no admin panel. To change the footer, social links, SEO text, About copy or a
 * product photo, edit this file on github.com (pencil icon) and commit. GitHub
 * Actions rebuilds and publishes the site in a few minutes.
 *
 * Social icons: set `enabled: true` and paste the full profile URL.
 * Product photos: put a .webp or .jpg in public/products/ and add an entry to
 * MEDIA below, e.g.  "nvme-u2-u3-ssd": { image: "/products/nvme-u2.webp", alt: "Micron 7450 U.3 drive" },
 * Category photos use the key "category:enterprise-ssd" or "category:fiber-cables".
 */

export type SocialKey = "instagram" | "linkedin" | "x";

export interface SocialLink {
  enabled: boolean;
  url: string;
  label: string;
}

export interface Settings {
  about: {
    headline: string;
    body: string; // paragraphs separated by blank lines
    footerBlurb: string;
  };
  footer: {
    showAddress: boolean;
    showPhone: boolean;
    showEmail: boolean;
    copyrightName: string;
    social: Record<SocialKey, SocialLink>;
  };
  seo: {
    defaultTitle: string;
    titleTemplate: string;
    description: string;
    keywords: string;
    ogImage: string; // path or absolute URL
    twitterHandle: string; // e.g. @rglobalstack
    googleVerification: string;
  };
}

export interface ProductMedia {
  image?: string; // /media/xyz.webp
  alt?: string;
  updatedAt?: string;
}


export const SETTINGS: Settings = {
  about: {
    headline: "A registered Indian exporter of data centre hardware",
    body: [
      "RGlobalstack is a registered company based in Chennai, India. We source enterprise SSDs and build pre-terminated fiber assemblies for data centres, system integrators and IT resellers.",
      "We serve buyers across Asia, Europe, the Americas and Australia. Every order is tested before it ships and goes out with its quality reports and a committed transit window of 10 to 15 days, depending on the destination.",
      "Our name says what we do: we connect the stacks. Storage and connectivity are the two parts of a build that most often hold up a deployment, so we focus on getting them right and getting them there on time.",
    ].join("\n\n"),
    footerBlurb:
      "Enterprise SSDs and pre-terminated fiber assemblies, tested in India and delivered worldwide in 10 to 15 days.",
  },
  footer: {
    showAddress: true,
    showPhone: true,
    showEmail: true,
    copyrightName: "RGlobalstack",
    social: {
      instagram: { enabled: false, url: "", label: "RGlobalstack on Instagram" },
      linkedin: { enabled: false, url: "", label: "RGlobalstack on LinkedIn" },
      x: { enabled: false, url: "", label: "RGlobalstack on X" },
    },
  },
  seo: {
    defaultTitle: "RGlobalstack | Enterprise SSDs and pre-terminated fiber cables",
    titleTemplate: "%s | RGlobalstack",
    description:
      "Enterprise NVMe, SATA and SAS SSDs and custom pre-terminated fiber cables, tested with full QA reports and delivered from India to Asia, Europe, the Americas and Australia in 10 to 15 days.",
    keywords:
      "enterprise SSD supplier, NVMe U.2 SSD, data center SSD, pre-terminated fiber cable, MPO trunk cable, LC patch cord, data centre hardware exporter India",
    ogImage: "/og.png",
    twitterHandle: "",
    googleVerification: "",
  },
};

/** Product and category photos. Leave empty to use the built-in illustrations. */
export const MEDIA: Record<string, ProductMedia> = {};

export async function getSettings(): Promise<Settings> {
  return SETTINGS;
}

export async function getAllMedia(): Promise<Record<string, ProductMedia>> {
  return MEDIA;
}
