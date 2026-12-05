import { test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import ts from 'typescript';

// Exercise the actual TypeScript route with isolated external services.
registerHooks({
  resolve(specifier, context, next) {
    if (specifier.startsWith('@/')) return { url: new URL(`../src/${specifier.slice(2)}.ts`, import.meta.url).href, shortCircuit: true };
    return next(specifier, context);
  },
  load(url, context, next) {
    if (url.endsWith('.ts') && url.startsWith(pathToFileURL(process.cwd()).href)) {
      return { format: 'module', source: ts.transpileModule(readFileSync(fileURLToPath(url), 'utf8'), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText, shortCircuit: true };
    }
    return next(url, context);
  },
});
const { POST } = await import('../src/app/api/contact/route.ts');
const realFetch = globalThis.fetch;
const savedEnv = { ...process.env };
let calls;
const valid = () => ({ name: 'Test Visitor', email: 'visitor@example.org', subject: 'Portfolio test', message: 'This is a contact form test message.', website: '', startedAt: Date.now() - 5000 });
const request = (body = valid(), extra = {}) => new Request('https://portfolio.example/api/contact', { method: 'POST', headers: { origin: 'https://portfolio.example', 'content-type': 'application/json', ...extra }, body: JSON.stringify(body) });
beforeEach(() => {
  Object.assign(process.env, { RESEND_API_KEY: 'test', CONTACT_FROM_EMAIL: 'Portfolio <test@example.org>', UPSTASH_REDIS_REST_URL: 'https://redis.example', UPSTASH_REDIS_REST_TOKEN: 'test' });
  calls = [];
  globalThis.fetch = async (url, options) => { calls.push({ url, options }); return Response.json(url === 'https://api.resend.com/emails' ? { id: 'confirmed-id' } : { result: 1 }); };
});
afterEach(() => { globalThis.fetch = realFetch; for (const key of Object.keys(process.env)) if (!(key in savedEnv)) delete process.env[key]; Object.assign(process.env, savedEnv); });

test('confirmed sends go to configured Gmail with visitor Reply-To', async () => {
  const result = await POST(request());
  assert.equal(result.status, 200);
  assert.deepEqual(await result.json(), { accepted: true, id: 'confirmed-id' });
  const payload = JSON.parse(calls.at(-1).options.body);
  assert.deepEqual(payload.to, ['devanshmaheshwari3011@gmail.com']);
  assert.equal(payload.reply_to, 'visitor@example.org');
  assert.equal(payload.from, 'Portfolio <test@example.org>');
});
test('same content uses stable provider idempotency even after a reload', async () => {
  await POST(request()); await POST(request());
  const sends = calls.filter(call => call.url === 'https://api.resend.com/emails');
  assert.equal(sends[0].options.headers['Idempotency-Key'], sends[1].options.headers['Idempotency-Key']);
});
test('invalid fields, header injection, honeypot and instant submits never send', async () => {
  for (const patch of [{ email: 'bad' }, { name: 'a' }, { subject: 'test\r\nBcc: bad@example.org' }, { message: 'short' }, { website: 'spam' }, { startedAt: Date.now() }, { startedAt: null }]) {
    assert.equal((await POST(request({ ...valid(), ...patch }))).status, 400);
  }
  assert.equal(calls.length, 0);
});
test('rejects cross-origin, malformed and oversized bodies', async () => {
  assert.equal((await POST(request(valid(), { origin: 'https://other.example' }))).status, 403);
  assert.equal((await POST(request(valid(), { 'content-type': 'text/plain' }))).status, 415);
  assert.equal((await POST(request({ ...valid(), message: 'x'.repeat(25000) }))).status, 413);
  assert.equal((await POST(request(null))).status, 400);
  assert.equal(calls.length, 0);
});
test('missing credentials fail closed', async () => {
  delete process.env.RESEND_API_KEY;
  assert.equal((await POST(request())).status, 503);
  assert.equal(calls.length, 0);
});
test('shared rate limit blocks sending and supplies Retry-After', async () => {
  globalThis.fetch = async () => Response.json({ result: 6 });
  const result = await POST(request());
  assert.equal(result.status, 429); assert.equal(result.headers.get('Retry-After'), '600');
});
test('storage outage never bypasses rate limiting', async () => {
  globalThis.fetch = async () => { throw new Error('offline'); };
  assert.equal((await POST(request())).status, 503);
});
test('provider rejection or malformed acceptance never returns success', async () => {
  for (const status of [200, 422, 500]) {
    globalThis.fetch = async url => url === 'https://api.resend.com/emails' ? Response.json({ error: 'rejected' }, { status }) : Response.json({ result: 1 });
    const result = await POST(request());
    assert.equal(result.status, 502); assert.equal((await result.json()).accepted, undefined);
  }
});
