# RGlobalstack website

Production website for **RGlobalstack**: enterprise SSDs and pre-terminated fiber cables, tested in India and delivered worldwide in 10–15 days.

- **Framework:** Next.js 16 (App Router, React 19, TypeScript), server-rendered for SEO
- **Styling:** one design-system stylesheet, `src/app/globals.css` (no UI framework)
- **Admin panel:** `/control-centre` (product photos, footer and social links, SEO and About text, enquiries, password)
- **Forms:** Get a quote and Contact us are emailed to `contact@rglobalstack.com` over SMTP, with a copy kept in the admin panel
- **Hosting:** Docker on a Linux server, Caddy for automatic HTTPS (Let's Encrypt), deployed by GitHub Actions on every push to `main`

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
| `/control-centre` | Admin sign-in (not indexed) |

Every page has its own title, description, canonical URL, Open Graph and Twitter tags. Structured data (JSON-LD) covers Organization, WebSite, Product, FAQ and breadcrumbs.

Product content lives in `src/lib/catalog.ts`. Company details (address, phone, email) live in `src/lib/site.ts`.

## Admin panel

Open `https://rglobalstack.com/control-centre`.

- **Account:** `infraforai@rglobalstack.com`. No password is stored in this repository.
  - Either set `ADMIN_INITIAL_PASSWORD` (12+ characters, letters and numbers) before the first start,
  - or leave it empty and use **Forgot password**: a reset link is emailed to the admin address and works for **10 minutes**, once.
- **Product images:** upload a photo for each category and product line. Uploads are converted to WebP, resized to 1600 px max and stripped of camera metadata. Until a photo is uploaded, the site shows its built-in illustration.
- **Footer & social:** Instagram, LinkedIn and X icons can each be switched on with a link (all off at launch), plus the X handle and share image used in meta tags, the footer blurb, and which contact details show.
- **SEO & about text:** home title, title template, meta description, keywords, Google Search Console verification code, and the About page text.
- **Enquiries:** every form submission, newest first, with whether the email went out.

Sessions last 8 hours, cookies are HTTP-only and same-site, sign-in is rate limited, and a password change or reset signs out every other session.

Admin data (account, settings, enquiries, photos) is stored in `DATA_DIR` (a Docker volume in production). Back it up with:

```bash
docker run --rm -v rglobalstack_app-data:/data -v "$PWD":/backup busybox tar czf /backup/rg-data-$(date +%F).tgz -C /data .
```

## Local development

```bash
cp .env.example .env      # fill SESSION_SECRET at least
npm install
npm run dev               # http://localhost:3000
npm run typecheck
npm run build
```

Without SMTP settings, form submissions are still saved and the server logs that email is not configured.

## Deployment

The workflow `.github/workflows/deploy.yml` builds a Docker image, pushes it to GitHub Container Registry, then connects to the server over SSH and restarts the app with Docker Compose. Caddy (in `deploy/`) requests and renews the HTTPS certificate automatically.

### 1. Server

Any Ubuntu 22.04/24.04 VPS with 1 vCPU, 1–2 GB RAM and a public IPv4 address is enough (for example DigitalOcean, Hetzner, AWS Lightsail or Linode).

```bash
sudo bash deploy/server-setup.sh
```

This installs Docker, creates a `deploy` user and `/opt/rglobalstack`, opens ports 22, 80 and 443, and prints the server's IP.

Create an SSH key pair for GitHub Actions (on your computer), add the **public** key to `/home/deploy/.ssh/authorized_keys` on the server, and keep the **private** key for the next step:

```bash
ssh-keygen -t ed25519 -f rg_deploy -C "github-actions-deploy" -N ""
```

### 2. GitHub secrets

In the repository, open **Settings > Secrets and variables > Actions** and add:

| Secret | Value |
| --- | --- |
| `VPS_HOST` | Server IP address |
| `VPS_USER` | `deploy` |
| `VPS_SSH_KEY` | Contents of the private key file `rg_deploy` |
| `VPS_PORT` | Optional, defaults to 22 |
| `SESSION_SECRET` | Output of `openssl rand -base64 48` |
| `ADMIN_INITIAL_PASSWORD` | Optional first admin password (or use Forgot password) |
| `SMTP_HOST` | e.g. `smtp.zoho.in` or `smtp.gmail.com` |
| `SMTP_PORT` | `465` |
| `SMTP_SECURE` | `true` |
| `SMTP_USER` | `contact@rglobalstack.com` |
| `SMTP_PASS` | That mailbox's SMTP or app password |
| `MAIL_TO` | Optional, defaults to `contact@rglobalstack.com` |
| `MAIL_FROM` | Optional, defaults to `RGlobalstack Website <contact@rglobalstack.com>` |

Optionally add a repository **variable** `SITE_DOMAIN` (defaults to `rglobalstack.com`).

Until `VPS_HOST` is set, pushes build the image but skip the deploy step.

### 3. DNS

At the domain registrar, set:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | server IPv4 address |
| A | `www` | server IPv4 address (or CNAME `www` to `rglobalstack.com`) |

Remove any other A/AAAA records for `@` and `www` (such as the registrar's parking page). Keep MX, SPF, DKIM and other mail records as they are.

Once DNS points at the server, the next deploy (or a re-run of the workflow) gets the certificate within a minute. `www` redirects to the main domain, and HTTP redirects to HTTPS.

### 4. Email

The mailbox `contact@rglobalstack.com` (and `infraforai@rglobalstack.com` for password resets, which can be an alias) needs to exist with an email provider such as Zoho Mail or Google Workspace, with the provider's MX, SPF and DKIM records added at the registrar so form emails aren't marked as spam.

## Design system

`design-system/index.html` is a single self-contained file documenting the Chip Badge logo, colours, type, spacing, components, imagery and voice. Rebuild it after changing `globals.css`:

```bash
npm run design-system
```

## Images and media

The site ships with original vector illustrations (`src/components/Art.tsx`) drawn for this project, so it needs no third-party image licences and loads fast. Real product photos can be added from the admin panel at any time. If stock photos are used, take them only from sources whose licence allows free commercial use without attribution (for example Unsplash or Pexels) and keep a note of each source.

Fonts: Inter (SIL Open Font License), self-hosted through `@fontsource-variable/inter`.
