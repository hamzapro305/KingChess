const assert = require('node:assert/strict');
const { randomUUID } = require('node:crypto');
const mongoose = require('../backend/node_modules/mongoose');
const dotenv = require('../backend/node_modules/dotenv');
const path = require('node:path');
const env = dotenv.parse(require('node:fs').readFileSync(path.join(__dirname, '../backend/.env')));
const email = `registration-check-${randomUUID()}@example.com`;
const password = randomUUID();
const base = process.env.TEST_WEB_URL || 'http://localhost:3000';
async function post(route, body) {
  return fetch(`${base}${route}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
}
(async () => {
  await mongoose.connect(env.MONGODB_URI);
  try {
    let response = await post('/api/register', { email, password: 'short' });
    assert.equal(response.status, 400);
    assert.ok(Array.isArray((await response.json()).message));
    response = await post('/api/register', { email, password });
    assert.equal(response.status, 201, await response.text());
    response = await post('/api/register', { email, password });
    assert.equal(response.status, 409, await response.text());
    const csrfResponse = await fetch(`${base}/api/auth/csrf`);
    const { csrfToken } = await csrfResponse.json();
    const cookies = csrfResponse.headers.getSetCookie().map(value => value.split(';')[0]).join('; ');
    response = await fetch(`${base}/api/auth/callback/credentials`, {
      method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded', Cookie: cookies },
      body: new URLSearchParams({ csrfToken, email, password, json: 'true', callbackUrl: base }), redirect: 'manual',
    });
    assert.equal(response.status, 200);
    const sessionCookies = response.headers.getSetCookie().map(value => value.split(';')[0]).join('; ');
    assert.match(sessionCookies, /next-auth.session-token=/);
    const session = await fetch(`${base}/api/auth/session`, { headers: { Cookie: sessionCookies } }).then(r => r.json());
    assert.equal(session.user.email, email);
    console.log('PASS: password validation, registration, duplicate account, and NextAuth login/session');
  } finally {
    await mongoose.connection.collection('users').deleteOne({ email });
    await mongoose.disconnect();
  }
})().catch(error => { console.error(error.message); process.exitCode = 1; });
