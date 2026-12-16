import { ActionForm, Submit } from "@/components/admin/ActionForm";
import { saveFooterAction } from "@/lib/admin-actions";
import { getSettings, type SocialKey } from "@/lib/store";

const NAMES: Record<SocialKey, { label: string; ph: string }> = {
  instagram: { label: "Instagram", ph: "https://www.instagram.com/rglobalstack" },
  linkedin: { label: "LinkedIn", ph: "https://www.linkedin.com/company/rglobalstack" },
  x: { label: "X", ph: "https://x.com/rglobalstack" },
};

export default async function FooterSettings() {
  const s = await getSettings();
  const f = s.footer;
  return (
    <>
      <h1>Footer & social</h1>
      <p className="muted">Social icons only appear in the footer when they are switched on and have a link. Changes go live as soon as you save.</p>
      <ActionForm action={saveFooterAction}>
        <div className="card">
          <h3>Social media icons</h3>
          {(Object.keys(NAMES) as SocialKey[]).map((k) => (
            <div key={k} style={{ padding: "16px 0", borderBottom: "1px solid var(--color-border)" }}>
              <label className="toggle">
                <input type="checkbox" name={`${k}_enabled`} defaultChecked={f.social[k].enabled} />
                <span className="track" /> Show {NAMES[k].label}
              </label>
              <div className="form-row" style={{ marginTop: 12 }}>
                <div className="field">
                  <label htmlFor={`${k}_url`}>{NAMES[k].label} link</label>
                  <input id={`${k}_url`} name={`${k}_url`} type="url" className="input" defaultValue={f.social[k].url} placeholder={NAMES[k].ph} />
                </div>
                <div className="field">
                  <label htmlFor={`${k}_label`}>Accessible label</label>
                  <input id={`${k}_label`} name={`${k}_label`} className="input" defaultValue={f.social[k].label} maxLength={80} />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="card">
          <h3>Social meta tags</h3>
          <p className="muted" style={{ fontSize: "var(--text-sm)" }}>Used when pages are shared on LinkedIn, X, WhatsApp and similar apps.</p>
          <div className="form-row">
            <div className="field">
              <label htmlFor="twitterHandle">X handle (twitter:site)</label>
              <input id="twitterHandle" name="twitterHandle" className="input" defaultValue={s.seo.twitterHandle} placeholder="@rglobalstack" />
            </div>
            <div className="field">
              <label htmlFor="ogImage">Share image (og:image)</label>
              <input id="ogImage" name="ogImage" className="input" defaultValue={s.seo.ogImage} placeholder="/og.png" />
              <span className="hint">1200 × 630 px. Upload it as a product photo or host it, then paste the path.</span>
            </div>
          </div>
        </div>
        <div className="card">
          <h3>Footer details</h3>
          <div className="field">
            <label htmlFor="footerBlurb">Short description under the logo</label>
            <textarea id="footerBlurb" name="footerBlurb" className="textarea" style={{ minHeight: 80 }} defaultValue={s.about.footerBlurb} maxLength={300} />
          </div>
          <div className="field" style={{ marginTop: 16 }}>
            <label htmlFor="copyrightName">Copyright name</label>
            <input id="copyrightName" name="copyrightName" className="input" defaultValue={f.copyrightName} maxLength={80} />
          </div>
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap", marginTop: 16 }}>
            <label className="toggle"><input type="checkbox" name="showEmail" defaultChecked={f.showEmail} /><span className="track" /> Show email</label>
            <label className="toggle"><input type="checkbox" name="showPhone" defaultChecked={f.showPhone} /><span className="track" /> Show phone</label>
            <label className="toggle"><input type="checkbox" name="showAddress" defaultChecked={f.showAddress} /><span className="track" /> Show address</label>
          </div>
        </div>
        <div><Submit>Save footer</Submit></div>
      </ActionForm>
    </>
  );
}
