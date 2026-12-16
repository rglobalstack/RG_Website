import "server-only";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { mutate, read, type AdminUser } from "./store";
import { SITE } from "./site";

export const SESSION_COOKIE = "rg_cc_session";
const SESSION_HOURS = 8;
export const RESET_TTL_MS = 10 * 60 * 1000; // reset links are valid for 10 minutes
export const MIN_PASSWORD = 12;

function secret() {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 32) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("SESSION_SECRET must be set (32+ characters) in production");
    }
    return new TextEncoder().encode("dev-only-insecure-secret-change-me-please-0000");
  }
  return new TextEncoder().encode(s);
}

export async function createSession(user: AdminUser) {
  const token = await new SignJWT({ v: user.pwdVersion })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.id)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_HOURS}h`)
    .sign(secret());
  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_HOURS * 3600,
  });
}

export async function destroySession() {
  const jar = await cookies();
  jar.delete(SESSION_COOKIE);
}

export async function currentUser(): Promise<AdminUser | null> {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret(), { algorithms: ["HS256"] });
    const db = await read();
    const user = db.users.find((u) => u.id === payload.sub);
    if (!user || user.pwdVersion !== payload.v) return null;
    return user;
  } catch {
    return null;
  }
}

/** For server components: redirect to the login page when signed out. */
export async function requireUser(): Promise<AdminUser> {
  const user = await currentUser();
  if (!user) redirect("/control-centre");
  return user;
}

/** Same-origin check for state-changing admin requests (defence in depth with SameSite=strict). */
export async function sameOrigin(req: Request): Promise<boolean> {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  const h = await headers();
  const host = h.get("x-forwarded-host") || h.get("host");
  try {
    const o = new URL(origin);
    return o.host === host || o.origin === SITE.url;
  } catch {
    return false;
  }
}

let dummy: string | null = null;
function dummyHash() {
  if (!dummy) dummy = bcrypt.hashSync(crypto.randomBytes(16).toString("hex"), 12);
  return dummy;
}

export async function verifyLogin(email: string, password: string): Promise<AdminUser | null> {
  const db = await read();
  const user = db.users.find((u) => u.email === email.trim().toLowerCase());
  // Always run a bcrypt compare to keep timing similar for unknown users.
  const hash = user?.passwordHash || dummyHash();
  const ok = await bcrypt.compare(password, hash);
  return ok && user?.passwordHash ? user : null;
}

const sha256 = (s: string) => crypto.createHash("sha256").update(s).digest("hex");

/** Creates a single-use reset token (only its hash is stored). Returns null for unknown emails. */
export async function createResetToken(email: string): Promise<{ token: string; user: AdminUser } | null> {
  return mutate((db) => {
    const now = Date.now();
    db.resetTokens = db.resetTokens.filter((t) => t.expiresAt > now);
    const user = db.users.find((u) => u.email === email.trim().toLowerCase());
    if (!user) return null;
    db.resetTokens = db.resetTokens.filter((t) => t.userId !== user.id); // one live link at a time
    const token = crypto.randomBytes(32).toString("base64url");
    db.resetTokens.push({ tokenHash: sha256(token), userId: user.id, expiresAt: now + RESET_TTL_MS });
    return { token, user };
  });
}

export async function tokenIsValid(token: string): Promise<boolean> {
  const db = await read();
  const h = sha256(token);
  return db.resetTokens.some((t) => t.tokenHash === h && t.expiresAt > Date.now());
}

export async function consumeResetToken(token: string, newPassword: string): Promise<boolean> {
  const hash = await bcrypt.hash(newPassword, 12);
  return mutate((db) => {
    const h = sha256(token);
    const t = db.resetTokens.find((x) => x.tokenHash === h);
    db.resetTokens = db.resetTokens.filter((x) => x.tokenHash !== h && x.expiresAt > Date.now());
    if (!t || t.expiresAt <= Date.now()) return false;
    const user = db.users.find((u) => u.id === t.userId);
    if (!user) return false;
    user.passwordHash = hash;
    user.pwdVersion += 1; // signs out every existing session
    return true;
  });
}

export async function changePassword(userId: string, current: string, next: string): Promise<boolean> {
  const db = await read();
  const user = db.users.find((u) => u.id === userId);
  if (!user?.passwordHash || !(await bcrypt.compare(current, user.passwordHash))) return false;
  const hash = await bcrypt.hash(next, 12);
  await mutate((d) => {
    const u = d.users.find((x) => x.id === userId);
    if (u) { u.passwordHash = hash; u.pwdVersion += 1; }
  });
  return true;
}

export function passwordProblem(pw: string): string | null {
  if (pw.length < MIN_PASSWORD) return `Use at least ${MIN_PASSWORD} characters.`;
  if (pw.length > 200) return "That password is too long.";
  if (!/[a-z]/i.test(pw) || !/\d/.test(pw)) return "Use a mix of letters and numbers.";
  return null;
}
