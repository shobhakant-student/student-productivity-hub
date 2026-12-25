import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';
import { createApp } from '../src/app.js';
import { pool } from '../src/config/db.js';

let server;
let baseUrl;

before(async () => {
  const app = createApp();
  await new Promise((resolve) => {
    // Port 0 tells the OS to pick any free temporary port — zero conflict with port 5000!
    server = app.listen(0, () => {
      const { port } = server.address();
      baseUrl = `http://127.0.0.1:${port}`;
      resolve();
    });
  });
});

after(async () => {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  if (pool) {
    await pool.end();
  }
});

describe('Express API smoke & security checks', () => {
  it('returns 200 OK from /api/health', async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    const body = await res.json();
    assert.equal(res.status, 200);
    assert.equal(body.status, 'ok');
    assert.equal(body.service, 'student-productivity-hub-api');
  });

  it('blocks unauthenticated access to /api/bootstrap with 401', async () => {
    const res = await fetch(`${baseUrl}/api/bootstrap`);
    assert.equal(res.status, 401);
  });

  it('rejects weak password on /api/auth/register with 400', async () => {
    const res = await fetch(`${baseUrl}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Test Student',
        email: 'weak@example.com',
        password: '123',
      }),
    });
    assert.equal(res.status, 400);
  });

  it('rejects missing credentials on /api/auth/login with 400', async () => {
    const res = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'bad-email', password: '' }),
    });
    assert.equal(res.status, 400);
  });

  it('protects unknown /api/* routes behind authentication with 401', async () => {
    const res = await fetch(`${baseUrl}/api/this-route-does-not-exist`);
    assert.equal(res.status, 401);
  });

  it('returns 404 JSON for unknown routes outside /api', async () => {
    const res = await fetch(`${baseUrl}/this-route-does-not-exist`);
    const body = await res.json();
    assert.equal(res.status, 404);
    assert.match(body.error, /Route not found/);
  });
});
