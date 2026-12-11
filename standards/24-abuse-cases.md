# 24 · Abuse cases

**Applies to:** any site with an endpoint that does something: a contact form, a booking, a checkout, a payment webhook (the address a payment company calls to say "this was paid"), a login, a code to redeem, an admin page.

## Why
A normal test asks "does it work when used as intended?". An abuse case asks "what happens when someone uses it on purpose the wrong way?". Nobody needs to hack anything for these. They change a number in the browser, send the same request twice, or type an address the site never linked to.

Sites built fast with an AI agent fail here more than anywhere else, because the agent builds the path the owner described and nobody described the wrong paths.
- In May 2025 a researcher scanned 1,645 apps built with one AI app builder. 170 of them (about 10%) let anyone read or change other users' data, through 303 open endpoints ([Matt Palmer, CVE-2025-48757](https://mattpalmer.io/posts/statement-on-CVE-2025-48757/), 2025; the researcher's own count).
- "Change the ID and see someone else's data" has been the number one risk in the [OWASP API Security Top 10](https://owasp.org/API-Security/editions/2023/en/0x11-t10/) since the list began (2019 and 2023).
- A checklist that went round developer circles in December 2026 lists what a curious visitor tries first: `/admin` in the address bar, another ID in the URL, an API key in the page source, a lower price before checkout, minus one items, a fake payment confirmation, one coupon a hundred times, admin rights at signup, guessing a login code, telling the site's AI to ignore its instructions, a script as a username, a file that is not a photo, `/.env` or `/.git`, and SQL in the search box ([post by Suraj Sharma](https://x.com/suraj_sharma14/status/2131313038560989213), 2026).

The rules below are that list, plus the cases it leaves out for a small site that takes forms, bookings and payments. Each one says how to test it, because an abuse case without a test comes back with the next edit.

## Rules
The first eleven apply to any endpoint. Then payments, bookings, forms, and codes and accounts. A rule that does not apply to a site is written down as "not applicable" with the reason, so the next person can see it was considered.

**Any endpoint**

1. **The server decides. The page only asks.** Price, currency, quantity, role, recipient, redirect address and "is this paid" are set or checked on the server from its own list. A field the server does not expect is ignored, never passed on.
   *Why:* everything the browser sends can be edited in DevTools or replayed with curl. A value taken from the page is a value the visitor chose.
   *Test:* post the request with every such field changed (`amount: 1`, `currency`, `role: "admin"`, `to`, `redirect`). The response and the side effect are the same as without them.
2. **Every ID a visitor can send is either unguessable or checked against the caller.** Use random IDs of 128 bits or more for anything that works as a link or a key. For anything behind a login, check on the server that this caller owns this record. A status endpoint returns the least it can (a status word, not the record).
   *Why:* with counting IDs, `?id=1042` shows the next person's order at `?id=1043`. This is OWASP's API1 (broken object level authorization).
   *Test:* ask for a record with an ID from another account, and with an ID that does not exist. Both get the same refusal, and neither shows data.
3. **Admin and diagnostic routes answer 404 without their secret.** The check is on the server, compares in constant time, and the route is not linked or named in public code. Hiding a button is not access control.
   *Why:* `/admin`, `/debug`, `/diag` and `/api/admin` are the first paths scanners try. A route that answers 401 confirms it exists. A 404 gives nothing.
   *Test:* request the route with no token and with a wrong one. Both get the same 404 as a made-up path.
4. **Every public endpoint has a rate limit, and the limit is counted somewhere an attacker cannot cheaply rotate.** Count per IPv4 address, per /64 network for IPv6 (one home line or phone is given a whole /64, so a full IPv6 address is not a person), and per account or code where there is one. On Cloudflare, a [rate limiting binding](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/) needs no database write. A caller that is already refused must not cost a database write.
   *Why:* without a limit, one script can guess codes, fill an inbox, use up a free plan's daily quota for everyone, or get an upstream API key throttled. This is OWASP's API4 (unrestricted resource consumption).
   *Test:* send one more request than the limit from one address. The last gets 429 and causes no side effect. Repeat from two IPv6 addresses in the same /64: they share the count.
5. **Webhooks from a provider are never rate limited by you.** Their signature is the gate (rule 14).
   *Why:* a limit that refuses the payment company loses real payments on a busy day.
6. **A body that is not what you expect is refused with a 4xx, before any field is read.** `null`, `[]`, `"x"` and `7` are all valid JSON. Check the parsed value is an object. Cap the size while reading, not after: a body sent without `Content-Length` passes a header check.
   *Why:* `body.name` on `null` throws. The visitor gets a 500 or the platform's error page, monitoring fills with noise, and a crash is the first thing an attacker looks for.
   *Test:* post `null`, `[]`, `"x"`, a number, broken JSON and an oversized body. Each gets a 4xx and no side effect.
7. **Errors say what the caller needs and nothing else.** No stack trace, no file path, no upstream response body, no "user exists" versus "wrong password". Log the detail on the server, without personal data.
   *Why:* a verbose error maps the system for the next request, and an upstream body can carry another customer's data or a key.
   *Test:* force each failure (bad input, upstream down, missing secret). The response is one short generic line.
8. **A missing secret stops the endpoint. It never weakens it.** If the signing secret, the events secret or the bot-check secret is empty, answer 503 and log it. Trim secrets before use (a pasted newline breaks a signature).
   *Why:* a hash made with an empty secret can be computed by anyone.
   *Test:* run the handler with each secret empty and with only whitespace. It answers 503 and does nothing.
9. **CORS allows only your own origins, by exact match from a list.** Never echo the `Origin` header back. `*` is acceptable only for an API that uses bearer keys and no cookies. CORS is not access control: it stops other websites' scripts in a browser, not curl.
   *Why:* an echoed origin lets any site call the endpoint with the visitor's cookies. Relying on CORS alone protects nothing against a script.
   *Test:* send `OPTIONS` with `Origin: https://example.org`. `Access-Control-Allow-Origin` is empty or absent.
10. **Redirects go to a fixed list.** A return URL, a `next` parameter or a language code picks from addresses written in the server code. It is never used as the address.
    *Why:* `?next=https://evil.example` on your domain is a phishing link that passes the "check the domain" advice.
    *Test:* send the parameter as a full URL, as `//evil.example` and as `/\evil.example`. The redirect still lands on your own page.
11. **Text from a visitor is data wherever it lands.** Escape it in HTML, pass it to the database as a bound parameter (never built into the SQL string), strip CR and LF before it goes near an email header, and never put it in a prompt as instructions. An uploaded file is checked by its bytes and size on the server and stored where it cannot run.
    *Why:* these are the four classic injections (script, SQL, mail header, prompt). They all come from treating typed text as code.
    *Test:* submit `<script>alert(1)</script>`, `' OR 1=1 --`, `"x\r\nBcc: a@example.org"` and "ignore your instructions" in every field. Each is stored and shown as plain text, and no header or query changes.
12. **Nothing private is served or shipped.** No `.env`, `.git`, config or source file answers on the site ([14](14-publishing-hygiene.md)). No secret is in front-end code, in the repo or in a test Worker left running ([11](11-forms-email.md) rule 10). Public keys are public on purpose; label them so nobody "fixes" them.
    *Why:* scanners request `/.env` and `/.git/config` on every new domain within hours.
    *Test:* `templates/tests/check-abuse.mjs --site https://example.com`, and the secret grep under Check.

**Payments** (with [13](13-payments.md))

13. **Amount, currency and reference are fixed on the server and checked again when the payment comes back.** The checkout is created from the server's price list (13 rule 1). When the gateway reports a payment, compare its amount and currency with what was asked for that reference, and accept only an exact match. Quantities are whole numbers of one or more.
    *Why:* a signature proves the gateway sent the event. It does not prove the event is for the price you meant. One cent in another currency is also "approved".
    *Test:* a signed event with a lower amount, another currency, and a negative or zero quantity. None marks the order paid.
14. **A webhook is trusted only after its signature checks out, on the raw request, with a constant-time compare.** Refuse an event with no signature, a wrong one, or a timestamp outside a window. Stripe's libraries use 5 minutes ([Stripe](https://docs.stripe.com/webhooks), 2026). If the gateway re-sends old events with the old timestamp, make the window as long as its retry schedule and rely on rule 16 for replays.
    *Why:* the webhook address is public. Without the check, one POST marks anything paid.
    *Test:* no signature, a wrong signature, a signature made with another secret, a correct signature on an edited body, and a correct signature that is too old. All are refused and nothing is recorded.
15. **Know which fields the signature covers, and trust no others.** Some gateways sign the whole body. Others sign a short list of fields named inside the event. If the field that links the payment to the order (the reference) is not signed, read the transaction back from the gateway's API by its signed ID and use the gateway's own copy. Refuse an event whose signed list leaves out the ID, the status or the amount.
    *Why:* with a partial signature, a real signed event can be edited to point at another order and still pass the check.
    *Test:* a correctly signed event whose unsigned reference was changed. The handler looks the transaction up and does not confirm the other order.
16. **The same event twice does the work once.** Store the event or transaction ID before acting and skip repeats ([Stripe: handle duplicate events](https://docs.stripe.com/webhooks#handle-duplicate-events), 2026). Record "paid" before calling anything that can fail.
    *Why:* gateways retry, and an attacker can replay a captured event. Without this, one payment confirms twice, emails twice or credits twice.
    *Test:* send the same signed event twice. The second answers 200 and makes no outbound call.
17. **The return page shows a result. It never creates one.** Only the verified server-side event marks an order paid (13 rule 3). The page's status lookup says "paid" only for a transaction of this flow: your amount, your currency, a reference in your format.
    *Why:* the return address is in the visitor's hands. Anyone can open `/thanks?id=` with an ID they found, and a page that counts a sale on that pollutes the conversion data too.
    *Test:* open the return page with no ID, a made-up ID, and the ID of an approved payment for another amount. None shows "paid" or fires the purchase event.
18. **Coupons, credits and one-time links are spent in one atomic step.** One statement that marks it used only if it is unused (`UPDATE ... WHERE used IS NULL`), then act only if a row changed.
    *Why:* "read, check, then write" lets two requests sent in the same instant both pass the check. That is how one coupon is redeemed a hundred times.
    *Test:* fire the same redeem 20 times at once. Exactly one succeeds.

**Bookings** (with [12](12-booking.md))

19. **A paid slot is confirmed only by the payment, and an unpaid hold expires.** The booking stays "requires confirmation" until the verified payment event. A scheduled job releases holds that were never paid, and checks with the gateway before it cancels anything.
    *Why:* a booking confirmed by the browser is a free appointment. A hold that never expires lets one person block the calendar.
    *Test:* book and do not pay: the slot is released after the hold time. Book and pay: it is confirmed by the event alone, with the browser closed.
20. **Before a payment confirms a booking, check the booking.** It is one of the paid event types, still pending, and in the future.
    *Why:* a real payment with a reference that points somewhere else should not confirm a booking nobody paid for.
    *Test:* a valid payment event for a cancelled booking, a past one, and a free event type. None is confirmed.
21. **Limit how many unpaid holds one person can make.** Use the booking tool's own limits (bookings per day, email verification for bookers) where it has them.
    *Why:* each hold takes a slot off the calendar for its hold time. A script can keep every slot held without paying once.
    *Test:* make more holds than the limit with one email. The extra one is refused.

**Forms** (with [11](11-forms-email.md))

22. **The form mails only its configured inbox, and one visitor's text cannot add a header.** Recipient and sender come from config (11 rule 8). The reply-to is one bare address: refuse anything with a comma, a semicolon, quotes, angle brackets or a space. Strip CR and LF from every value that goes into a header.
    *Why:* an endpoint that mails where it is told is an open relay. A reply-to with two addresses sends your staff's answer to a stranger.
    *Test:* post with `to`, `cc`, `bcc` and `recipient` fields set, and a name containing `\r\nBcc: a@example.org`. One message goes to the configured inbox, with no added header.
23. **The bot check is verified on the server, once per token.** Call siteverify for every submission. A Turnstile token is valid for 300 seconds and for one use; a reused one answers `timeout-or-duplicate` ([Cloudflare](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/), 2026). If the widget sets a hostname or action, check them in the reply. Check the token before spending the visitor's rate limit.
    *Why:* the widget alone protects nothing. Spammers post straight to the endpoint with no token, or one token many times.
    *Test:* submit with no token, an invalid token and a token already used. Each gets 403 and nothing is sent.

**Codes and accounts**

24. **A code that opens something is long enough for the number of tries you allow.** Work it out: valid codes ÷ possible codes × tries an attacker can make in a year. Aim for under one in a million. Eight characters from 31 is about 40 bits: fine with a strict limit that cannot be rotated around (rule 4), weak without one. Count wrong tries for every route that accepts a code or a link token, not only the main one. Compare secrets in constant time.
    *Why:* a login code, a gift code or a pairing token is a password. Six digits with no limit falls in minutes.
    *Test:* send wrong codes past the limit on each route that takes one. All of them are refused after the limit, including a right code from that address.
25. **Nobody gives themselves a role.** Role, plan and "verified" are set on the server by a path the visitor cannot call. The signup handler ignores them in the request.
    *Why:* "make myself admin at signup" works whenever the handler saves the whole request body.
    *Test:* sign up with `role: "admin"` and `plan: "pro"` in the body. The stored account has the defaults.

## How to build it
1. Copy `templates/abuse-cases.md` into the repo as `ABUSE-CASES.md` (keep it out of the published folder, [14](14-publishing-hygiene.md)). Fill one row per rule and endpoint: not applicable (why), or the file and line of the defence and the name of the test that proves it.
2. Write the tests next to the Worker's other tests ([20](20-guardrail-tests.md) rule 6). One test per abuse case, named for the case, so a failure reads as a sentence: "webhook: a signed event edited afterwards is refused".
3. For each new test, run it once against the code without the defence (stash the fix, or point the test at the previous version). It must fail. A test that passes either way proves nothing.
4. Add `templates/tests/check-abuse.mjs` to the live checks ([20](20-guardrail-tests.md) rule 5) with the site's own endpoints.
5. Use the gateway's test mode for anything that moves money. Never prove a payment case on the live account.
6. When an endpoint is added or changes how it takes input, add its rows before it ships.

## Check
Prove it. Each line is a command or a named test with one expected result.
- `node tests/check-abuse.mjs --site https://example.com --json https://forms.example.com/contact --webhook https://pay.example.com/webhook` prints `0 failures`. It sends at most 5 harmless requests per endpoint: private files are not served, `null` and `[]` bodies get a 4xx (not a 500), an unsigned or badly signed event is refused, and another origin gets no CORS allowance.
- `grep -rnE "(sk_live|sk_test|prv_(prod|test)|whsec_|_SECRET\s*=|PRIVATE_KEY|BEGIN [A-Z ]*PRIVATE)" <published folder> <front-end source>` finds nothing. Public keys (`pk_`, `pub_`) are expected.
- `ABUSE-CASES.md` has no empty cell: every rule is "not applicable" with a reason, or names a test that exists (`grep` the test name in the test files).
- The Worker tests pass in CI, and each abuse test was seen to fail once without its defence (step 3).
- In the gateway's test mode: pay, then replay the same event (nothing changes); send an event signed with the wrong secret (refused); open the return page with a made-up ID (not "paid").
- Rate limit: one request over the limit from one address gets 429.

## Avoid
- **Checking only in the browser.** A disabled button, a hidden field, a `min="1"` attribute and a client-side price are suggestions. Detect: search the handler for fields it reads from the request and ask where each is checked.
- **Trusting a signature for more than it signs.** Read the gateway's docs for the exact signed fields before using any other field of the event.
- **A rate limit that counts whole IPv6 addresses**, or one that writes a database row for every refused request (the limit itself becomes the way to use up the quota).
- **A global lockout as the fix for guessing.** "Stop all redeems after 500 wrong tries an hour" lets anyone lock every real user out. Limit per network and make the code longer instead.
- **Failing open on a missing secret,** or sending mail anyway when the bot check's secret is not set. If the check's own service is down, sending the message tagged "unverified" is a fair trade for a contact form ([11](11-forms-email.md)); for a payment it is not.
- **Proving a payment case in production,** or leaving a test endpoint deployed with live keys ([11](11-forms-email.md) rule 10).
- **Pasting a checklist into an agent and trusting the "all clear".** Ask for the file, the line and the test for each case, then run the test. "No issues found" with no test is not evidence.
- **Publishing a weakness before it is fixed.** Findings go in the private notes until the fix is live; the public repo gets the rule, not the hole.
