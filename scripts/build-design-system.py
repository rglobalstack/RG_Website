#!/usr/bin/env python3
"""Builds design-system/index.html: one self-contained file (fonts, logos and
CSS inlined) documenting the RGlobalstack "Chip Badge" design system.

Usage: python3 scripts/build-design-system.py [snapshot-dir]
The optional snapshot dir holds rendered HTML of the live pages (home.html,
products.html, get-quote.html) so component examples match the site exactly.
"""
import base64, html, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
css = (ROOT / "src/app/globals.css").read_text()
font = base64.b64encode((ROOT / "node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2").read_bytes()).decode()

def svg_uri(p):
    return "data:image/svg+xml;base64," + base64.b64encode((ROOT / p).read_bytes()).decode()

LOGO_L, LOGO_D, MARK = svg_uri("public/brand/logo-light.svg"), svg_uri("public/brand/logo-dark.svg"), svg_uri("public/brand/mark.svg")

def ratio(p):
    vb = re.search(r'viewBox="([\d.\s-]+)"', (ROOT / p).read_text()).group(1).split()
    return float(vb[2]) / float(vb[3])
RATIO = {"l": ratio("public/brand/logo-light.svg"), "d": ratio("public/brand/logo-dark.svg"), "m": ratio("public/brand/mark.svg")}
# Each logo is embedded once as a CSS background and reused, keeping the file small.
LOGO_CSS = f""".lg {{ display: inline-block; vertical-align: middle; background: center / contain no-repeat; }}
.lg-l {{ background-image: url({LOGO_L}); }} .lg-d {{ background-image: url({LOGO_D}); }} .lg-m {{ background-image: url({MARK}); }}"""
def logo(kind, h, alt="", style=""):
    w = round(h * RATIO[kind], 1)
    aria = f'role="img" aria-label="{alt}"' if alt else 'aria-hidden="true"'
    return f'<span class="lg lg-{kind}" {aria} style="height:{h}px;width:{w}px;{style}"></span>'

snap = Path(sys.argv[1]) if len(sys.argv) > 1 else None
def grab(page, selector, n=1):
    if not snap:
        return ""
    from bs4 import BeautifulSoup
    soup = BeautifulSoup((snap / page).read_text(), "html.parser")
    out = []
    for el in soup.select(selector)[:n]:
        for a in el.select("a[href]") + ([el] if el.name == "a" else []):
            a["href"] = "#"
        for img in el.select("img"):
            src = img.get("src", "")
            kind = "l" if "logo-light" in src else "d" if "logo-dark" in src else None
            if kind:
                img.replace_with(BeautifulSoup(logo(kind, int(img.get("height", 40)), img.get("alt", "")), "html.parser"))
        out.append(str(el))
    return "\n".join(out)

tokens = dict(re.findall(r"--(rg-[a-z]+-?\d*):\s*(#[0-9a-fA-F]{6})", css))

def swatch(tok, name, use, dark=False):
    hexv = tokens[tok]
    fg = "#fff" if dark else "var(--color-text)"
    return f'''<div class="ds-swatch"><div class="chip" style="background:{hexv};color:{fg}"><span>{hexv.upper()}</span></div>
<div class="meta"><strong>{name}</strong><code>--{tok}</code><span>{use}</span></div></div>'''

brand = [
    ("rg-navy-900", "Badge navy", "Logo badge, hero and footer backgrounds", True),
    ("rg-navy-800", "Wordmark ink", "Headings and body text", True),
    ("rg-navy-700", "Deep navy", "Badge on dark, gradients", True),
    ("rg-blue-600", "Action blue", "Primary buttons and links", True),
    ("rg-blue-500", "Signal blue", "The R in the logo, focus rings, charts", True),
    ("rg-green-600", "Stack green", "“stack” in the wordmark, success", True),
    ("rg-green-400", "Chip green", "The chip, accent buttons on dark", False),
    ("rg-cyan-400", "Fiber cyan", "Fiber illustrations and routes", False),
]
neutral = [
    ("rg-gray-700", "Graphite", "Strong secondary text", True),
    ("rg-gray-600", "Tagline silver", "Muted text, captions", True),
    ("rg-gray-400", "Silver", "Muted text on dark", False),
    ("rg-gray-200", "Line", "Borders and dividers", False),
    ("rg-gray-100", "Mist", "Muted surfaces", False),
    ("rg-gray-50", "Cloud", "Subtle section backgrounds", False),
]
status = [
    ("rg-green-600", "Success", "Pass, ready, sent", True),
    ("rg-amber-500", "Warning", "Attention, pending", True),
    ("rg-red-600", "Danger", "Errors, destructive actions", True),
    ("rg-blue-100", "Info tint", "Badges and info alerts", False),
]

