# 21 · Search and answer-engine research
**Applies to:** every site. Research before writing pages; run the Search Console loop monthly once the site has data. The playbook in How to build it runs end to end with free tools only.

## Why
One routine works for Google, Bing and the AI assistants (ChatGPT, Claude, Perplexity, Copilot, Gemini): find what buyers type and ask, give each question one page or section that answers it, then read Search Console to see what worked and change one thing at a time. It costs nothing but time. [03 Win the comparison](03-win-the-comparison.md) covers the buying questions and AI prompt runs; this standard is the full research toolkit, the playbook an agent follows on any site, and the monthly loop that keeps pages improving after launch.

Most pages never get a single visit from Google: 96.55% of 14 billion pages in one study ([Ahrefs, 2023](https://ahrefs.com/blog/search-traffic-study/)). The three reasons it found are the ones this routine fixes:
- nobody searches for the topic (research fixes it);
- no other site links to the page ([22 Backlinks](22-backlinks.md) fixes it);
- the page is the wrong kind of answer for the search (research fixes it).

Position alone is not the goal either. In one large study the first result got 27.6% of clicks, about ten times the tenth ([Backlinko with Semrush data](https://backlinko.com/google-ctr-stats), data from about 2022, before AI Overviews), and when Google shows an AI summary, clicks on results roughly halve ([Pew, 2025](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/)). So the loop also rewrites titles that rank but do not get clicked.

On a site in two languages, each language is its own market:
- buyers use different words, so the second language gets its own research, not a translated keyword list;
- Google's spam rules name pages churned out by automated translation, with little added, as abuse (rule 1).

## Free research tools
Limits checked 2026-10; vendors change them often. The first rows did the work on three sites, in two languages; the rows marked *untested* were not used in those runs. They may still pay off, so a run that has time tries one and notes in its closing note whether it changed a cluster or a page.

| Tool | What it gives | Free limit |
|---|---|---|
| Google autocomplete, People Also Ask, Related searches | Seed plus `vs`, `cost`, `for`, `near`, `alternative`, a to z, in a private window; which page type ranks | No fixed quota; a few hundred scripted calls from one IP get a robot check (2026) |
| Google Search Console → Performance | Real queries that already show the site: impressions, clicks, CTR (click-through rate), position; filters by page, country and query | 16 months of data; the screen exports 1,000 rows ([Google](https://developers.google.com/search/blog/2022/10/performance-data-deep-dive)); the Search Analytics API returns up to 25,000 rows per request ([Google](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)) |
| Search Console platform properties | For each Instagram, TikTok, X or YouTube account the business runs: the Google searches that lead to its posts, clicks, impressions, and impressions in AI features. Add each account as its own property (Add property → the platform); a property group then shows site and social together. Ownership is rechecked, and the reports pause if the login link expires ([Google](https://support.google.com/webmasters/answer/17148418), global since 2026-07-29) | Free; Google Search, Discover and News only, not views on the platform |
| Bing Webmaster Tools → Keyword Research | Bing impressions by country and language, plus the site's own Bing queries, and the top 10 URLs ranking for each keyword ([Practical Ecommerce](https://www.practicalecommerce.com/using-bings-keyword-research-tool)): the results-page check an agent can run (rule 4). Bing grounds Copilot answers | Free with a verified site. Volumes are small for niche B2B terms, often none at all outside the US. The language list has regional variants only (no Spanish for every country): pick the closest one and say so in the log |
| Google Keyword Planner | Volume ranges and related terms from Ads data, per language and location | Free with a Google Ads account, no campaign needed; an agent cannot create the account, so the owner sets it up first. A new account (2026) goes through a first-campaign wizard: skip every campaign step and decline the linking steps. Keyword Planner still opens only after billing setup (a card on file and a small temporary authorization); nothing is charged while no campaign runs. Afterwards, check Campaigns shows 0. Check the location and language filters before reading any number: each new lookup starts in the account's own country and in all languages, and in a saved plan's view the language filter may not open (2026-10); when it does not, write "all languages" next to the numbers in the log. Low-spend accounts see ranges ("1K–10K"), not numbers ([Search Engine Land](https://searchengineland.com/google-officially-throttling-keyword-planner-data-low-spending-adwords-accounts-255795), 2016). "Competition" means advertiser bidding, not ranking difficulty |
| `check-live.mjs` (this repo) | Crawl of the live site from its sitemap: status codes, redirect hops, titles, descriptions, canonicals, one H1, robots, pages missing from the sitemap, inlinks per page and orphans | Free; one URL at a time, for sites of tens to a few hundred pages |
| lychee | Broken internal, external and `#fragment` links in the built HTML | Free, open source, MIT or Apache 2.0 ([lychee](https://github.com/lycheeverse/lychee)) |
| `check-site.mjs` (this repo) | Titles, descriptions, canonicals, one H1, hreflang, alt, broken internal links, orphan pages, sitemap URLs without `lastmod` | Free ([20](20-guardrail-tests.md)) |
| Google Trends (*untested*) | Relative interest over time and by region; compares 2 or 3 phrasings; seasons. Worth trying where a business is seasonal or two phrasings compete | No limit. An index from 0 to 100, not volumes |
| AlsoAsked (*untested*) | People Also Ask questions as a tree. Worth trying for FAQ groups | 3 searches a day, no account ([AlsoAsked](https://help.alsoasked.com/en/articles/6577966-how-can-i-get-free-searches)) |
| Semrush free account (*untested*) | Keyword Overview, Keyword Magic Tool. Worth trying where Keyword Planner is not available | 10 reports a day across all tools ([Semrush](https://www.semrush.com/kb/856-subscription-plans-comparison)) |
| Ahrefs free tools (*untested*) | Keyword Generator (Google, Bing, YouTube, Amazon); for your own verified sites, Site Audit and Site Explorer. Worth trying for backlinks once the site has some | Site Audit 5,000 crawl credits per project a month; Site Explorer shows the top 1,000 backlinks ([Ahrefs](https://ahrefs.com/webmaster-tools)) |

## Rules
1. **Start from 5 to 10 short seeds per site and per language:** the service, the problem, the buyer, the place. Research each language on its own, in the country you sell to:
   - Keyword Planner and Trends set to that language and location;
   - Google results with the country and language set (search settings, or `&hl=es&gl=co` at the end of the results URL);
   - Search Console filtered by Page (the language's folder or URLs) and by Country;
   - the AI prompt list from [03](03-win-the-comparison.md) written the way those buyers ask, not translated.

   *Why:*
   - Buyers in another language use different words, not translations; a translated keyword list targets searches nobody makes.
   - The owning page for a cluster can differ by language, and some clusters exist in one language only.
   - Google's spam policies list pages generated from other content through automated transformations, translating included, with little value added, as scaled content abuse ([Google, 2026](https://developers.google.com/search/docs/essentials/spam-policies)). A reviewed page written for the local buyer is the opposite of that.
2. **Collect the voice of the customer:** sales-call notes, email and chat questions, lead-form answers, Reddit and forum threads where buyers ask for a recommendation, and 3- and 4-star competitor reviews. Copy exact words. Agents usually cannot fetch Reddit or forums, and web search returns vendor blogs instead, so the owner supplies call notes, objections and form answers at step 0. When the owner has nothing written, ask for ten minutes dictated on five questions: who buys, what they compare you with, what they ask first, why they almost didn't buy, and why they chose you.
   Forum threads are still untested: no run in 2026-10 could read them (fetch blocked). A future run tries them through a person's signed-in browser or a reader that has access, and notes whether they added a cluster or an objection the owner's notes missed.
   *Why:* these phrases are what buyers actually type and ask an assistant, and the "almost happy" reviews list the objections a page must answer. In three runs only one owner had notes ready, dictated, and they set that site's fit line and price wording.
3. **Keep one search log per site** (a private sheet): query, language, source, intent, cluster, owning page, change made, date, recheck date. Never in the public repo.
   *Why:* without the log nobody can tell which change moved which number, and the next session repeats work.
4. **Cluster, then give each cluster one owner.**
   - Group queries that one answer satisfies ("bookkeeper cost", "how much is outsourced bookkeeping").
   - When unsure, search both queries in a private window in the target country. If most of the top 10 results are the same pages, they share an owner; if the results differ, they are two clusters. An agent uses Bing Webmaster → Keyword Research instead, which lists the top 10 URLs per keyword: search engines block scripted and automated result pages (Avoid).
   - A big cluster (a service, role or location) gets a page; a small one gets an H2 section or a FAQ group on the closest page. Never one page per phrasing.
   - Comparison queries ("X vs Y", "alternatives to X") get their own owner under [03](03-win-the-comparison.md) During rule 8. Branded queries are tracked apart from the rest.
   - Match the kind of page the top 10 already shows (a service page, a comparison list, an article, a directory). If every result is a kind of page you can't honestly be, don't write one for that query; earn a place on those pages instead ([22](22-backlinks.md)).

   *Why:* two pages competing for one query split the signals and both rank lower; pages per phrasing are what Google calls scaled content abuse ([Google](https://developers.google.com/search/docs/essentials/spam-policies)). The results page shows how Google itself groups two phrasings, which no tool's guess beats.
5. **Write the owner in the buyers' words.**
   - One H1 for the cluster's main intent; H2s are the sub-questions as buyers phrase them.
   - Answer in the first one or two sentences under each H2, then add detail.
   - Titles and descriptions follow [05 Search basics](05-search.md) rule 1. On comparison and "best" queries the title starts with the query's own words, then one concrete promise (a count, a price ceiling); add the year only if the prices and facts on the page were checked that year.
   - In your own "best X" or comparison page, don't put yourself first by default: rank by the buyer's criteria, say where you fit, and say plainly where a rival is the better choice.

   *Why:* featured snippets and assistants quote a short, direct answer; a section that opens with background gets skipped for one that opens with the answer. Assistants also favour lists that read as fair: a self-ranked #1 with no trade-offs reads as an ad, and visitors notice it too.
6. **FAQ groups carry FAQPage JSON-LD with the same visible text** ([06 Structured data](06-structured-data.md)).
   *Why:* Google shows FAQ rich results only for well-known government and health sites since August 2023 ([Google](https://developers.google.com/search/blog/2023/08/howto-faq-changes)), but the questions still answer real queries, and Bing and assistants read the markup.
7. **Link and label every owner.**
   - Internal links from related pages use words from the cluster. Each quarter, list your pages with the most clicks and add a link from each to the commercial page it supports, with that page's main query words as the anchor. Never use the same anchor for two different pages.
   - The owner links to each supporting page or section in its cluster, and each one links back.
   - Every owner is reachable from the navigation or a hub page ([05](05-search.md) rule 10).
   - One llms.txt line per owning page with its plain answer ([07 AI visibility](07-ai-visibility.md)).
   - The same facts appear on the page, in JSON-LD, in llms.txt and in the Business Profile.

   *Why:* anchor text tells Google what the target is about, the pages that already earn visits pass the most to the pages that earn money, and one anchor pointing at two pages tells Google neither owns the query ([Google](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)), and assistants trust facts they find in several places.
8. **Copy changes follow the site's approval rule.** Headings, titles, descriptions and FAQ entries are visitor-facing copy: show before and after, and on regulated sites check every word against the site's banned-terms list ([18 Privacy and compliance](18-privacy-compliance.md)). On bilingual sites, both languages are shown.
   When the searches with the most demand use words the site may not use (by law, platform policy or the owner's own rules), log them with a "banned" flag and map each to the allowed cluster that answers the same need. The word stays off every page, title, alt text and structured data.
   *Why:* a search tweak that adds a banned claim can cost more than the ranking it wins. In one run the largest search in the category used a banned word; the page answered the need in allowed words instead, which is the only version that survives an ad review or a regulator reading the page.
9. **Run the Search Console loop monthly.** Performance → Search results, last 3 months, Queries and Pages tabs (per language on bilingual sites). Export to the log and apply the first row that matches. The thresholds suit a small site; raise them as traffic grows.

   | If | Then |
   |---|---|
   | Impressions ≥ 100, position 8 to 30, no section answers it | Add an H2 section on the owning page (or rename a close H2 to the query's words); add a FAQ entry if it is a question |
   | Impressions ≥ 100, position 8 to 30, the page already answers it | Strengthen that section: answer first, add specifics, add 2 or 3 internal links to it |
   | Position 1 to 10, CTR below half of what your other pages get at that position | Rewrite title and description: query words first, a reason to click (price, place, fit). Leave the content alone |
   | A cluster with ≥ 300 impressions and no owning page | Propose a new page |
   | Two of your URLs swap places for one query | Pick one owner, move the content there, link the other to it |
   | A question appears twice or more (Search Console, forms, calls, People Also Ask) | Add it to the owning page's FAQ group, with JSON-LD |
   | A Spanish query lands on the English page (or the reverse) | Check hreflang and canonicals ([05](05-search.md) rule 4), then whether the right-language page answers it |
   | Position 1 to 3, CTR on par | Leave it |

   *Why:* one change per page, then 4 to 6 weeks of waiting, is the only way to know what worked. Compare the 28 days before with the 28 days after; changing several things at once makes the result unreadable.

   **Per page, for the pages with the most impressions:** Performance → Search results → filter Page = the URL → Queries tab, last 3 months → export. Group the queries by the question behind them, then list the groups the page does not answer yet. Each becomes a section or a FAQ entry on that page (the first two rows of the table), in the buyers' words (rule 5). Skip pages changed in the last 60 days: their queries still reflect the old page.
   *Why:* the queries a page already shows for are what Google already thinks it is about; the groups it does not answer are the sections that most often lift it, and they come from real searches rather than a tool's guess.
10. **Cadence:**
    - Monthly, 30 minutes: rule 9, each reading appended to the tracker (rule 17), lessons written into the standards (rule 18).
    - Quarterly, 2 to 3 hours: redo the research (rule 1), refresh clusters, rerun the AI prompt list from [03](03-win-the-comparison.md), the competitor check (rule 13), the page inventory (rule 14), the link check (How to build it, steps 1 and 10) and link reclaiming ([22](22-backlinks.md) rule 8).
    - Yearly: review every title and description.
11. **Write owners in this order:**
    1. Buying queries: price, "for <buyer>", "near", "vs", "alternative".
    2. Clusters where the top results are weak: forum threads, thin directory pages, results in the wrong language or country.
    3. Learning queries that lead to the service.

    Within each group, clusters closest to what the business sells most come first.
    *Why:* the free tools give volume ranges and no real difficulty score, so the results page itself is the best free difficulty check. A small site wins on specifics, not on volume.
12. **Advice pages say who wrote them and how.** A byline with name and role, a link to an author section or page with real credentials, the date, and a line on how the content was made (from client work, from a dated source, AI-assisted and reviewed by whom). Mark it up as `Article` ([06](06-structured-data.md) rule 7). Service pages, written by the business, need no personal byline. On regulated sites the credentials wording passes the banned-terms list.
    *Why:* Google strongly encourages accurate bylines where readers expect them, asks whether AI use is disclosed where readers would expect it, and treats invented authors as deceptive ([Google, 2026](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)).
13. **Check competitors' pages for free.** Take the 3 competitors that the results and the [03](03-win-the-comparison.md) prompt runs name most. Read each one's `/sitemap.xml` (linked from its `/robots.txt`), or search `site:competitor.com` when there is none. Map their pages to your clusters and log the clusters they own and you do not. Then decide each one under rule 11; never copy their page list.
    *Why:* a competitor's sitemap is its own page inventory, free and complete, and shows which questions it found worth a page.
14. **Inventory your own pages every quarter.** Each indexable page maps to one cluster in the log. A page with no impressions in Search Console's 16 months and no cluster is merged into the closest owner with a 301 ([05](05-search.md) rule 6), or rewritten for a cluster that has no owner.
    *Why:* weak pages that overlap an owner split its signals (rule 4), and 16 months is the longest window of free data there is.
15. **One keyword baseline file per site, written before any recheck.** In the site's private workspace, `search/keywords-baseline-YYYY-MM.md`: each tracked query per language, its volume with the tool, location, language filter and date it came from, the site's position and the top competitors on that date, and the bid range where the tool shows one. The recheck compares against this file, so it is written before the change it will measure and never edited afterwards; the next baseline is a new file.
    *Why:* a recheck can only say what changed if "before" was written down the same way for every site. In one review, one site had a baseline file and two had only the search log, so their results could not be compared on volumes or competitors.
16. **Never write a search volume no tool returned.** Every number in the log and the baseline names its source (Keyword Planner range, Bing Keyword Research, Search Console impressions). Where no tool gives one, write "no data", never an estimate or a "typical" figure.
    *Why:* language models produce plausible volumes on request, and a guessed number in a sheet looks exactly like a measured one. Pages then get built for searches nobody makes.
17. **Keep one results tracker per site, and append every reading to it.** Start from [`templates/tracker/`](../templates/tracker/): one long CSV, one row per reading (date, metric, segment, market, engine, value, window, run, confounders, source, note), plus a list of Google incidents and the business's seasons that tag each row they overlap. Seed it from every earlier note and log before the first monthly loop; after that, each loop appends (rule 10). A reading nobody took has no row.
    *Why:* run notes compare each run with the one before, so a slow trend or a reversal stays invisible, and a later run cannot find the numbers an earlier recheck was meant to compare against. In one review, three sites had their October baselines spread over run notes, logs and a results page, and one site's first 9 days read 18 impressions the day after and 89 six weeks later: only a dated row per reading, with its source, shows which number to trust.
18. **Each run ends by writing what the tracker taught into the standards.** After appending (rule 17), compare every series with all its earlier readings, not only the last one. A change that moved its number across two readings, or failed to after 4 to 6 weeks, is a lesson: write it into the standard it tests, as evidence in that rule's *Why:* (the number, the window, any confounder), as an Avoid entry, or as a changed step, in generic wording. A rule the readings contradict is rewritten or removed, with the readings as the reason. A single reading, a confounded window or under about 100 impressions teaches nothing yet: leave the rule alone. The run's closing summary lists each standard changed and the tracker series behind it, or says "no lessons this run".
    *Why:* the tracker and the guide only improve each other when the step is written down. Numbers that stay in a tracker change nothing on the next site, and a rule that no reading has tested is still a guess. In one review, two weeks after a round of fixes on three sites, several lessons from that work were in no standard, and the next session would have started from the old rules.
19. **Read Search Console through a fixed set of query filters, monthly.** A filter is a pattern (a regular expression, "regex") pasted into Performance → Add filter → Query → Custom (regex); it cuts the query list down to one kind of search. The full set, with Spanish versions, is [`templates/search-console-filters.json`](../templates/search-console-filters.json). The core:

    | Filter | Pattern (English part) | What it reveals | How to act |
    |---|---|---|---|
    | Questions | `^(who\|what\|when\|where\|why\|how\|which\|can\|could\|should\|would\|will\|do\|does\|did\|is\|are\|was\|were\|has\|have)\b` | Questions already asked | Heading or FAQ entry on the page that shows, answer in the first sentence |
    | Long | `^(?:\S+\s+){7,}\S+$` (8+ words; `{4,}` for 5+ on a site with few impressions) | Conversational and AI-style searches | Read each as a brief and answer it in plain sentences |
    | First person | `^(we\|we're\|our\|i\|i'm\|my)\s` | Buyers describing their own case | Each recurring need becomes a FAQ or section in the same words |
    | Definition | `\b(what is\|what are\|define\|meaning\|means\|stands for)\b` | "What is X" | One-paragraph definition on the owning page |
    | Comparison | `\b(vs\|versus\|compare\|alternatives?\|competitors?\|instead of\|better than\|difference between)\b` | Buyers comparing | A comparison section near the top; a page once a pair repeats |
    | Best and reviews | `\b(best\|top\|recommended\|reviews?\|ratings?\|legit\|worth it\|testimonials?)\b` | Shortlist and trust searches | Proof on the page, listings ([22](22-backlinks.md)) |
    | Price | `\b(prices?\|pricing\|costs?\|fees?\|rates?\|how much\|per month\|cheap\|affordable)\b` | Price intent | A price or "from" price high on the page, the cost question in the FAQ |
    | Places | `(^\|\s)(near me\|nearby\|<your cities and countries>)(\s\|$)` | Place intent | Place in title and H1, the location page, map profiles |
    | AI words | `\b(chatgpt\|gpt\|claude\|gemini\|copilot\|perplexity\|ai)\b` | Searches naming assistants | Feeds [03](03-win-the-comparison.md) |
    | Brand, non-brand | the name and its misspellings; the same pattern with "Doesn't match regex" | Whether the home page wins the name; demand earned without it | Add misspellings; non-brand is the number to grow |

    Three reads need no regex. **Striking distance:** position 8 to 20, sorted by impressions ([05](05-search.md) rule 14). **Page three:** position over 20, sorted by impressions; click each query and open the Pages tab. If the page shown is not about that search, the site has no page for it, and a cluster with enough impressions gets one (rule 9 table). **Shown, never chosen:** Pages tab, 0 clicks, sorted by impressions; rewrite the title only where the position is 1 to 10.

    Write patterns for RE2, the regex engine Search Console uses ([Google](https://support.google.com/webmasters/answer/7576553), [RE2 syntax](https://github.com/google/re2/wiki/Syntax)): no lookahead, lookbehind or backreferences, and `\b` only treats ASCII letters as word characters. In Spanish and other accented languages use `(^|\s)(...)(\s|$)` around the list and classes like `qu[eé]`, because buyers type with and without accents. Through the API the same patterns go in `dimensionFilterGroups` with operator `includingRegex` or `excludingRegex` ([Search Console API](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)); an invalid pattern returns HTTP 400, which makes the API the validity test.
    *Why:* each filter is a question about buyers that the raw list hides, and the same set every month shows what is new. In one run over three months of data on three small sites, the first-person and 8+ word filters were the most useful on the site with the most data: they surfaced buyer briefs sitting on page one with no clicks, almost all on one service page, each a ready FAQ, and the page-three read found one topic split over four pages, none of them about it. On the two younger sites the filters matched almost nothing: Search Console hides rare queries, so below about 50 listed queries read pages, not patterns. A pattern with `qué\b` returned nothing for "qué es" until the boundary was rewritten, which a silent zero does not tell you. The comparison, review, price and year filters returned little on all three sites; they stay in the set because they cost one call each and show the day that demand appears.

## How to build it
The playbook. An agent can run it on any site, in this order, with nothing but the free tools above, a browser and a shell. Steps 1 to 10 change nothing on the live site; all copy changes wait for the owner's approval (rule 8).

0. **Prepare.** Read the site's AGENTS.md and TODO.md: languages, approval rule, banned-terms list, published folder, deploy rule. Work on a branch, in its own git worktree when another session or person may use the same checkout (in two runs another session switched or held a branch in the shared checkout). Open the private search log (rule 3) and check access to Search Console, Bing Webmaster and GA4. Ask the owner up front for what an agent cannot get alone: a Google Ads account for Keyword Planner (it needs a card on file, see the table), dashboard access where there is no API, and the voice-of-the-customer material in rule 2.
1. **Baseline crawl.**
   - `node tests/check-site.mjs --root <published folder> --domain <domain>` (failures, then orphan and sitemap warnings). Run the current `templates/tests/check-site.mjs` from this repo too: a site's copy can be older than the template and miss a check (in one run it did not warn on a sitemap with no `lastmod`).
   - `lychee --root-dir "$(pwd)/<published folder>" --include-fragments --fallback-extensions html --index-files index.html "<published folder>/**/*.html"` checks internal, external and `#fragment` links. The two fallback flags resolve clean URLs (`/contact` served from `contact.html`, `/roles/` from `roles/index.html`); without them every clean internal link is reported missing.
   - `node tests/check-live.mjs https://<domain>`: status codes, redirect hops, titles, descriptions, canonicals, H1s and orphans on the live site.
   - The Check commands of [05](05-search.md), [07](07-ai-visibility.md) and [14](14-publishing-hygiene.md) against the live domain.
   - Search Console → Pages (or URL inspection through the API): why each page is not indexed.
   - The no-JavaScript text check from [07](07-ai-visibility.md) Check on every owning page: the prices, services and FAQ answers must be in the delivered HTML. Every crawler above can pass while this fails, because they read structure, not whether the selling text is there. In one run the delivered page held about 220 words and no price, all checks were green, and two assistants told buyers the site published no prices while an engine that renders JavaScript quoted them correctly.
   - Run it on one page of each template (home, a service page, the FAQ, reviews), not one page per site. In another run the service pages were pre-rendered and passed, while the FAQ page delivered none of its 21 questions and the home page none of its service cards. Text inside fade-in ("reveal") elements also needs a `<noscript>` style, or it is in the HTML but invisible to anyone without JavaScript.

   Output: technical fixes, listed in TODO.md before any copy work.
2. **Research per language** (rules 1 and 2). Before a recheck, write the baseline file first (rule 15), with the tools in the table: seeds, autocomplete and People Also Ask, Trends, Keyword Planner, the voice of the customer.
3. **Search Console and Bing pass** once there are about 3 months of data: export Queries and Pages for the last 3 months, per language, apply the table in rule 9, and run the per-page export (rule 9) on the pages with the most impressions. With less data, add the queries to the log as seeds for step 2 and skip the table.
4. **AI prompt runs** per language ([03](03-win-the-comparison.md) Before step 6). Copy every cited outside page into the log; they feed step 12. Log every wrong fact an assistant states about the business; step 13 handles them. Run the brand prompt with the price question (03 Before step 6) in at least one engine that renders JavaScript and one that does not: if only the rendering one finds the prices, step 1's no-JavaScript check failed.
5. **Competitor check** (rule 13).
6. **Cluster and assign owners** (rule 4, including the results-page test), then put them in order (rule 11).
7. **Brief each owner** before writing it. One block per owning page, in the log:
   ```
   Cluster and language:
   Intent:            learning | choosing | doing | branded
   Page type that ranks (from the top 10):
   Owner URL (existing or new):
   H1:
   H2s, as buyers ask them:
   Answer first, one or two sentences per H2:
   Facts needed, each with source and date ([NEED:] when missing, see 04):
   Proof (dated numbers, clients who agreed to be named, credentials):
   Links in (from which pages, with which words) and links out (next step):
   Structured data (Service, FAQPage, Article, BreadcrumbList):
   Call to action:
   Banned-terms check:
   Other language: its own cluster words from step 2, not a translation
   ```
   Length follows the questions; there is no target word count.
   When the owning page already exists and the change is titles, headings, FAQ entries and short sections, a before and after table per section (both languages side by side) is the brief: it carries the same fields and is what the owner approves in step 8. Keep the full block for new pages. *Why:* in two runs the owner reviewed the table directly, and writing both doubled the work.
8. **Write or fix the owners** (rules 5 to 8 and 12). For the second language, write from that language's brief and research. A fluent person reviews every translated page, and [05](05-search.md) rule 4 holds (own URL, own canonical, hreflang both ways). Every heading, title, description and FAQ change goes to the owner as before and after, in both languages.
9. **Structured data** per [06](06-structured-data.md): Service, FAQPage generated from the same data as the visible FAQ, Article with author, BreadcrumbList. `check-site.mjs` confirms every block parses. Once a page is indexed, the Search Console URL Inspection API returns what Google detected on it and any errors (`richResultsResult`, [Google, 2026](https://developers.google.com/webmaster-tools/v1/urlInspection.index/UrlInspectionResult)). The Rich Results Test and validator.schema.org are browser tools with no API: no run in 2026-10 used them. Run them in a browser when a page gets a new type, and note whether they caught anything the parse check and URL Inspection did not.
10. **Links:** fix every orphan and broken link from step 1, and add the cluster links from rule 7 (`check-live.mjs` prints the inlinks count for each page). On a small site where every page is in the navigation this takes minutes: in three runs on such sites it found nothing step 1 had not.
11. **llms.txt:** one line per owning page, in each language file ([07](07-ai-visibility.md) rule 5), matching the page and the JSON-LD.
12. **Backlinks:** [22](22-backlinks.md) How to build it, starting from the cited pages logged in step 4, plus link reclaiming (22 rule 8). The output is a list for the owner: in three runs every target waited on something only the owner could do (reviews, a current certification, a public address, claiming a profile).
13. **Ship and log:** merge after approval and checks; in the log, record each change with its date and a recheck date 4 to 6 weeks out. Then ask the engines to recrawl the changed URLs, when the change is worth a request ([05](05-search.md) rule 15: titles, FAQs, facts and new pages, not visual edits): Bing Webmaster → URL Submission (or IndexNow) and Search Console URL inspection → Request indexing ([03](03-win-the-comparison.md) After step 3). Request indexing is in the Search Console screen only: the URL Inspection API reads a page's status but cannot request a crawl ([Google, 2026](https://developers.google.com/webmaster-tools/v1/urlInspection.index/inspect)).
14. **Close the run:** in the site's private notes, write for each step what it found, what changed, how long it took, and whether it was worth it. The next run, and any update to this standard, starts from that note.

Measure in the results tracker (rule 17; metrics, cadence and how to compare runs in [`templates/tracker/README.md`](../templates/tracker/README.md)): Search Console clicks and impressions per query and page, branded against non-branded queries over time, the *Generative AI* report; Bing's *AI Performance* report (Copilot citations and the grounding queries the AI ran, [Search Engine Land](https://searchengineland.com/bing-webmaster-tools-ai-performance-report-468751)); GA4 key events and the AI assistants channel ([19](19-analytics-consent.md)); the lead-form "how did you find us" answers.

Every before and after comparison lists the Google ranking incidents in or near its window ([status.search.google.com](https://status.search.google.com/summary)), and is marked "confounded" when one falls inside it. *Why:* a core update moves rankings for reasons that have nothing to do with your change. The November 2026 core update ran from Nov 10 to Nov 24 and Google named no target, so posts saying "it hit AI pages" are guesses. Keep the planned window, and add a second cut that starts after the update ends, labelled as such.

## Check
- The search log exists in the site's private notes, and every cluster in it has exactly one owning URL and a brief.
- Bilingual sites: each language has its own seeds and clusters in the log (language column filled).
- Query filters (rule 19): the set in `templates/search-console-filters.json` was run this month, per language on bilingual sites, and each question or first-person query with 100+ impressions maps to a section in the log. Through the API every pattern returns 200, and a Spanish pattern is tested on one known query (`qué es ...`) before a zero is believed.
- For a sample of top queries, Performance → the query → Pages tab shows one of your URLs, not two, and in the query's language.
- Long questions: the 8+ word filter (`^(?:\S+\s+){7,}\S+$`) is logged in the baseline (rule 15), and each query with 10+ impressions maps to a section. The page-three read (rule 19) was done with the Pages tab opened for the top rows.
- The site's latest `search/keywords-baseline-YYYY-MM.md` predates the last recheck, and every volume in it names its tool and filters (rules 15 and 16).
- Every FAQ entry on the site is visible text that matches its FAQPage JSON-LD, generated from the same data; URL Inspection shows no rich-result errors on indexed pages.
- `check-site.mjs` reports no orphan pages, and lychee exits 0.
- The last log entry is less than two months old; the last competitor check and page inventory are less than four months old.
- The last run has a closing note (How to build it, step 14).
- The results tracker (rule 17) has a row from the last monthly loop, every row names its source, and every row with a window carries the tags of the incidents in `incidents.csv` that overlap it.
- The last run's closing summary names the standards it changed and the tracker series behind each, or says there were none (rule 18). `git log --since="<last run date>" -- standards/` in this guide shows the matching commits.

## Avoid
- **Regex copied from a post without testing.** Posts wrap patterns in quotation marks, use lookahead (not RE2), or put `\b` after an accented letter, and Search Console shows an empty list either way. Test each pattern on a query you know is there (rule 19).
- **Treating the service-words filter as a to-do list.** On a service site it matches most queries; use the narrower filters to find work.
- **One page per keyword variant** or per city with the same text. Doorway pages and scaled content, both against Google's spam policies.
- **Reading Keyword Planner "Competition" as ranking difficulty.** It measures how many advertisers bid.
- **Translating a keyword list** into the second language instead of researching it, and publishing tool translations nobody fluent has reviewed.
- **Ranking for a word the site may not use** through hidden text, keyword-only metadata, or an explainer page written only to rank for it. Hidden text and keyword stuffing are named in Google's spam policies ([Google, 2026](https://developers.google.com/search/docs/essentials/spam-policies)), and any page on the site puts the word next to the business for every reviewer who opens it. Answer the need in allowed words (rule 8).
- **False friends.** A phrase that translates cleanly can mean another product in the target market: in Spanish searches, "sistema de ventas" (sales system) is point-of-sale software and "outsourcing comercial" means outsourced sales staff. Check the second language's autocomplete and results page for a term before it goes in a heading.
- **Word-count targets** ("2,000 words to rank"). Google says it has no preferred word count ([Google, 2026](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)); length follows the questions.
- **Publishing for volume:** several AI-written posts a week, or pillar-and-cluster calendars with no buyer question behind each page. Scaled content abuse when it adds little value.
- **One-number SEO scores** from audit tools as the goal. Fix the specific failures; a score invites tuning the score.
- **Changing title, content and links on one page in the same week.** You will not know which one worked.
- **Judging after a few days.** Rankings move for weeks after a change; wait 4 to 6 weeks.
- **Scripting search result pages** (Google, Bing or their front ends) to read the top 10. Engines answer with a robot check, unrelated results or a rate limit, and it is against their terms; use Bing Webmaster Keyword Research or a person's browser.
- **Paid keyword tools before the free ones and Search Console are in use.** For a site of tens of pages, the free limits above are enough.
- **Expected-CTR tables treated as targets.** AI Overviews lower clicks for every position; compare a page against your own pages first.
- **Copying a competitor's page list.** Their pages show which questions exist, not which ones your buyers ask.
- **Tagging a preannounced core update as running.** Google can announce a core update weeks before the rollout starts; tag readings only with posted rollout dates. Detect: an `incidents.csv` row of type rollout with no end date and no "Released" entry on its status page.
- **A volume from a model's memory.** "About 1,200 searches a month" with no tool behind it (rule 16). Detect: a number in the log or baseline with no source column filled.

## Sources
Ideas adapted, not copied, from SearchFit's [searchfit-seo](https://github.com/searchfit/searchfit-seo) plugin (MIT): the results-page clustering test, the owner brief, the competitor and page-inventory checks, orphan and broken-link checks, and the multilingual checklist behind [05](05-search.md) rule 4 and [22](22-backlinks.md) rules 8 and 9. Every rule here is checked against Google's own documentation, linked where it is used.
