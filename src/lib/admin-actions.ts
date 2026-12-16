"use server";

import crypto from "crypto";
import { promises as fs } from "fs";
import path from "path";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import {
  changePassword, consumeResetToken, createResetToken, createSession, currentUser,
  destroySession, passwordProblem, RESET_TTL_MS, verifyLogin,
} from "./auth";
import { mutate, UPLOAD_DIR, type SocialKey } from "./store";
import { clientIp, rateLimit } from "./rate-limit";
import { sendMail } from "./mail";
import { SITE } from "./site";
import { IMAGE_KEYS } from "./admin-keys";

export type ActionState = { ok?: boolean; message?: string } | null;

const str = (fd: FormData, k: string, max = 500) => String(fd.get(k) ?? "").trim().slice(0, max);
const bool = (fd: FormData, k: string) => fd.get(k) === "on" || fd.get(k) === "true";

async function mustUser() {
  const u = await currentUser();
  if (!u) redirect("/control-centre");
  return u;
}

/* ---------------- Authentication ---------------- */

export async function loginAction(_: ActionState, fd: FormData): Promise<ActionState> {
  const ip = await clientIp();
  if (!rateLimit(`login:${ip}`, 8, 15 * 60 * 1000)) return { message: "Too many attempts. Try again in 15 minutes." };
  const email = str(fd, "email", 200);
  const password = String(fd.get("password") ?? "");
  const user = await verifyLogin(email, password);
  if (!user) return { message: "That email and password don't match. If you haven't set a password yet, use “Forgot password”." };
  await createSession(user);
  redirect("/control-centre/dashboard");
}

export async function logoutAction() {
  await destroySession();
  redirect("/control-centre");
}

export async function forgotAction(_: ActionState, fd: FormData): Promise<ActionState> {
  const ip = await clientIp();
  const email = str(fd, "email", 200).toLowerCase();
  const generic = { ok: true, message: "If that email belongs to an admin account, a reset link is on its way. The link works for 10 minutes." };
  if (!rateLimit(`forgot:${ip}`, 5, 15 * 60 * 1000) || !rateLimit(`forgot:${email}`, 3, 15 * 60 * 1000)) return generic;
  const res = await createResetToken(email);
  if (res) {
    const link = `${SITE.url}/control-centre/reset-password?token=${encodeURIComponent(res.token)}`;
    const mins = RESET_TTL_MS / 60000;
    try {
      await sendMail({
        to: res.user.email,
        subject: "Reset your RGlobalstack control centre password",
        text: `Someone asked to reset the password for ${res.user.email}.\n\nOpen this link within ${mins} minutes to choose a new password:\n${link}\n\nIf you didn't ask for this, ignore this email; your password won't change.`,
        html: `<div style="font-family:Arial,sans-serif;color:#111a2e;max-width:520px"><h2 style="color:#0b1530">Reset your password</h2><p>Someone asked to reset the password for <b>${res.user.email}</b>.</p><p><a href="${link}" style="display:inline-block;background:#1f5eff;color:#fff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:bold">Choose a new password</a></p><p style="color:#5f6b7d">This link works for ${mins} minutes and can be used once. If you didn't ask for this, ignore this email.</p></div>`,
      });
    } catch (e) {
      console.error("[forgot] email failed", e);
    }
  }
  return generic;
}

export async function resetAction(_: ActionState, fd: FormData): Promise<ActionState> {
  const token = str(fd, "token", 200);
  const pw = String(fd.get("password") ?? "");
  const confirm = String(fd.get("confirm") ?? "");
  if (pw !== confirm) return { message: "The two passwords don't match." };
  const problem = passwordProblem(pw);
  if (problem) return { message: problem };
  const ok = await consumeResetToken(token, pw);
  if (!ok) return { message: "This reset link has expired or was already used. Ask for a new one." };
  redirect("/control-centre?reset=1");
}

export async function changePasswordAction(_: ActionState, fd: FormData): Promise<ActionState> {
  const u = await mustUser();
  const next = String(fd.get("next") ?? "");
  if (next !== String(fd.get("confirm") ?? "")) return { message: "The new passwords don't match." };
  const problem = passwordProblem(next);
  if (problem) return { message: problem };
  if (!(await changePassword(u.id, String(fd.get("current") ?? ""), next))) return { message: "Your current password is not correct." };
  redirect("/control-centre?changed=1");
}

/* ---------------- Product images ---------------- */

const MAX_UPLOAD = 8 * 1024 * 1024;

export async function uploadImageAction(_: ActionState, fd: FormData): Promise<ActionState> {
  await mustUser();
  const key = str(fd, "key", 120);
  const alt = str(fd, "alt", 160);
  const file = fd.get("file");
  if (!IMAGE_KEYS.has(key)) return { message: "Unknown image slot." };
  if (!(file instanceof File) || file.size === 0) return { message: "Choose an image first." };
  if (file.size > MAX_UPLOAD) return { message: "That image is larger than 8 MB." };
  if (!/^image\/(jpeg|png|webp|avif|gif)$/.test(file.type)) return { message: "Use a JPG, PNG, WebP or AVIF image." };

  const sharp = (await import("sharp")).default;
  let out: Buffer;
  try {
    // Re-encode to a lightweight WebP (also strips EXIF/location metadata).
    out = await sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 60_000_000 })
      .rotate()
      .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 80, effort: 5 })
      .toBuffer();
  } catch {
    return { message: "That file couldn't be read as an image." };
  }
  const name = `${key.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}-${crypto.randomBytes(4).toString("hex")}.webp`;
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  await fs.writeFile(path.join(UPLOAD_DIR, name), out);

  const old = await mutate((db) => {
    const prev = db.media[key]?.image;
    db.media[key] = { image: `/media/${name}`, alt: alt || undefined, updatedAt: new Date().toISOString() };
    return prev;
  });
  if (old?.startsWith("/media/")) await fs.unlink(path.join(UPLOAD_DIR, path.basename(old))).catch(() => undefined);
  revalidatePath("/", "layout");
  return { ok: true, message: `Saved. The new image is ${Math.round(out.length / 1024)} KB.` };
}

