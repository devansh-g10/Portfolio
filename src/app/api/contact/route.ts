import { createHash } from "node:crypto";
import { PERSONAL_PROFILE } from "@/config/profile";
import { validateContact } from "@/lib/contact/validation";

export const maxDuration = 30;
const hash = (value: string) => createHash("sha256").update(value).digest("hex");
const reply = (body: object, status = 200, headers: Record<string, string> = {}) => Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

async function redis(command: (string | number)[]) {
  const response = await fetch(process.env.UPSTASH_REDIS_REST_URL!, {
    method: "POST", headers: { Authorization: `Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(command), signal: AbortSignal.timeout(4000), cache: "no-store",
  });
  if (!response.ok) throw new Error("Rate limit service unavailable");
  const data = await response.json();
  if (data.error || !("result" in data)) throw new Error("Invalid rate limit response");
  return data.result;
}

// Atomic counters shared across every Vercel instance; never fall back to process memory.
const limitScript = `local count = redis.call('INCR', KEYS[1])
if count == 1 then redis.call('EXPIRE', KEYS[1], ARGV[1]) end
return count`;

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const requestUrl = new URL(request.url);
  const host = request.headers.get("host") || requestUrl.host;
  let sameOrigin = false;
  try {
    const originUrl = new URL(origin || "");
    sameOrigin = originUrl.host === host && (originUrl.protocol === "https:" || (process.env.NODE_ENV !== "production" && originUrl.protocol === "http:"));
  } catch { /* Missing or malformed origin. */ }
  if (!sameOrigin) return reply({ error: "Please send the message from this website." }, 403);
  if (!request.headers.get("content-type")?.startsWith("application/json")) return reply({ error: "Expected JSON." }, 415);
  if (Number(request.headers.get("content-length") || 0) > 24000) return reply({ error: "Message is too large." }, 413);
  let data: Record<string, unknown>;
  try {
    // Bound the stream too: Content-Length is optional and cannot be trusted.
    const reader = request.body?.getReader();
    if (!reader) return reply({ error: "Missing message." }, 400);
    let size = 0;
    const chunks: Uint8Array[] = [];
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 24000) { await reader.cancel(); return reply({ error: "Message is too large." }, 413); }
      chunks.push(value);
    }
    data = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("Invalid payload");
  } catch { return reply({ error: "Invalid message format." }, 400); }
  const { fields, errors } = validateContact(data);
  if (Object.keys(errors).length) return reply({ error: "Please check your name, email, and message.", errors }, 400);
  if (data.website || typeof data.startedAt !== "number" || !Number.isFinite(data.startedAt) || Date.now() - data.startedAt < 2000) {
    return reply({ error: "Please wait a moment and try again." }, 400);
  }
  const { RESEND_API_KEY, CONTACT_FROM_EMAIL, UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM_EMAIL || !UPSTASH_REDIS_REST_URL || !UPSTASH_REDIS_REST_TOKEN) {
    return reply({ error: "The contact form is temporarily unavailable. Please use the direct email button." }, 503);
  }
  try {
    // Vercel overwrites x-vercel-forwarded-for. Do not trust visitor-supplied X-Forwarded-For.
    const ip = process.env.VERCEL ? request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() || "unknown" : "local";
    const ipCount = await redis(["EVAL", limitScript, 1, `contact:ip:${hash(ip)}`, 600]);
    if (typeof ipCount !== "number") throw new Error("Invalid counter");
    if (ipCount > 5) return reply({ error: "Too many attempts. Please try again in 10 minutes." }, 429, { "Retry-After": "600" });
    const emailCount = await redis(["EVAL", limitScript, 1, `contact:email:${hash(fields.email.toLowerCase())}`, 3600]);
    if (typeof emailCount !== "number") throw new Error("Invalid counter");
    if (emailCount > 5) return reply({ error: "Too many attempts. Please try again in an hour." }, 429, { "Retry-After": "3600" });
    // Identical content receives the same provider idempotency key for 24 hours,
    // including retries after timeouts, reloads and concurrent requests.
    const idempotencyKey = `contact-${hash(JSON.stringify({ to: PERSONAL_PROFILE.email, from: CONTACT_FROM_EMAIL, ...fields }))}`;
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST", headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json", "Idempotency-Key": idempotencyKey },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL, to: [PERSONAL_PROFILE.email], reply_to: fields.email,
        subject: fields.subject || `Portfolio message from ${fields.name}`,
        text: `Name: ${fields.name}\nEmail: ${fields.email}\n\n${fields.message}`,
      }),
      signal: AbortSignal.timeout(12000), cache: "no-store",
    });
    const result = await response.json();
    if (!response.ok || typeof result.id !== "string" || !result.id) {
      return reply({ error: "Your message could not be accepted. Please retry or use direct email." }, 502);
    }
    return reply({ accepted: true, id: result.id });
  } catch {
    return reply({ error: "We couldn’t confirm your message. Please retry or use direct email." }, 503);
  }
}
