# RGlobalstack website

Website for **RGlobalstack**: enterprise SSDs and pre-terminated fiber cables, tested in India and delivered worldwide in 10–15 days.

- **Framework:** Next.js 16 (App Router, React 19, TypeScript), exported as static HTML for SEO and speed
- **Styling:** one design-system stylesheet, `src/app/globals.css` (no UI framework)
- **Hosting:** GitHub Pages with a custom domain and free HTTPS, published by GitHub Actions on every push to `main`
- **Forms:** Get a quote and Contact us are checked in the browser and sent through [FormSubmit](https://formsubmit.co) to `contact@rglobalstack.com`
- **Editing content:** `src/lib/content.ts` (footer, social links, SEO text, About copy, product photos), edited on github.com

> A server version with an admin panel at `/control-centre`, SMTP email and password reset is kept on the `server-version` branch.

## Pages

| Path | Purpose |
| --- | --- |
| `/` | Home: hero, product lines, QA reports, transit windows, how ordering works, FAQ |
| `/products`, `/products/[category]`, `/products/[category]/[slug]` | Enterprise SSD and fiber cable catalogue (8 product lines) |
| `/quality-assurance` | What the SSD and fiber test reports contain |
| `/shipping` | Transit assurance: 10–15 day windows by destination |
| `/about`, `/contact`, `/get-quote` | Company, contact form, quote form |
| `/privacy-policy`, `/terms` | Legal pages |
| `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` | SEO and app metadata |

Every page has its own title, description, canonical URL, Open Graph and Twitter tags. Structured data (JSON-LD) covers Organization, WebSite, Product, FAQ and breadcrumbs.

Product content lives in `src/lib/catalog.ts`. Company details (address, phone, email) live in `src/lib/site.ts`.

## Editing content (no admin panel)

GitHub Pages only serves fixed files, so content changes are made in the code and published automatically:

1. Open `src/lib/content.ts` on github.com and click the pencil icon.
2. Change the text, or for a social icon set `enabled: true` and paste the profile URL.
3. Click **Commit changes**. The site rebuilds and is live a few minutes later (see the **Actions** tab).

**Product photos:** upload a `.webp` or `.jpg` (about 1600 px wide, under 300 KB) to `public/products/` with **Add file › Upload files**, then add a line to `MEDIA` in `src/lib/content.ts`, for example:

```ts
export const MEDIA: Record<string, ProductMedia> = {
  "nvme-u2-u3-ssd": { image: "/products/nvme-u2.webp", alt: "Micron 7450 U.3 enterprise SSD" },
};
```

Product keys are the `slug` values in `src/lib/catalog.ts`; category photos use `"category:enterprise-ssd"` or `"category:fiber-cables"`. Social media links start disabled, and only enabled links appear in the footer and in the page meta tags.

## Forms

Forms post to `https://formsubmit.co/ajax/contact@rglobalstack.com` by default. FormSubmit needs no sign-up:

1. Make sure the `contact@rglobalstack.com` mailbox exists and receives mail.
2. Send one test message from the live Contact page.
3. Open the activation email FormSubmit sends to that mailbox and confirm. Messages are delivered from then on.

If a form shows "We couldn't send your message", open the page with `?debug=1` added to the address (for example `/contact/?debug=1`) and send again. The form service's own reply then shows under the error, such as "This form needs Activation". Forms give up after 20 seconds if the service does not answer.

**Switching to Web3Forms:** create a free access key at web3forms.com for `contact@rglobalstack.com`, add it as a repository variable `WEB3FORMS_KEY` (Settings › Secrets and variables › Actions › Variables), and re-run the workflow. Both forms then send through Web3Forms with no other change.

**Spam protection (invisible to visitors):** a hidden honeypot field, a minimum fill time of 3 seconds, a limit of two web links per message, and FormSubmit's phrase blocklist (`_blacklist` in `src/lib/forms.ts`). A full captcha needs a form service that checks captcha tokens on its side, for example Web3Forms with hCaptcha.

After activation FormSubmit shows a private alias address. To keep the email address out of the page source, add it as a repository variable `FORM_ENDPOINT` (for example `https://formsubmit.co/ajax/<alias>`) and re-run the workflow. Any other service that accepts JSON posts (Formspree, Web3Forms, Getform) can be used the same way.

## Local development

```bash
npm ci
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
npx serve out      # preview the built site
```

## Deployment (GitHub Pages)

`.github/workflows/deploy.yml` type-checks, builds the static site and publishes `./out` to GitHub Pages.

One-time setup in the repository:

1. **Settings › Pages:** Source = **GitHub Actions**, Custom domain = `rglobalstack.com`.
2. After DNS is in place and the certificate is issued, tick **Enforce HTTPS**.

Optional repository variables (**Settings › Secrets and variables › Actions › Variables**): `SITE_URL` (defaults to `https://rglobalstack.com`) and `FORM_ENDPOINT`.

### DNS

At the domain registrar for `rglobalstack.com`, remove any parking or forwarding records for `@` and `www`, then add:

| Type | Name | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |
| CNAME | www | rglobalstack.github.io |

Values from GitHub's guide "Managing a custom domain for your GitHub Pages site". DNS can take up to 24 hours to spread, and the HTTPS certificate follows once it has.

### Email

The domain needs a mailbox for `contact@rglobalstack.com` (Zoho Mail or Google Workspace). Add the MX, SPF and DKIM records your mail provider gives you alongside the records above.

## Design system

`design-system/index.html` is a single self-contained file documenting the Chip Badge logo, colours, type, spacing, components, imagery and voice. Rebuild it after changing `globals.css`:

```bash
npm run design-system
```

## Images and media

The site ships with original vector illustrations (`src/components/Art.tsx`) drawn for this project, so it needs no third-party image licences and loads fast. If stock photos are used, take them only from sources whose licence allows free commercial use without attribution (for example Unsplash or Pexels) and keep a note of each source.

Fonts: Inter (SIL Open Font License), self-hosted through `@fontsource-variable/inter`.
