# Results tracker

One file that holds every number the search and answer-engine work has produced, so each run compares against all earlier runs instead of only the last one ([21](../../standards/21-search-research.md) rule 17). Keep it in the site's **private** workspace, never in the public site repo: it holds queries, competitors and traffic.

- `results.csv`: one row per reading. Append only; a corrected number is a new row with a note, never an edit.
- `incidents.csv`: Google ranking incidents and the business's seasons. Rows tag the readings they overlap.
- A spreadsheet works too, if it keeps the same columns.

## Columns
| Column | What goes in it | Example |
|---|---|---|
| `date` | Day the reading was taken | `2026-12-09` |
| `site` | Domain | `example.com` |
| `metric` | One name from the list below | `gsc_impressions` |
| `segment` | `all`, `page:/path`, `query:text`, `query:text @/path` (one page), `cluster:name`, `prompt:id label`, `country:CO`, `channel:organic` | `page:/pricing` |
| `market` | Country and language, or device for speed | `US-en`, `CO-es`, `mobile` |
| `engine` | Tool or engine that produced it | `google`, `bing`, `chatgpt`, `gemini`, `pagespeed`, `ga4` |
| `value` | The number as the tool gave it (see conventions) | `64.5` |
| `window` | Period the value covers, both days included; blank for a point reading | `2026-10-28..2026-12-07`, `28d` |
| `run` | Which session took it | `recheck-2026-12-09` |
| `confounders` | Tags from `incidents.csv` whose dates overlap the window | `core-2026-11` |
| `source` | The file, export or report the number came from | `search/run-2026-10-27.md (Recheck)` |
| `note` | Anything a reader needs to trust or read it | `before window only 4 days` |

**Values:** plain numbers; `3/11` for counts out of a total (named in 3 of 11 prompts); ranges as the tool prints them (`1K-10K`); several runs as `79;71;76`; `yes` / `no`; `>10` for "not in the top 10". A tool that answered with nothing is `no data` ([21](../../standards/21-search-research.md) rule 16). A reading nobody took has no row: never fill a gap with an estimate.