type_rows = [
    ("--text-5xl", "Display / hero", "38–60 px · 800 · −2.5%", "Tested and delivered in 10–15 days"),
    ("--text-4xl", "H1 page title", "34–48 px · 800", "Enterprise SSDs"),
    ("--text-3xl", "H2 section", "28–36 px · 700", "Proof of quality you can check"),
    ("--text-2xl", "H3 card title", "24 px · 700", "Pre-terminated fiber cables"),
    ("--text-xl", "H4 / lead", "20 px · 600", "MPO/MTP trunk cables, 8 to 24 fibres"),
    ("--text-lg", "Lead paragraph", "18 px · 400", "Every order ships with its quality reports."),
    ("--text-md", "Body", "16 px · 400 · 1.6", "Tell us the platform, interface generation and endurance you need."),
    ("--text-sm", "Small / UI", "14 px · 500", "Delivered in a committed 10–15 day window."),
    ("--text-xs", "Caption / eyebrow", "12 px · 700 · +12% caps", "DATA CENTRE HARDWARE"),
]

space = [1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24]
radii = [("xs", 4), ("sm", 8), ("md", 12), ("lg", 18), ("xl", 28), ("pill", 999)]
shadows = ["xs", "sm", "md", "lg"]

product_card = grab("products.html", "a.product-card")
cat_card = grab("home.html", ".cat-card", 2)
num_cards = grab("home.html", ".num-card", 2)
stats = grab("home.html", ".stats")
report = grab("home.html", ".report")
pulse = grab("home.html", ".pulse")
steps = grab("home.html", ".steps")
faq = grab("home.html", ".faq")
region = grab("home.html", ".region", 2)
header = grab("home.html", ".site-header")
footer = grab("home.html", ".site-footer")
cta = grab("home.html", ".cta-band")

