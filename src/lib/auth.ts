import { promises as fs } from "node:fs";
import path from "node:path";
import {
  scryptSync,
  randomBytes,
  timingSafeEqual,
  createHmac,
} from "node:crypto";
import { getStore } from "@netlify/blobs";

const USERS_FILE = path.join(process.cwd(), "data", "users.json");
const USE_BLOBS =
  process.env.NETLIFY === "true" || process.env.USE_NETLIFY_BLOBS === "true";

export type User = {
  id: string;
  email: string;
  name: string;
  passwordHash: string; // "scrypt$<saltHex>$<keyHex>"
  createdAt: string;
};

type Db = { users: User[] };

/* ---------- Storage (Netlify Blobs in prod, JSON file in dev) ---------- */

function store() {
  return getStore({ name: "users", consistency: "strong" });
}

async function readDb(): Promise<Db> {
  if (USE_BLOBS) {
    const raw = await store().get("db", { type: "text" });
    if (!raw) return { users: [] };
    try {
      return JSON.parse(raw);
    } catch {
      return { users: [] };
    }
  }
  try {
    const raw = await fs.readFile(USERS_FILE, "utf8");
    return JSON.parse(raw);
  } catch {
    return { users: [] };
  }
}

async function writeDb(db: Db): Promise<void> {
  if (USE_BLOBS) {
    await store().set("db", JSON.stringify(db));
    return;
  }
  await fs.mkdir(path.dirname(USERS_FILE), { recursive: true });
  await fs.writeFile(USERS_FILE, JSON.stringify(db, null, 2), "utf8");
}

/* ---------- Password hashing ---------- */

export function hashPassword(password: string): string {
  const salt = randomBytes(16);
  const key = scryptSync(password.normalize("NFKC"), salt, 64);
  return `scrypt$${salt.toString("hex")}$${key.toString("hex")}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [algo, saltHex, keyHex] = stored.split("$");
  if (algo !== "scrypt" || !saltHex || !keyHex) return false;
  const salt = Buffer.from(saltHex, "hex");
  const expected = Buffer.from(keyHex, "hex");
  const actual = scryptSync(password.normalize("NFKC"), salt, expected.length);
  if (actual.length !== expected.length) return false;
  return timingSafeEqual(actual, expected);
}

export async function findUserByEmail(email: string): Promise<User | null> {
  const db = await readDb();
  const normalized = email.trim().toLowerCase();
  return db.users.find((u) => u.email === normalized) ?? null;
}

export async function createUser(input: {
  email: string;
  name: string;
  password: string;
}): Promise<User> {
  const db = await readDb();
  const email = input.email.trim().toLowerCase();
  if (db.users.find((u) => u.email === email)) {
    throw new Error("Er bestaat al een account met dit emailadres.");
  }
  const user: User = {
    id: randomBytes(8).toString("hex"),
    email,
    name: input.name.trim(),
    passwordHash: hashPassword(input.password),
    createdAt: new Date().toISOString(),
  };
  db.users.push(user);
  await writeDb(db);
  return user;
}

/* ---------- Session signing ---------- */

const SECRET = process.env.SESSION_SECRET ?? "dev-insecure-secret-change-me";
const COOKIE_NAME = "tmt_session";
const SESSION_MAX_AGE = 60 * 60 * 24 * 30; // 30 days

function base64url(buf: Buffer): string {
  return buf
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

function base64urlDecode(str: string): Buffer {
  const pad = 4 - (str.length % 4);
  const padded = str + (pad < 4 ? "=".repeat(pad) : "");
  return Buffer.from(padded.replace(/-/g, "+").replace(/_/g, "/"), "base64");
}

export function signSession(payload: {
  userId: string;
  email: string;
  name: string;
}): string {
  const body = base64url(
    Buffer.from(
      JSON.stringify({
        ...payload,
        iat: Math.floor(Date.now() / 1000),
        exp: Math.floor(Date.now() / 1000) + SESSION_MAX_AGE,
      })
    )
  );
  const sig = base64url(
    createHmac("sha256", SECRET).update(body).digest()
  );
  return `${body}.${sig}`;
}

export type SessionPayload = {
  userId: string;
  email: string;
  name: string;
  iat: number;
  exp: number;
};

export function verifySession(token: string | undefined): SessionPayload | null {
  if (!token) return null;
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  const expected = base64url(
    createHmac("sha256", SECRET).update(body).digest()
  );
  if (
    expected.length !== sig.length ||
    !timingSafeEqual(Buffer.from(expected), Buffer.from(sig))
  ) {
    return null;
  }
  try {
    const payload = JSON.parse(base64urlDecode(body).toString("utf8")) as SessionPayload;
    if (payload.exp < Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
}

export const SESSION_COOKIE = COOKIE_NAME;
export const SESSION_MAX_AGE_SEC = SESSION_MAX_AGE;
