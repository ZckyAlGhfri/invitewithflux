// Web Crypto compatible auth helpers (works in Next.js Middleware & Server Actions)

const SESSION_SECRET =
  process.env.SESSION_SECRET ||
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  'fluxwedding-local-dev-secret';

const encoder = new TextEncoder();

async function getHmacKey() {
  return globalThis.crypto.subtle.importKey(
    'raw',
    encoder.encode(SESSION_SECRET),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  );
}

function toHex(buffer) {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function toBase64Url(str) {
  const bytes = encoder.encode(str);
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(b64) {
  const padded = b64.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b64.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export async function createAdminToken(username = 'admin') {
  const payload = toBase64Url(
    JSON.stringify({
      sub: username,
      role: 'admin',
      exp: Date.now() + 24 * 60 * 60 * 1000,
    })
  );
  const key = await getHmacKey();
  const sig = await globalThis.crypto.subtle.sign('HMAC', key, encoder.encode(payload));
  return `${payload}.${toHex(sig)}`;
}

export async function verifyAdminToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  try {
    const [payload, sigHex] = token.split('.');
    if (!payload || !sigHex) return null;
    const key = await getHmacKey();
    const expectedSig = toHex(
      await globalThis.crypto.subtle.sign('HMAC', key, encoder.encode(payload))
    );
    if (sigHex.length !== expectedSig.length) return null;
    let diff = 0;
    for (let i = 0; i < sigHex.length; i++) {
      diff |= sigHex.charCodeAt(i) ^ expectedSig.charCodeAt(i);
    }
    if (diff !== 0) return null;

    const decoded = JSON.parse(fromBase64Url(payload));
    if (!decoded || decoded.role !== 'admin' || decoded.exp < Date.now()) {
      return null;
    }
    return decoded;
  } catch {
    return null;
  }
}

const PBKDF2_ITERATIONS = 120000;

function timingSafeEqualStr(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

async function derivePbkdf2Hex(password, saltBytes, iterations = PBKDF2_ITERATIONS) {
  const keyMaterial = await globalThis.crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    { name: 'PBKDF2' },
    false,
    ['deriveBits']
  );
  const derivedBits = await globalThis.crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: saltBytes,
      iterations,
      hash: 'SHA-256',
    },
    keyMaterial,
    256
  );
  return toHex(derivedBits);
}

function fromHex(hex) {
  const clean = String(hex || '');
  const bytes = new Uint8Array(Math.floor(clean.length / 2));
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return bytes;
}

export async function hashPassword(password) {
  const saltBytes = globalThis.crypto.getRandomValues(new Uint8Array(16));
  const saltHex = toHex(saltBytes);
  const hashHex = await derivePbkdf2Hex(password, saltBytes, PBKDF2_ITERATIONS);
  return `pbkdf2$${PBKDF2_ITERATIONS}$${saltHex}$${hashHex}`;
}

export function needsPasswordRehash(storedPassword) {
  if (!storedPassword || typeof storedPassword !== 'string') return false;
  return !storedPassword.startsWith(`pbkdf2$${PBKDF2_ITERATIONS}$`);
}

export async function verifyPassword(inputPassword, storedPassword) {
  if (!storedPassword || typeof inputPassword !== 'string') return false;
  if (storedPassword.startsWith('pbkdf2$')) {
    const [, iterStr, saltHex, hashHex] = storedPassword.split('$');
    const iterations = Number(iterStr);
    if (!Number.isFinite(iterations) || iterations < 10000 || !saltHex || !hashHex) return false;
    const derivedHex = await derivePbkdf2Hex(inputPassword, fromHex(saltHex), iterations);
    return timingSafeEqualStr(derivedHex, hashHex);
  }
  if (storedPassword.startsWith('sha256$')) {
    const [, saltHex, hashHex] = storedPassword.split('$');
    if (!saltHex || !hashHex) return false;
    const digest = await globalThis.crypto.subtle.digest(
      'SHA-256',
      encoder.encode(`${saltHex}:${inputPassword}`)
    );
    return timingSafeEqualStr(toHex(digest), hashHex);
  }
  return timingSafeEqualStr(inputPassword, storedPassword);
}
