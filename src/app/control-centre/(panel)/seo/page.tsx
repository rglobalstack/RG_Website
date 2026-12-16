import { ActionForm, Submit } from "@/components/admin/ActionForm";
import { saveSeoAction } from "@/lib/admin-actions";
import { getSettings } from "@/lib/store";

export default async function SeoSettings() {
  const s = await getSettings();
  return (
    <>
      <h1>SEO & about text</h1>
      <ActionForm action={saveSeoAction}>
        <div className="card">
          <h3>Search engine defaults</h3>
          <div className="field"><label htmlFor="defaultTitle">Home page title</label><input id="defaultTitle" name="defaultTitle" className="input" defaultValue={s.seo.defaultTitle} maxLength={120} /><span className="hint">Aim for under 60 characters.</span></div>
          <div className="field" style={{ marginTop: 16 }}><label htmlFor="titleTemplate">Title template for other pages</label><input id="titleTemplate" name="titleTemplate" className="input" defaultValue={s.seo.titleTemplate} maxLength={80} /><span className="hint">%s is replaced with the page name.</span></div>
          <div className="field" style={{ marginTop: 16 }}><label htmlFor="description">Meta description</label><textarea id="description" name="description" className="textarea" style={{ minHeight: 90 }} defaultValue={s.seo.description} maxLength={320} /><span className="hint">Aim for 140–160 characters.</span></div>
          <div className="field" style={{ marginTop: 16 }}><label htmlFor="keywords">Keywords (comma separated)</label><input id="keywords" name="keywords" className="input" defaultValue={s.seo.keywords} maxLength={500} /></div>
          <div className="field" style={{ marginTop: 16 }}><label htmlFor="googleVerification">Google Search Console verification code</label><input id="googleVerification" name="googleVerification" className="input" defaultValue={s.seo.googleVerification} placeholder="Only the content value of the meta tag" /></div>
        </div>
        <div className="card">
          <h3>About page</h3>
          <div className="field"><label htmlFor="aboutHeadline">Headline</label><input id="aboutHeadline" name="aboutHeadline" className="input" defaultValue={s.about.headline} maxLength={140} /></div>
          <div className="field" style={{ marginTop: 16 }}><label htmlFor="aboutBody">Body</label><textarea id="aboutBody" name="aboutBody" className="textarea" style={{ minHeight: 240 }} defaultValue={s.about.body} maxLength={4000} /><span className="hint">Leave a blank line between paragraphs.</span></div>
        </div>
        <div><Submit>Save</Submit></div>
      </ActionForm>
    </>
  );
}
