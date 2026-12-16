import "server-only";
import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";

/**
 * Tiny JSON-file store kept in DATA_DIR (a Docker volume in production).
 * Holds admin-editable settings, product image overrides, admin users,
 * password-reset tokens and a copy of form enquiries.
 */

export const DATA_DIR = path.resolve(/*turbopackIgnore: true*/ process.env.DATA_DIR || path.join(/*turbopackIgnore: true*/ process.cwd(), "data"));
export const UPLOAD_DIR = path.join(DATA_DIR, "uploads");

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

export interface AdminUser {
  id: string;
  email: string;
  passwordHash: string | null;
  pwdVersion: number;
  createdAt: string;
}

export interface ResetToken {
  tokenHash: string;
  userId: string;
  expiresAt: number;
}

export interface Enquiry {
  id: string;
  kind: "quote" | "contact";
  createdAt: string;
  emailed: boolean;
  data: Record<string, string>;
}

interface DB {
  settings: Settings;
  media: Record<string, ProductMedia>; // key: product slug or "category:<slug>"
  users: AdminUser[];
  resetTokens: ResetToken[];
  enquiries: Enquiry[];
}

export const SEED_ADMIN_EMAIL = "infraforai@rglobalstack.com";

export const DEFAULT_SETTINGS: Settings = {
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

// Kept on globalThis so every bundle (pages, route handlers, server actions)
// in the same Node process shares one copy and one write queue.
type StoreState = { loading: Promise<DB> | null; writeChain: Promise<unknown> };
const G = globalThis as typeof globalThis & { __rgStore?: StoreState };
const state: StoreState = (G.__rgStore ??= { loading: null, writeChain: Promise.resolve() });
const DB_FILE = () => path.join(DATA_DIR, "db.json");

function deepMerge<T>(base: T, over: unknown): T {
  if (Array.isArray(base) || typeof base !== "object" || base === null) {
    return (over === undefined ? base : (over as T));
  }
  const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
  if (over && typeof over === "object") {
    for (const [k, v] of Object.entries(over as Record<string, unknown>)) {
      out[k] = k in out ? deepMerge(out[k], v) : v;
    }
  }
  return out as T;
}

function load(): Promise<DB> {
  if (!state.loading) {
    state.loading = loadFromDisk().catch((e) => {
      state.loading = null;
      throw e;
    });
  }
  return state.loading;
}

async function loadFromDisk(): Promise<DB> {
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  let raw: Partial<DB> = {};
  try {
    raw = JSON.parse(await fs.readFile(DB_FILE(), "utf8"));
  } catch (e: unknown) {
    if ((e as NodeJS.ErrnoException).code !== "ENOENT") throw e;
  }
  const db: DB = {
    settings: deepMerge(DEFAULT_SETTINGS, raw.settings),
    media: raw.media || {},
    users: raw.users || [],
    resetTokens: raw.resetTokens || [],
    enquiries: raw.enquiries || [],
  };
  await seedAdmin(db);
  return db;
}

async function persist(db: DB) {
  const file = DB_FILE();
  const tmp = `${file}.${process.pid}.${crypto.randomUUID()}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(db, null, 2), { mode: 0o600 });
  await fs.rename(tmp, file);
}

/** Serialises every mutation so concurrent requests never clobber each other. */
export async function mutate<T>(fn: (db: DB) => T | Promise<T>): Promise<T> {
  const run = state.writeChain.then(async () => {
    const db = await load();
    const result = await fn(db);
    await persist(db);
    return result;
  });
  state.writeChain = run.catch(() => undefined);
  return run;
}

export async function read(): Promise<DB> {
  return load();
}

async function seedAdmin(db: DB) {
  if (db.users.length > 0) return;
  // The password is never stored in the repository. It comes from the
  // ADMIN_INITIAL_PASSWORD secret on first start; without it the account is
  // created with no password and must be activated through "Forgot password".
  const bcrypt = (await import("bcryptjs")).default;
  const initial = process.env.ADMIN_INITIAL_PASSWORD;
  db.users.push({
    id: crypto.randomUUID(),
    email: (process.env.ADMIN_EMAIL || SEED_ADMIN_EMAIL).toLowerCase(),
    passwordHash: initial && initial.length >= 12 ? await bcrypt.hash(initial, 12) : null,
    pwdVersion: 1,
    createdAt: new Date().toISOString(),
  });
  await persist(db);
}

export async function getSettings(): Promise<Settings> {
  return (await load()).settings;
}

export async function getMedia(key: string): Promise<ProductMedia | undefined> {
  return (await load()).media[key];
}

export async function getAllMedia(): Promise<Record<string, ProductMedia>> {
  return (await load()).media;
}
