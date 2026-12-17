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

export async function hashPassword(password) {
  const saltBytes = globalThis.crypto.getRandomValues(new Uint8Array(16));
  const saltHex = toHex(saltBytes);
  const digest = await globalThis.crypto.subtle.digest(
    'SHA-256',
    encoder.encode(`${saltHex}:${password}`)
  );
  return `sha256$${saltHex}$${toHex(digest)}`;
}

export async function verifyPassword(inputPassword, storedPassword) {
  if (!storedPassword) return false;
  if (storedPassword.startsWith('sha256$')) {
    const [, saltHex, hashHex] = storedPassword.split('$');
    if (!saltHex || !hashHex) return false;
    const digest = await globalThis.crypto.subtle.digest(
      'SHA-256',
      encoder.encode(`${saltHex}:${inputPassword}`)
    );
    return toHex(digest) === hashHex;
  }
  return inputPassword === storedPassword;
}
