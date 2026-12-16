// Fixed company facts. Editable copy (about text, footer, social links,
// meta tags) lives in the admin-managed settings store (see lib/store.ts).

export const SITE = {
  name: "RGlobalstack",
  legalName: "RGlobalstack",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://rglobalstack.com").replace(/\/$/, ""),
  tagline: "Data centre hardware",
  email: "contact@rglobalstack.com",
  phoneDisplay: "+91 90803 91844",
  phoneE164: "+919080391844",
  address: {
    street: "Plot 2, Gandhi Nagar, Keelkattalai",
    city: "Chennai",
    region: "Tamil Nadu",
    postalCode: "600117",
    country: "India",
    countryCode: "IN",
  },
  markets: ["Asia", "Europe", "the Americas", "Australia"],
} as const;

export const addressLine = `${SITE.address.street}, ${SITE.address.city} ${SITE.address.postalCode}, ${SITE.address.region}, ${SITE.address.country}`;

export const NAV = [
  { href: "/quality-assurance", label: "Quality reports" },
  { href: "/shipping", label: "Transit assurance" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