doc_css = """
@font-face { font-family: "Inter Variable"; font-style: normal; font-display: swap; font-weight: 100 900; src: url(data:font/woff2;base64,%s) format("woff2"); }
.ds-top { background: var(--rg-navy-900); color: var(--color-text-inverse); padding: 56px 0 48px; position: relative; overflow: hidden; }
.ds-top::after { content: ""; position: absolute; right: -120px; top: -160px; width: 520px; height: 520px; border-radius: 50%%; background: radial-gradient(circle, rgba(77,132,255,.28), transparent 65%%); }
.ds-top img { height: 56px; width: auto; }
.ds-top h1 { font-size: var(--text-5xl); letter-spacing: var(--tracking-tight); line-height: var(--leading-tight); margin: 28px 0 12px; max-width: 16ch; }
.ds-top p { color: var(--color-text-inverse-muted); max-width: 60ch; font-size: var(--text-lg); margin: 0; }
.ds-nav { position: sticky; top: 0; z-index: 60; background: rgba(255,255,255,.92); backdrop-filter: blur(10px); border-bottom: 1px solid var(--color-border); }
.ds-nav .container { display: flex; gap: 6px; overflow-x: auto; padding-top: 10px; padding-bottom: 10px; scrollbar-width: none; }
.ds-nav a { white-space: nowrap; font-size: var(--text-sm); font-weight: 600; color: var(--color-text-muted); text-decoration: none; padding: 8px 12px; border-radius: var(--radius-sm); }
.ds-nav a:hover { background: var(--color-bg-muted); color: var(--color-text); }
.ds-sec { padding: 72px 0; border-bottom: 1px solid var(--color-border); scroll-margin-top: 56px; }
.ds-sec > .container > h2 { font-size: var(--text-3xl); letter-spacing: var(--tracking-tight); margin: 8px 0 8px; }
.ds-sec > .container > .lead { color: var(--color-text-muted); max-width: 68ch; margin: 0 0 32px; }
.ds-h3 { font-size: var(--text-lg); margin: 40px 0 16px; }
.ds-grid { display: grid; gap: 16px; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); }
.ds-swatch { border: 1px solid var(--color-border); border-radius: var(--radius-md); overflow: hidden; background: #fff; }
.ds-swatch .chip { height: 96px; display: flex; align-items: flex-end; padding: 10px 12px; font: 600 12px/1 var(--font-mono); }
.ds-swatch .meta { padding: 12px 14px; display: grid; gap: 2px; font-size: var(--text-sm); }
.ds-swatch code, .ds-code code { font-family: var(--font-mono); font-size: 12px; color: var(--rg-blue-700); }
.ds-swatch .meta span { color: var(--color-text-muted); font-size: 13px; }
.ds-logo-grid { display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); }
.ds-logo { border-radius: var(--radius-lg); border: 1px solid var(--color-border); display: grid; place-items: center; padding: 48px 24px; min-height: 220px; position: relative; }
.ds-logo img { max-width: 100%%; height: 72px; width: auto; }
.ds-logo.mark img { height: 96px; }
.ds-logo .tag { position: absolute; left: 14px; bottom: 12px; font-size: 12px; font-weight: 600; color: var(--color-text-muted); }
.ds-logo.on-dark { background: var(--rg-navy-900); border-color: var(--rg-navy-900); }
.ds-logo.on-dark .tag { color: var(--color-text-inverse-muted); }
.ds-logo.on-tint { background: var(--rg-gray-50); }
.ds-clear { position: relative; display: inline-block; padding: 28px; outline: 1px dashed var(--rg-blue-500); outline-offset: -1px; background: repeating-linear-gradient(45deg, rgba(77,132,255,.06) 0 8px, transparent 8px 16px); }
.ds-clear img { height: 64px; display: block; background: #fff; }
.ds-dont { display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); }
.ds-dont figure { margin: 0; border: 1px solid var(--color-border); border-radius: var(--radius-md); padding: 20px; text-align: center; background: #fff; }
.ds-dont figure img { height: 44px; max-width: 100%%; }
.ds-dont figcaption { margin-top: 12px; font-size: 13px; color: var(--color-danger); font-weight: 600; }
.ds-type { border-top: 1px solid var(--color-border); }
.ds-type .row { display: grid; grid-template-columns: 220px 1fr; gap: 24px; padding: 18px 0; border-bottom: 1px solid var(--color-border); align-items: baseline; }
.ds-type .row small { display: block; color: var(--color-text-muted); font-size: 12px; }
.ds-type .row code { font-family: var(--font-mono); font-size: 12px; color: var(--rg-blue-700); }
.ds-space { display: grid; gap: 10px; }
.ds-space div { display: grid; grid-template-columns: 90px 60px 1fr; gap: 12px; align-items: center; font-size: 13px; }
.ds-space i { display: block; height: 14px; border-radius: 3px; background: var(--rg-blue-500); }
.ds-radius { display: grid; gap: 16px; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); }
.ds-radius div { height: 110px; background: var(--rg-blue-50); border: 1px solid var(--rg-blue-200); display: grid; place-items: center; font-size: 13px; font-weight: 600; }
.ds-shadow { display: grid; gap: 24px; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); }
.ds-shadow div { height: 110px; background: #fff; border-radius: var(--radius-md); display: grid; place-items: center; font-size: 13px; font-weight: 600; }
.ds-demo { border: 1px solid var(--color-border); border-radius: var(--radius-lg); padding: 28px; background: #fff; }
.ds-demo.dark { background: var(--rg-navy-900); border-color: var(--rg-navy-900); color: var(--color-text-inverse); }
.ds-demo.subtle { background: var(--color-bg-subtle); }
.ds-row { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
.ds-note { font-size: 13px; color: var(--color-text-muted); margin-top: 12px; }
.ds-two { display: grid; gap: 24px; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); }
.ds-do, .ds-dont-list { border-radius: var(--radius-md); padding: 20px 22px; }
.ds-do { background: var(--rg-green-100); }
.ds-dont-list { background: var(--rg-red-100); }
.ds-do h4, .ds-dont-list h4 { margin: 0 0 8px; }
.ds-do ul, .ds-dont-list ul { margin: 0; padding-left: 18px; display: grid; gap: 6px; font-size: var(--text-sm); }
.ds-code { background: var(--rg-navy-950); color: #cfd6e1; border-radius: var(--radius-md); padding: 20px; overflow: auto; font: 12.5px/1.6 var(--font-mono); max-height: 520px; }
.ds-frame { border: 1px solid var(--color-border); border-radius: var(--radius-lg); overflow: hidden; }
.ds-frame .site-header { position: static; }
.ds-foot { padding: 40px 0; color: var(--color-text-muted); font-size: 13px; }
@media (max-width: 640px) { .ds-type .row { grid-template-columns: 1fr; gap: 6px; } .ds-sec { padding: 52px 0; } }
""" % font

