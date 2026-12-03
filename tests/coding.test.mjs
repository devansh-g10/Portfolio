import test from "node:test";
import assert from "node:assert/strict";

// Test fixtures run in Node only. Each import gets an isolated process-cache instance.
test("GitHub activity isolates failures, filters public fields and respects retry windows", async t => {
  const realNow = Date.now();
  let now = realNow;
  t.mock.method(Date, "now", () => now);
  const token = process.env.GITHUB_TOKEN;
  delete process.env.GITHUB_TOKEN;
  t.after(() => {
    if (token === undefined) delete process.env.GITHUB_TOKEN;
    else process.env.GITHUB_TOKEN = token;
  });
  const { getGithubActivity } = await import("../src/lib/coding/github.ts");
  let mode = "success";
  let calls = 0;
  const mock = t.mock.method(globalThis, "fetch", async (url, options) => {
    calls++;
    assert.ok(options.signal instanceof AbortSignal);
    if (mode === "timeout") throw new DOMException("Timeout", "TimeoutError");
    if (mode === "limited") return new Response(null, { status: 429, headers: { "Retry-After": "600" } });
    if (url.endsWith("graphql")) {
      assert.match(JSON.parse(options.body).query, /contributionsCollection/);
      assert.equal(options.headers.Authorization, "Bearer fixture-only");
      if (mode === "graphql-error") return Response.json({ errors: [{ message: "Unavailable" }] });
      return Response.json({ data: { user: { contributionsCollection: { contributionCalendar: {
        totalContributions: 4, weeks: [{ contributionDays: [{ date: "2026-12-01", weekday: 2, contributionCount: 4, contributionLevel: "FOURTH_QUARTILE" }] }],
      } } } } });
    }
    assert.equal(options.headers.Authorization, undefined);
    const repo = { id: 1, name: "StudyMatePlus", owner: { login: "devansh-g10" }, private: false, license: { spdx_id: "MIT" }, fork: true, stargazers_count: 3 };
    if (url.endsWith("page=2")) return Response.json([{ ...repo, id: 2, name: "other", stargazers_count: 0 }]);
    return Response.json([repo, { ...repo, id: 3, private: true, name: "private-fixture" }], { headers: { link: '<next>; rel="next"' } });
  });
  const [a, b] = await Promise.all([getGithubActivity(), getGithubActivity()]);
  assert.deepEqual(a, b);
  assert.equal(calls, 2);
  assert.equal(a.calendar, null);
  assert.equal(a.repositories.value.count, 2);
  assert.equal(a.repositories.value.stars, 3);
  assert.equal(a.repositories.value.selected.length, 1);
  assert.ok(!JSON.stringify(a).includes("private-fixture"));
  process.env.GITHUB_TOKEN = "fixture-only";
  mode = "graphql-error";
  assert.equal((await getGithubActivity()).calendar, null);
  now += 61_000;
  mode = "success";
  assert.equal((await getGithubActivity()).calendar.value.totalContributions, 4);
  now += 3_601_000;
  mode = "limited";
  const stale = await getGithubActivity();
  assert.equal(stale.repositories.stale, true);
  assert.equal(stale.calendar.stale, true);
  const before = calls;
  now += 599_000;
  await getGithubActivity();
  assert.equal(calls, before);
  now += 2_000;
  mode = "timeout";
  await getGithubActivity();
  assert.equal(calls, before + 2);
  now += 86_400_001;
  assert.deepEqual(await getGithubActivity(), { repositories: null, calendar: null });
  mock.mock.restore();
});