export async function removeImageAction(_: ActionState, fd: FormData): Promise<ActionState> {
  await mustUser();
  const key = str(fd, "key", 120);
  if (!IMAGE_KEYS.has(key)) return { message: "Unknown image slot." };
  const old = await mutate((db) => {
    const prev = db.media[key]?.image;
    delete db.media[key];
    return prev;
  });
  if (old?.startsWith("/media/")) await fs.unlink(path.join(UPLOAD_DIR, path.basename(old))).catch(() => undefined);
  revalidatePath("/", "layout");
  return { ok: true, message: "Removed. The built-in illustration is showing again." };
}

/* ---------------- Footer, social and meta tags ---------------- */

function cleanUrl(u: string, hosts: string[]): string | null {
  if (!u) return "";
  try {
    const url = new URL(u);
    if (url.protocol !== "https:") return null;
    if (!hosts.some((h) => url.hostname === h || url.hostname.endsWith(`.${h}`))) return null;
    return url.toString();
  } catch {
    return null;
  }
}

const SOCIAL_HOSTS: Record<SocialKey, string[]> = {
  instagram: ["instagram.com"],
  linkedin: ["linkedin.com"],
  x: ["x.com", "twitter.com"],
};

export async function saveFooterAction(_: ActionState, fd: FormData): Promise<ActionState> {
  await mustUser();
  const social = {} as Record<SocialKey, { enabled: boolean; url: string; label: string }>;
  for (const k of Object.keys(SOCIAL_HOSTS) as SocialKey[]) {
    const url = cleanUrl(str(fd, `${k}_url`, 300), SOCIAL_HOSTS[k]);
    if (url === null) return { message: `The ${({ instagram: "Instagram", linkedin: "LinkedIn", x: "X" } as const)[k]} link must be an https:// address on ${SOCIAL_HOSTS[k].join(" or ")}.` };
    const enabled = bool(fd, `${k}_enabled`);
    if (enabled && !url) return { message: `Add a link before turning on ${({ instagram: "Instagram", linkedin: "LinkedIn", x: "X" } as const)[k]}.` };
    social[k] = { enabled, url, label: str(fd, `${k}_label`, 80) || `RGlobalstack on ${({ instagram: "Instagram", linkedin: "LinkedIn", x: "X" } as const)[k]}` };
  }
  const handle = str(fd, "twitterHandle", 40);
  if (handle && !/^@[A-Za-z0-9_]{1,15}$/.test(handle)) return { message: "The X handle should look like @rglobalstack." };
  const ogImage = str(fd, "ogImage", 300);
  if (ogImage && !/^(\/[\w\-./]+|https:\/\/\S+)$/.test(ogImage)) return { message: "The share image should be a path like /og.png or an https:// address." };

  await mutate((db) => {
    db.settings.footer = {
      ...db.settings.footer,
      showAddress: bool(fd, "showAddress"),
      showPhone: bool(fd, "showPhone"),
      showEmail: bool(fd, "showEmail"),
      copyrightName: str(fd, "copyrightName", 80) || "RGlobalstack",
      social,
    };
    db.settings.about.footerBlurb = str(fd, "footerBlurb", 300) || db.settings.about.footerBlurb;
    db.settings.seo.twitterHandle = handle;
    db.settings.seo.ogImage = ogImage || "/og.png";
  });
  revalidatePath("/", "layout");
  return { ok: true, message: "Footer saved. It's live on the site now." };
}

export async function saveSeoAction(_: ActionState, fd: FormData): Promise<ActionState> {
  await mustUser();
  const template = str(fd, "titleTemplate", 80);
  if (template && !template.includes("%s")) return { message: "The title template needs %s where the page name goes." };
  await mutate((db) => {
    db.settings.seo.defaultTitle = str(fd, "defaultTitle", 120) || db.settings.seo.defaultTitle;
    db.settings.seo.titleTemplate = template || db.settings.seo.titleTemplate;
    db.settings.seo.description = str(fd, "description", 320) || db.settings.seo.description;
    db.settings.seo.keywords = str(fd, "keywords", 500);
    db.settings.seo.googleVerification = str(fd, "googleVerification", 100).replace(/[^\w-]/g, "");
    db.settings.about.headline = str(fd, "aboutHeadline", 140) || db.settings.about.headline;
    db.settings.about.body = str(fd, "aboutBody", 4000) || db.settings.about.body;
  });
  revalidatePath("/", "layout");
  return { ok: true, message: "Saved. Search engines pick up changes the next time they visit." };
}