def sec(id_, eyebrow, title, lead, body):
    return f'<section class="ds-sec" id="{id_}"><div class="container"><span class="eyebrow">{eyebrow}</span><h2>{title}</h2><p class="lead">{lead}</p>{body}</div></section>'

nav = [("brand", "Logo"), ("colour", "Colour"), ("type", "Typography"), ("layout", "Space & shape"), ("buttons", "Buttons & badges"),
       ("forms", "Forms"), ("cards", "Cards"), ("data", "Data & proof"), ("patterns", "Page patterns"), ("imagery", "Imagery"), ("voice", "Voice"), ("tokens", "Tokens")]

parts = []
parts.append(sec("brand", "01 · Logo", "The Chip Badge",
  "A navy rounded-square badge holds a blue R with an AI chip set into its counter. The wordmark reads Globalstack, with “stack” in green. Together they say what we do: data-centre hardware, connected across markets.",
  f'''<div class="ds-logo-grid">
<div class="ds-logo">{logo("l", 72, "RGlobalstack logo on white", "max-width:100%")}<span class="tag">Primary · on light</span></div>
<div class="ds-logo on-dark">{logo("d", 72, "RGlobalstack logo on navy", "max-width:100%")}<span class="tag">Reversed · on navy</span></div>
<div class="ds-logo on-tint mark">{logo("m", 96, "RGlobalstack badge mark")}<span class="tag">Badge mark · favicon, avatars</span></div>
</div>
<h3 class="ds-h3">Clear space and minimum size</h3>
<div class="ds-two"><div><div class="ds-clear">{logo("l", 64, "", "background-color:#fff;display:block")}</div></div>
<div><p>Keep clear space equal to half the badge height on every side. Nothing else (text, edges, other logos) goes inside it.</p>
<p>Minimum size: the full logo at 120 px wide on screen (32 mm in print). Below that, use the badge mark alone, down to 16 px.</p>
<p>Files: <code>public/brand/logo-light.svg</code>, <code>logo-dark.svg</code>, <code>mark.svg</code>, plus PNG mark and share image.</p></div></div>
<h3 class="ds-h3">Please don’t</h3>
<div class="ds-dont">
<figure>{logo("l", 44, "", "transform:scaleX(1.4)")}<figcaption>Stretch or squash it</figcaption></figure>
<figure>{logo("l", 44, "", "filter:hue-rotate(140deg)")}<figcaption>Recolour it</figcaption></figure>
<figure style="background:#4d84ff">{logo("l", 44)}<figcaption style="color:#fff">Place it on busy or mid-tone colour</figcaption></figure>
<figure>{logo("l", 44, "", "transform:rotate(-8deg)")}<figcaption>Rotate or add effects</figcaption></figure>
</div>'''))

