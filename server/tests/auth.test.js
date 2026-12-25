import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  createSessionToken,
  hashPassword,
  parseCookies,
  verifyPassword,
  verifySessionToken,
} from '../src/utils/auth.js';

describe('Authentication crypto helpers', () => {
  it('hashes passwords with a unique random salt each time', async () => {
    const hash1 = await hashPassword('MyStudyPass123!');
    const hash2 = await hashPassword('MyStudyPass123!');
    assert.notEqual(hash1, hash2);
    assert.ok(hash1.includes(':'));
  });

  it('verifies correct password and rejects wrong or malformed hashes', async () => {
    const hash = await hashPassword('CorrectHorse99!');
    assert.equal(await verifyPassword('CorrectHorse99!', hash), true);
    assert.equal(await verifyPassword('WrongPassword!', hash), false);
    assert.equal(await verifyPassword('CorrectHorse99!', 'not-a-valid-hash'), false);
    assert.equal(await verifyPassword('CorrectHorse99!', ''), false);
  });

  it('creates and verifies signed session tokens', () => {
    const token = createSessionToken('user-123');
    const payload = verifySessionToken(token);
    assert.equal(payload?.userId, 'user-123');
    assert.ok(payload?.exp > Date.now());
  });

  it('rejects tampered or malformed session tokens', () => {
    const token = createSessionToken('user-123');
    const [payloadB64, sig] = token.split('.');
    const tamperedSig = `${sig.slice(0, -1)}${sig.at(-1) === 'a' ? 'b' : 'a'}`;
    assert.equal(verifySessionToken(`${payloadB64}.${tamperedSig}`), null);
    assert.equal(verifySessionToken('garbage-token'), null);
    assert.equal(verifySessionToken(null), null);
  });

  it('parses Cookie header values cleanly', () => {
    const cookies = parseCookies('foo=bar; sph_session=abc%3D123; theme=light');
    assert.equal(cookies.foo, 'bar');
    assert.equal(cookies.sph_session, 'abc=123');
    assert.equal(cookies.theme, 'light');
  });
});
