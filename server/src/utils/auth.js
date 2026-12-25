import crypto from 'node:crypto';
import { promisify } from 'node:util';

const scryptAsync = promisify(crypto.scrypt);
const SESSION_COOKIE_NAME = 'sph_session';
const SESSION_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

// Use SESSION_SECRET from .env; generate a temporary random secret for local dev if missing.
let sessionSecret = process.env.SESSION_SECRET;
if (!sessionSecret || sessionSecret.length < 16) {
  sessionSecret = crypto.randomBytes(32).toString('hex');
  if (process.env.NODE_ENV === 'production') {
    throw new Error('SESSION_SECRET (min 16 chars) is required in production!');
  }
  console.warn(
    'NOTE: SESSION_SECRET is missing in server/.env. Using a temporary secret (sessions reset when server restarts).'
  );
}

// Hash password with random salt + Node built-in scrypt (memory-hard & free!).
export async function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derivedKey = await scryptAsync(password, salt, 64);
  return `${salt}:${derivedKey.toString('hex')}`;
}

// Constant-time comparison prevents timing attacks.
export async function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(':')) return false;
  const [salt, keyHex] = storedHash.split(':');
  if (!salt || !keyHex) return false;

  const expected = Buffer.from(keyHex, 'hex');
  const derived = await scryptAsync(password, salt, expected.length);
  if (expected.length !== derived.length) return false;
  return crypto.timingSafeEqual(expected, derived);
}

function signPayload(payloadB64) {
  return crypto
    .createHmac('sha256', sessionSecret)
    .update(payloadB64)
    .digest('base64url');
}

export function createSessionToken(userId) {
  const payload = {
    userId,
    exp: Date.now() + SESSION_MAX_AGE_MS,
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = signPayload(payloadB64);
  return `${payloadB64}.${signature}`;
}

export function verifySessionToken(token) {
  if (typeof token !== 'string' || !token.includes('.')) return null;
  const [payloadB64, receivedSig] = token.split('.');
  if (!payloadB64 || !receivedSig) return null;

  const expectedSig = signPayload(payloadB64);
  const a = Buffer.from(expectedSig, 'utf8');
  const b = Buffer.from(receivedSig, 'utf8');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;

  try {
    const payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
    if (!payload.userId || !payload.exp || Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

export function parseCookies(cookieHeader = '') {
  const cookies = {};
  for (const part of cookieHeader.split(';')) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const val = trimmed.slice(eqIndex + 1).trim();
    cookies[key] = decodeURIComponent(val);
  }
  return cookies;
}

function getCookieOptions() {
  const isProd = process.env.NODE_ENV === 'production';
  const crossSite = isProd || process.env.CROSS_SITE_COOKIES === 'true';

  return {
    httpOnly: true, // Browser JS cannot read this cookie (stops XSS cookie theft!)
    // Cross-domain hosting (e.g. vercel.app -> onrender.com) needs SameSite=None + Secure.
    sameSite: crossSite ? 'none' : 'lax',
    secure: crossSite,
    path: '/',
  };
}

export function setSessionCookie(res, userId) {
  const token = createSessionToken(userId);
  res.cookie(SESSION_COOKIE_NAME, token, {
    ...getCookieOptions(),
    maxAge: SESSION_MAX_AGE_MS,
  });
}

export function clearSessionCookie(res) {
  res.clearCookie(SESSION_COOKIE_NAME, getCookieOptions());
}

export function getSessionTokenFromRequest(req) {
  const cookies = parseCookies(req.headers.cookie || '');
  return cookies[SESSION_COOKIE_NAME] || null;
}
