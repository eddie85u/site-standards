# 11 · Forms and email
**Applies to:** sites with a contact form or email on their own domain (almost every site).

## Why
The contact form is where the money is. It has to work every time, keep spam out, and its emails have to land in the inbox instead of the spam folder.

Inboxes now check that mail really comes from the domain it claims to come from. Three DNS records prove it:
- **SPF:** which servers may send for you.
- **DKIM:** a signature on each message.
- **DMARC:** what to do with mail that fails.

Gmail requires them from anyone sending over 5,000 messages a day, and after it began requiring basic checks on all mail, unverified messages fell 75% ([Google, 2023](https://blog.google/products/gmail/gmail-security-authentication-spam-protection/)). Without them, anyone can send email pretending to be you, yet 52% of top domains still publish no DMARC record ([EasyDMARC, 2025](https://betanews.com/2025/05/29/less-than-eight-percent-of-top-domains-implement-the-toughest-dmarc-protection/)).

## Rules
1. **Server-side handling:** forms post to a Worker (or function) you control, which validates input, rate-limits, and sends the email or stores the lead. No secrets or signatures in browser code.
   *Why:* anything in the browser can be read and replayed, so keys and validation in front-end code protect nothing.
2. **Spam:** Cloudflare Turnstile (free, no puzzles for most people) verified server-side, plus a hidden honeypot field.
   *Why:* a token checked only in the browser is decoration; spammers post straight to the endpoint.
3. **Confirmation:** a clear on-page success state (or thank-you page with `noindex`), and an error message with an alternative contact route if sending fails.
   *Why:* a form that fails silently loses the lead and the visitor never knows to call instead.
4. **UTMs and page of origin** travel with the submission (standard 19, rule 7).
5. **Worker config in the repo:** `wrangler.toml` holds routes, cron and non-secret vars; secrets live in the platform's secret store; deploys run from CI, not from one person's PC.
   *Why:* settings that live only in a dashboard are lost the day someone redeploys from code.
6. **Email authentication** for every domain that sends mail (including form notifications):
   - exactly one SPF TXT record, under 10 DNS lookups, listing only senders in use
   - DKIM enabled for each sender (Google Workspace, Zoho, Resend, etc.)
   - DMARC: start at `p=none` with reports (Cloudflare DMARC Management is free), move to `p=quarantine` after a few weeks of clean reports, then `p=reject`
7. Domains that never send email publish `v=spf1 -all` and `p=reject` so nobody can spoof them.
   *Why:* otherwise anyone can send mail as that domain, and parked domains are a favourite for phishing.
8. **The form Worker mails only addresses in its own config.** Sender and recipient come from the Worker's settings, never from the request. With Cloudflare's `send_email` binding, lock it in `wrangler` config with `destination_address` (one address) or `allowed_destination_addresses` ([Cloudflare](https://developers.cloudflare.com/email-routing/email-workers/send-email-workers/)). A copy to the visitor, if any, is a fixed template sent only after Turnstile passes and within the rate limit. Sending to verified destination addresses is free on every plan; mail to any address goes through Email Service, which needs Workers Paid ([Cloudflare](https://developers.cloudflare.com/email-service/api/send-emails/workers-api/), 2026).
   *Why:* an endpoint that mails whatever address it is handed is an open relay. Spammers send through your domain, its reputation drops, and your own lead notifications start landing in spam.
   Since 2026-11-24, Email Sending works on Workers Free, but only to verified addresses in your own account; mailing the visitor needs Workers Paid (3,000 emails a month included, then $0.35 per 1,000). Cloudflare now calls `send_email` on a routing-only domain the "legacy path": it still works, and onboarding the domain for sending only adds analytics and bounce events ([changelog](https://developers.cloudflare.com/changelog/post/2026-11-24-email-sending-workers-free/), [pricing](https://developers.cloudflare.com/email-service/platform/pricing/)).
9. **Every Worker gets an independent security review,** not only the payment ones ([13](13-payments.md)): contact, booking and webhook Workers too, before they go live and after any change to how they handle input, secrets or email. Use Cloudflare's [security-audit skill](https://github.com/cloudflare/security-audit-skill), run in a sandbox since it executes code, and fix or write down each finding.
   *Why:* a form Worker is a public endpoint that holds secrets and sends mail as your domain. Two of our contact Workers served a public diagnostics page that showed details of their setup until late 2026; neither was a payment Worker, so neither had been through the audit 13 asks for.
10. **A test copy of a Worker never holds a live key between tests.** A test Worker (a copy under another name, used to try a booking or payment path) holds the gateway's test keys. When a test must use a live account, set the live key for that run and delete it right after (`wrangler secret delete`). Name secrets by mode (`GATEWAY_KEY_TEST`, `GATEWAY_KEY_LIVE`), so `wrangler secret list` shows which mode a Worker holds without reading any value.
    *Why:* a forgotten test Worker with a live key is a second production endpoint that nobody watches: it can confirm bookings, charge or refund through the real account, and its logs and debug routes get none of the care the real one does.

## Check
- Submit the form on the live site: email arrives, lead shows the UTMs, Turnstile token is verified (test with an invalid token: rejected).
- Post to the endpoint with an extra `to` or `email` field set to another address: the notification still goes only to the configured inbox.
- mail-tester.com or MXToolbox: SPF, DKIM and DMARC pass.
- Each Worker has a dated security-audit run in its TODO.md or AGENTS.md, after its last change to input, secrets or email handling (rule 9).
- `wrangler secret list --name <test-worker>` shows no `*_LIVE` secret outside a test run (rule 10).
- The form's abuse cases ([24](24-abuse-cases.md) rules 4, 6, 22 and 23) each have a passing test: no relay, no added header, no reused token, a 4xx for a body that is not an object.
- `dig TXT example.com +short | grep spf` returns one record.

## Avoid
- Two SPF records (both become invalid).
- SPF still including a service you stopped using (for example an old email-routing setup).
- Forms that `mailto:`: unreliable and expose the address to scrapers.
- Deploying Workers from a laptop with settings that exist only in the dashboard. Capture them first, test on a separate Worker name, then switch.
- Loading the Turnstile script with the page. On two contact pages it raised mobile LCP by 1.2 to 1.6 s (PageSpeed, 2026-11-15) while TBT stayed 0: the script and its iframe compete with the hero for bandwidth. Load it when the form comes within about 200px of the screen or the visitor touches it, and let a submit wait a few seconds for the token. Reserve the widget's 65px with `min-height` and `line-height: 0` (on a text line it renders 7 to 10px taller and shifts what's below).
- Turning on server-side token checks before visitors have the new form script. If the site caches JS (for example 4 hours), a cached old script posts without a token and loses the lead: ship the form first, deploy the Worker that requires the token after the cache has expired. If siteverify itself is unreachable, send the message tagged as unverified rather than dropping it.
- Auto grid tracks or a wide card padding around the Turnstile box: it is a fixed 300 px, so on 344 to 360 px phones the track grows to fit and the whole page scrolls sideways. Use `minmax(0, 1fr)` tracks and a slimmer gutter and card padding under 400 px (2026-12-10).
- Debug or diagnostics routes (`/diag`, `/health` with config) left open on a public Worker. Gate them behind a secret token or remove them.
- A test Worker left deployed with a live key after the test (rule 10).