parts.append(sec("colour", "02 · Colour", "Colour taken straight from the badge",
  "Navy carries trust and weight, blue marks every action, and green is kept for proof: pass results, readiness and the “stack” in the name. Use green sparingly so it keeps meaning.",
  '<h3 class="ds-h3" style="margin-top:0">Brand</h3><div class="ds-grid">' + "".join(swatch(*b) for b in brand) + '</div>'
  '<h3 class="ds-h3">Neutrals</h3><div class="ds-grid">' + "".join(swatch(*b) for b in neutral) + '</div>'
  '<h3 class="ds-h3">Status</h3><div class="ds-grid">' + "".join(swatch(*b) for b in status) + '</div>'
  '<div class="ds-two" style="margin-top:28px"><div class="ds-do"><h4>Contrast</h4><ul><li>Body text: Wordmark ink on white, 17.3:1.</li><li>Muted text: Tagline silver on white, 5.4:1 (AA).</li><li>Action blue buttons with white text, 5.1:1 (AA).</li><li>Stack green on white is 3.1:1, so use it for large or bold text and icons only.</li><li>On navy, use white or Silver text; Chip green for highlights.</li></ul></div>'
  '<div class="ds-dont-list"><h4>Avoid</h4><ul><li>Chip green text on white (too light); use Stack green.</li><li>Action blue text on navy; use Signal blue or Chip green.</li><li>More than one accent colour in a single component.</li></ul></div></div>'))

type_html = '<div class="ds-type">' + "".join(
  f'<div class="row"><div><strong>{n}</strong><small>{spec}</small><code>{tok}</code></div><div style="font-size:var({tok});font-weight:{800 if i<2 else 700 if i<4 else 600 if i==4 else 700 if i==8 else 400};letter-spacing:{"var(--tracking-tight)" if i<4 else "var(--tracking-wide)" if i==8 else "0"};line-height:1.2;{"text-transform:uppercase;color:var(--rg-blue-600)" if i==8 else ""}">{html.escape(sample)}</div></div>'
  for i, (tok, n, spec, sample) in enumerate(type_rows)) + '</div>'
parts.append(sec("type", "03 · Typography", "Inter, set tight and confident",
  "One family does everything. Inter Variable is open-source (SIL Open Font License) and self-hosted on the site, so there are no third-party font requests. Headings use tight tracking; mono is for serials, specs and report values.",
  type_html + '<p class="ds-note">Mono stack: <code>ui-monospace, SFMono-Regular, JetBrains Mono, Menlo, Consolas</code>. Example: <span class="mono">S4XXNA0R1234 · PCIe 4.0 x4</span></p>'))

space_html = '<div class="ds-space">' + "".join(f'<div><code>--space-{s}</code><span>{ {1:4,2:8,3:12,4:16,5:20,6:24,8:32,10:40,12:48,16:64,20:80,24:96}[s]} px</span><i style="width:{ {1:4,2:8,3:12,4:16,5:20,6:24,8:32,10:40,12:48,16:64,20:80,24:96}[s]*3}px"></i></div>' for s in space) + '</div>'
radius_html = '<div class="ds-radius">' + "".join(f'<div style="border-radius:var(--radius-{n})">{n} · {v if v<999 else "pill"}{"" if v==999 else " px"}</div>' for n, v in radii) + '</div>'
shadow_html = '<div class="ds-shadow">' + "".join(f'<div style="box-shadow:var(--shadow-{s})">shadow-{s}</div>' for s in shadows) + '</div>'
parts.append(sec("layout", "04 · Space & shape", "A 4 px grid and the badge’s soft corners",
  "Spacing steps on a 4 px base. Corner radii echo the badge: cards use 18 px, buttons 8 px. Content sits in a 1200 px container with 24 px gutters (16 px on phones).",
  '<div class="ds-two"><div><h3 class="ds-h3" style="margin-top:0">Spacing</h3>' + space_html + '</div><div><h3 class="ds-h3" style="margin-top:0">Radius</h3>' + radius_html + '<h3 class="ds-h3">Elevation</h3>' + shadow_html + '</div></div>'))

