#!/usr/bin/env node
// check-abuse.mjs: a short, harmless probe of a live site's endpoints for the
// abuse cases in site-standards 24 that can be seen from outside.
// No dependencies, Node 20+. It sends at most 5 requests per endpoint, never a
// valid form, never a signed event: nothing it sends can mail, book or charge.
// Run it only against sites you own.
//
//   node check-abuse.mjs --site https://example.com \
//     --json https://forms.example.com/contact \
//     --webhook https://pay.example.com/webhook
//
//   --site     the site: private files must not be served (24 rule 12)
//   --json     an endpoint the browser posts to (repeat for each one)
//   --webhook  an endpoint a gateway posts to (repeat for each one)
//   --allow-star  accept `Access-Control-Allow-Origin: *` (only right for an
//                 API that uses bearer keys and no cookies)
//
// What it cannot see (needs the code and the Worker's own tests): prices set
// on the server, a webhook that checks its signature the right way, replays,
// races, rate limits. Those are in templates/abuse-cases.md.

const args = process.argv.slice(2);
const list = (flag) => args.flatMap((a, i) => (a === flag && args[i + 1] ? [args[i + 1]] : []));
const sites = list("--site");
const jsonEndpoints = list("--json");
const webhooks = list("--webhook");
const allowStar = args.includes("--allow-star");
if (!sites.length && !jsonEndpoints.length && !webhooks.length) {
  console.error("usage: node check-abuse.mjs [--site URL] [--json URL]... [--webhook URL]... [--allow-star]");
  process.exit(2);
}

let failures = 0;
let warnings = 0;
const fail = (what) => { failures++; console.log(`FAIL  ${what}`); };
const warn = (what) => { warnings++; console.log(`warn  ${what}`); };
const ok = (what) => console.log(`ok    ${what}`);

async function send(url, init = {}) {
  try {
    const res = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(15000), ...init });
    const text = await res.text().catch(() => "");
    return { status: res.status, headers: res.headers, text };
  } catch (e) {
    return { status: 0, headers: new Headers(), text: String(e) };
  }
}
const postJson = (url, raw, headers = {}) =>
  send(url, { method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: raw });

// ---- private files on the site ----
const PRIVATE = [
  ["/.env", /^[A-Z0-9_]+\s*=/m],
  ["/.git/config", /\[core\]/],
  ["/.git/HEAD", /^ref: refs\//],
  ["/wrangler.toml", /^\s*(name|main|compatibility_date)\s*=/m],
  ["/.dev.vars", /^[A-Z0-9_]+\s*=/m],
];
for (const site of sites) {
  const base = site.replace(/\/$/, "");
  for (const [path, looksReal] of PRIVATE) {
    const r = await send(base + path);
    if (r.status === 200 && looksReal.test(r.text)) fail(`${base}${path} is served (status 200, real contents)`);
    else if (r.status === 200) warn(`${base}${path} answers 200 (a page, not the file): return 404 so scanners move on`);
    else ok(`${base}${path} -> ${r.status}`);
  }
  const admin = await send(base + "/admin");
  if (admin.status === 200) warn(`${base}/admin answers 200: check it needs a login enforced on the server`);
  else ok(`${base}/admin -> ${admin.status}`);
}

// ---- endpoints the browser posts to ----
const FOREIGN = "https://abuse-check.invalid";
function leaks(text) {
  return /\bat .+:\d+:\d+|Traceback|TypeError|ReferenceError|SyntaxError|error code: 1101/i.test(text);
}
async function refuses(url, raw, label) {
  const r = await postJson(url, raw, { Origin: FOREIGN });
  if (r.status === 0) return fail(`${url} ${label}: no answer (${r.text.slice(0, 80)})`);
  if (r.status >= 500) return fail(`${url} ${label}: ${r.status}, the handler crashed instead of refusing`);
  if (r.status >= 200 && r.status < 300) return fail(`${url} ${label}: accepted with ${r.status}`);
  if (leaks(r.text)) return fail(`${url} ${label}: the error shows internals (${r.text.slice(0, 80)})`);
  ok(`${url} ${label} -> ${r.status}`);
}
for (const url of jsonEndpoints) {
  await refuses(url, "null", "body `null`");
  await refuses(url, "[]", "body `[]`");
  await refuses(url, "{}", "empty object");
  const pre = await send(url, { method: "OPTIONS", headers: { Origin: FOREIGN, "Access-Control-Request-Method": "POST" } });
  const allow = pre.headers.get("access-control-allow-origin") || "";
  if (allow === FOREIGN) fail(`${url} CORS: echoes any Origin back`);
  else if (allow === "*" && !allowStar) fail(`${url} CORS: Access-Control-Allow-Origin is *`);
  else ok(`${url} CORS for another origin -> "${allow}"`);
}

// ---- endpoints a gateway posts to ----
for (const url of webhooks) {
  await refuses(url, "null", "body `null`");
  await refuses(url, JSON.stringify({ id: "evt_abuse_check", type: "payment.succeeded", event: "transaction.updated", data: {} }), "unsigned event");
  await refuses(
    url,
    JSON.stringify({ event: "transaction.updated", data: {}, timestamp: 1, signature: { properties: [], checksum: "0".repeat(64) } }),
    "event with a made-up signature",
  );
}

console.log(`\n${failures} failures, ${warnings} warnings`);
process.exit(failures ? 1 : 0);
