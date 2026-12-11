# Abuse cases: {{SITE_NAME}}

Copy to the repo root as `ABUSE-CASES.md` (repo only, never published). One row per rule of site-standards 24 and per endpoint it applies to. No empty cells: write "n/a" with the reason, or the defence (file and line) and the test that proves it. Update it in the same change that adds or changes an endpoint. Open weaknesses do not go here if the repo is public: keep those in private notes until the fix is live.

Endpoints: {{ENDPOINT_LIST}} (for example `POST /contact`, `POST /checkout`, `POST /webhook`, `GET /status`).

Last full review: {{DATE}}.

| # | Abuse case | Endpoint | Defence (file:line) or n/a (why) | Test that proves it |
|---|---|---|---|---|
| 1 | Price, currency, quantity, role, recipient or redirect changed in the request | | | |
| 2 | Another ID in the URL shows someone else's record; IDs can be counted | | | |
| 3 | `/admin`, `/debug`, `/diag` answer without their secret | | | |
| 4 | No rate limit, or one an attacker rotates around (full IPv6 addresses) | | | |
| 5 | The provider's webhook is rate limited | | | |
| 6 | `null`, `[]`, a string, broken JSON or a huge body crashes the handler | | | |
| 7 | Errors show a stack trace, a path or an upstream body | | | |
| 8 | A missing or empty secret weakens the check instead of stopping it | | | |
| 9 | CORS echoes any origin or allows `*` with cookies | | | |
| 10 | A return or `next` parameter redirects off the site | | | |
| 11 | Script, SQL, mail header or prompt text in a field is treated as code; unsafe upload | | | |
| 12 | `.env`, `.git`, config or a secret is served or in front-end code | | | |
| 13 | Payment accepted at another amount or currency, or a negative quantity | | | |
| 14 | Webhook with no signature, a wrong one, an edited body or an old timestamp | | | |
| 15 | A signed event with its unsigned fields edited (reference) | | | |
| 16 | The same signed event sent twice does the work twice | | | |
| 17 | The return page marks or shows "paid" from the URL alone | | | |
| 18 | One coupon, credit or one-time link redeemed twice by two requests at once | | | |
| 19 | Booking confirmed without payment; an unpaid hold never expires | | | |
| 20 | A real payment confirms a cancelled, past or unpaid-type booking | | | |
| 21 | One person holds every slot without paying | | | |
| 22 | The form mails an address from the request, or a field adds a mail header | | | |
| 23 | Bot-check token missing, invalid or reused is accepted | | | |
| 24 | A code or link token can be guessed within the allowed tries | | | |
| 25 | Signup or profile update sets its own role or plan | | | |

## Live probe
`node tests/check-abuse.mjs --site {{SITE_URL}} {{PROBE_FLAGS}}` prints `0 failures`. Last run: {{DATE}}.
