import Art from "@/components/Art";
import { ActionForm, Submit } from "@/components/admin/ActionForm";
import { removeImageAction, uploadImageAction } from "@/lib/admin-actions";
import { IMAGE_SLOTS } from "@/lib/admin-keys";
import { getAllMedia } from "@/lib/store";

export default async function ProductImages() {
  const media = await getAllMedia();
  const groups = Array.from(new Set(IMAGE_SLOTS.map((s) => s.group)));
  return (
    <>
      <h1>Product images</h1>
      <p className="muted">Upload a photo to replace the built-in illustration. Images are converted to WebP, resized to at most 1600 px and stripped of camera metadata, so pages stay fast. Landscape photos around 1600 × 1000 px work best.</p>
      {groups.map((g) => (
        <div key={g} className="card" style={{ marginTop: 24 }}>
          <h3>{g}</h3>
          {IMAGE_SLOTS.filter((s) => s.group === g).map((s) => {
            const m = media[s.key];
            return (
              <div key={s.key} className="admin-img-row">
                <div className="admin-thumb">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {m?.image ? <img src={m.image} alt={m.alt || s.label} /> : <Art kind={s.art} title={s.label} />}
                </div>
                <div>
                  <strong>{s.label}</strong>
                  <div className="muted" style={{ fontSize: "var(--text-xs)" }}>
                    {m?.image ? `Photo uploaded ${new Date(m.updatedAt!).toLocaleDateString("en-IN")}` : "Showing the built-in illustration"}
                  </div>
                  <ActionForm action={uploadImageAction} className="form" encType="multipart/form-data">
                    <input type="hidden" name="key" value={s.key} />
                    <div className="form-row" style={{ marginTop: 10 }}>
                      <input name="file" type="file" accept="image/jpeg,image/png,image/webp,image/avif" className="input" required aria-label={`Image for ${s.label}`} />
                      <input name="alt" className="input" placeholder="Describe the photo (alt text)" defaultValue={m?.alt || ""} maxLength={160} aria-label="Alt text" />
                    </div>
                    <div><Submit className="btn btn-sm" pending="Uploading…">Upload</Submit></div>
                  </ActionForm>
                </div>
                <div className="actions">
                  {m?.image && (
                    <ActionForm action={removeImageAction} className="">
                      <input type="hidden" name="key" value={s.key} />
                      <Submit className="btn btn-sm btn-secondary" pending="Removing…">Remove photo</Submit>
                    </ActionForm>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </>
  );
}