parts.append(sec("buttons", "05 · Buttons & badges", "One primary action per view",
  "Blue is the default action. Green accent buttons are for the main call to action on dark backgrounds. Every control shows a 3 px blue focus ring for keyboard users.",
  '''<div class="ds-demo"><div class="ds-row"><a class="btn" href="#">Get a quote</a><a class="btn btn-secondary" href="#">Browse products</a><a class="btn btn-dark" href="#">Contact us</a><a class="btn btn-ghost" href="#">Ghost</a><button class="btn btn-danger">Remove photo</button></div>
<div class="ds-row" style="margin-top:16px"><a class="btn btn-sm" href="#">Small</a><a class="btn" href="#">Default</a><a class="btn btn-lg" href="#">Large</a><span class="link-arrow">Text link with arrow</span></div></div>
<div class="ds-demo dark" style="margin-top:16px"><div class="ds-row"><a class="btn btn-accent" href="#">Get a quote</a><a class="btn btn-on-dark" href="#">Browse products</a><span class="badge badge-dark"><span class="dot" style="color:#36E08F"></span>In transit</span></div></div>
<h3 class="ds-h3">Badges and eyebrows</h3>
<div class="ds-demo"><div class="ds-row"><span class="badge badge-blue">PCIe Gen5</span><span class="badge badge-green">Ready</span><span class="badge badge-amber">Not emailed</span><span class="badge badge-red">Failed</span><span class="badge badge-outline">OS2</span></div>
<div style="margin-top:20px"><span class="eyebrow">Quality assurance</span></div></div>'''))

parts.append(sec("forms", "06 · Forms", "Short forms that respect the buyer’s time",
  "Labels sit above fields, required fields carry a star, and errors appear under the field in plain words. Inputs are 48 px tall for easy tapping, and 16 px text stops phones from zooming.",
  '''<div class="ds-two"><div class="ds-demo"><form class="form" onsubmit="return false">
<div class="field"><label for="d1">What do you need?</label><div class="segmented"><label><input type="radio" name="d1" checked> Enterprise SSDs</label><label><input type="radio" name="d1"> Fiber cables</label><label><input type="radio" name="d1"> Both</label></div></div>
<div class="field"><label for="d2">Work email <span aria-hidden="true">*</span></label><input id="d2" class="input" placeholder="you@company.com"></div>
<div class="field"><label for="d3">Delivery country</label><select id="d3" class="select"><option>Germany</option><option>Australia</option></select></div>
<div class="field"><label for="d4">Quantity</label><input id="d4" class="input" aria-invalid="true" value="lots"><span class="error">Please enter a number or a short description, such as 48 drives.</span></div>
<label class="check"><input type="checkbox"> <span>Send me a sample test report with the quote</span></label>
<div><button class="btn">Request my quote</button></div></form></div>
<div class="stack" style="display:grid;gap:12px;align-content:start">
<div class="alert alert-success" role="status">Thank you. Your quote request is with our team.</div>
<div class="alert alert-info">Delivered in a committed 10–15 day window, depending on your country.</div>
<div class="alert alert-warning">Email sending isn’t set up yet, so enquiries are only saved in the control centre.</div>
<div class="alert alert-error">That email and password don’t match.</div>
<div class="ds-demo" style="padding:20px"><label class="toggle"><input type="checkbox" checked><span class="track"></span> Show LinkedIn</label></div>
</div></div>'''))

parts.append(sec("cards", "07 · Cards", "Cards that lead with the product",
  "Product cards pair an illustration or photo on navy with tags, a short promise and one link. Feature cards use a numbered icon tile. Category cards are dark and carry the main list of what we sell.",
  f'''<div class="grid grid-3" style="align-items:start">{product_card}{num_cards}</div>
<div class="grid grid-2" style="margin-top:24px">{cat_card}</div>'''))

parts.append(sec("data", "08 · Data & proof", "Show the evidence, not adjectives",
  "Our two differentiators are visible on every page: test reports per serial or assembly, and a committed 10–15 day transit window by destination. These components carry that proof.",
  f'''{stats}
<div class="ds-two" style="margin-top:24px"><div class="ds-demo dark">{pulse}</div><div class="ds-demo subtle">{report}</div></div>
<h3 class="ds-h3">Transit windows</h3><div class="grid grid-2">{region}</div>
<h3 class="ds-h3">Steps</h3><div class="ds-demo subtle">{steps}</div>
<h3 class="ds-h3">FAQ</h3><div class="container-narrow" style="padding:0;margin:0">{faq}</div>'''))