## What to track
| Metric | Tool | Segment | Why |
|---|---|---|---|
| `gsc_impressions`, `gsc_clicks`, `gsc_position`, `gsc_ctr` | Search Console (API: Search Analytics) | `all`, each owning page, each logged query or cluster, per country on bilingual sites | The only free record of what Google showed. Rare queries are anonymized ([Google](https://developers.google.com/search/blog/2022/10/performance-data-deep-dive)), so page totals exceed query totals |
| `gsc_queries`, `gsc_queries_8plus_words` | Search Console | `all` | Breadth of what the site shows for; long questions are the AI-style searches ([21](../../standards/21-search-research.md) Check) |
| `bing_impressions`, `bing_ai_citations` | Bing Webmaster (Performance, AI Performance) | page, query | Bing grounds Copilot; AI Performance counts citations per page ([03](../../standards/03-win-the-comparison.md) After 2) |
| `ai_named`, `ai_named_share` | ChatGPT, Gemini, Perplexity, Copilot, Claude | `prompt:id`, per engine and language | Whether buyers' assistants put you on the shortlist |
| `ai_facts_right`, `ai_wrong_facts`, `ai_prices_found` | same | the brand prompt | Wrong facts cost more than not being named ([03](../../standards/03-win-the-comparison.md) After 1) |
| `google_rank`, `google_aio` | Google typed by a person, Bing Keyword Research top 10 | `query:` | Where the page sits on the results page and whether the AI Overview cites it |
| `maps_grid_hits` | Google Maps from fixed points | `query:`, market = the grid | Local businesses: share of grid points that list you ([22](../../standards/22-backlinks.md)) |
| `psi_perf`, `psi_lcp_s`, `psi_cls`, `psi_tbt_ms` | PageSpeed Insights, 3 runs, distinct query each ([10](../../standards/10-performance.md) Avoid) | page, market = device | Lab speed; record all three runs |
| `crux_lcp_s`, `crux_inp_ms`, `crux_cls` | Search Console Core Web Vitals or CrUX, once there is field data | page group | What real visitors get ([10](../../standards/10-performance.md) rule 1) |
| `conversions` | GA4 key events, booking confirmations, form sends ([19](../../standards/19-analytics-consent.md), [12](../../standards/12-booking.md), [11](../../standards/11-forms-email.md)) | `channel:`, page, `source:` | The number the rest exists for; log the lead form's "how did you find us" answers as `segment: source:<answer>` |
| `indexed_pages` | Search Console Pages or URL Inspection | `all` or a page set | A page that is not indexed cannot rank or be cited |
| `nojs_words`, `kp_volume` | curl, Keyword Planner | page, query | Context for the results; volumes may live in their own file with the same columns |

## Cadence
- **Monthly, light** (about 30 minutes, [21](../../standards/21-search-research.md) rule 9): Search Console last 28 days against the 28 before, per page and per logged query; Bing; the brand prompt per engine; conversions. Append, tag, compare.
- **Quarterly, full** ([21](../../standards/21-search-research.md) rule 10): everything monthly plus the whole prompt list (3 runs per prompt), the Google top 10 for the logged queries, PageSpeed, index coverage, keyword volumes into a new baseline (rule 15).
- **After a change:** read it 4 to 6 weeks later, same windows, same prompts, same queries.

## Confounders
1. Add each Google incident to `incidents.csv` from [status.search.google.com](https://status.search.google.com/summary) (feed: `status.search.google.com/en/feed.atom`) with `type: rollout` and its start and end dates. An announcement is not a rollout: a core update can be preannounced weeks before it starts (the December 2026 one was announced on Nov 24 for "December"). Tag it only once Google posts the rollout dates.
2. Add the business's seasons as `type: season` with the site (tax season, school year, holidays, pay dates).
3. Every row with a window gets the tags of every incident and season that overlaps it. A point reading of Google results gets the rollouts between it and the reading it is compared with.
4. A comparison across a rollout is "confounded": keep the planned window, and add a second cut that starts after the rollout ends, labelled ([21](../../standards/21-search-research.md) Measure).

## Comparing runs
- **Per day, never totals,** when windows differ in length, and count days from the property's first data, not from the start of the window you asked for.
- **Same thing each time:** the same prompts word for word, engines, language, logged-out state, queries and pages. A new prompt or query is a new baseline: log it, compare it only from its second reading.
- **Re-read recent days instead of reusing an old export.** Search Console revises recent data: in one run the first 9 days of a new property read 18 impressions the day after and 89 six weeks later.
- **Too small to read:** under about 100 impressions per window, or a handful of clicks, report the numbers and make no claim; the 21 rule 9 table starts at 100.
- **AI answers:** a rate over 3 runs per prompt ([03](../../standards/03-win-the-comparison.md) After 1); one run is a single sample, so say so in `note`.
- **One change per page between readings** ([21](../../standards/21-search-research.md) Avoid); write the change and its date in the search log so the tracker row can name it.

## From the tracker back to the guide
The tracker is also how the standards get tested ([21](../../standards/21-search-research.md) rule 18). At the end of each run:
1. For every series with two or more readings, write one line: first reading, latest reading, what changed on the page in between, and any confounder.
2. A change that moved its number, or did not after 4 to 6 weeks, goes into the standard it tests: in the rule's *Why:* as evidence, in Avoid, or as a changed step. Generic wording, no site names.
3. Put the tracker row's `run` id in the commit message of that guide change, and the changed standard's number in the `note` of the row that proved it, so each side points at the other.
4. Single readings, confounded windows and series under about 100 impressions wait for the next run.

## Check
- Every row has `date`, `site`, `metric`, `value` and `source`; every row with a window has its overlapping incident tags.
- The newest row is under 6 weeks old (monthly loop) and every quarterly metric under 4 months.
- `grep -c "" results.csv` only grows between runs (append only).