parts.append(sec("patterns", "09 · Page patterns", "Header, call to action and footer",
  "The header stays white and sticky with a single blue call to action. Every page ends with the quote band and the navy footer. Social icons in the footer stay hidden until switched on in the control centre.",
  f'''<div class="ds-frame">{header}</div>
<div style="margin-top:24px">{cta}</div>
<div class="ds-frame" style="margin-top:24px">{footer}</div>'''))

parts.append(sec("imagery", "10 · Imagery", "Clean hardware, dark stage, nothing staged",
  "The site ships with original vector illustrations of each product on a navy stage, so it is fast and owes no licences. Real photos can replace any of them from the control centre, which converts uploads to WebP, caps them at 1600 px and strips camera data.",
  '''<div class="ds-two"><div class="ds-do"><h4>Do</h4><ul><li>Photograph the actual stock: labels, connectors and packaging in good light.</li><li>Use a plain dark or neutral background, landscape, about 1600 × 1000 px.</li><li>Use stock only when its licence allows commercial use without attribution (for example Unsplash or Pexels), and keep a note of the source.</li><li>Write alt text that names the product, such as “Samsung PM9A3 U.2 drive, front label”.</li></ul></div>
<div class="ds-dont-list"><h4>Don’t</h4><ul><li>Use manufacturer marketing renders or photos from other sellers.</li><li>Show people or team members.</li><li>Add text into images; keep words in the page so they translate and index.</li><li>Upload images over a few hundred kilobytes; the converter handles this for you.</li></ul></div></div>'''))

parts.append(sec("voice", "11 · Voice", "Plain, specific and accountable",
  "We write like an engineer who also answers the phone: short sentences, real numbers and no hype. Every claim should be something we can show in a report or on a quote.",
  '''<div class="ds-two"><div class="ds-do"><h4>Sounds like us</h4><ul><li>“Every drive ships with its SMART log and erase certificate.”</li><li>“Delivered in 12–14 days to Germany. The window is written on your quote.”</li><li>“Tell us the platform and we’ll confirm the exact model.”</li></ul></div>
<div class="ds-dont-list"><h4>Not us</h4><ul><li>“World-class, best-in-class, cutting-edge solutions.”</li><li>“Guaranteed lowest prices.”</li><li>Claims about years in business or customers we can’t name.</li></ul></div></div>'''))

root_block = re.search(r":root\s*\{.*?\n\}", css, re.S).group(0)
parts.append(sec("tokens", "12 · Tokens", "Design tokens",
  "These CSS custom properties live at the top of <code>src/app/globals.css</code>, the same file that styles the website, so the site and this guide never drift apart.",
  f'<pre class="ds-code"><code>{html.escape(root_block)}</code></pre>'))

doc = f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>RGlobalstack design system</title>
<meta name="claude:search" content="Brand and design system for RGlobalstack, a data centre hardware exporter. It shows the Chip Badge logo, colour palette with contrast figures, Inter type scale, spacing, buttons, forms, cards, page patterns and design tokens. Reads like a style guide or brand book for a website.">
<meta name="description" content="Logo, colour, type, components and voice for RGlobalstack, built around the Chip Badge logo.">
<link rel="icon" href="{MARK}">
<style>{css}
{doc_css}
{LOGO_CSS}</style></head>
<body>
<header class="ds-top"><div class="container">{logo("d", 56, "RGlobalstack")}<h1>Design system</h1>
<p>Everything that makes RGlobalstack look and sound like itself: the Chip Badge logo, colour, type, components and voice. Version 1.0, December 2026.</p></div></header>
<nav class="ds-nav" aria-label="Sections"><div class="container">{"".join(f'<a href="#{i}">{t}</a>' for i, t in nav)}</div></nav>
<main>{"".join(parts)}</main>
<footer class="ds-foot"><div class="container">RGlobalstack design system · Built from <code>src/app/globals.css</code> by <code>scripts/build-design-system.py</code>. Inter is used under the SIL Open Font License.</div></footer>
</body></html>'''

out = ROOT / "design-system/index.html"
out.write_text(doc)
print(out, f"{len(doc)/1024:.0f} KB")
