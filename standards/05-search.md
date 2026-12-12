# 05 · Search basics
**Applies to:** every site.

## Why
Google, Bing and the AI answer engines built on them start from the same basics:
- a clear title on every page;
- one official address per page (the "canonical");
- a map of your pages (the sitemap);
- a verified owner who can see errors.

Get these wrong and nothing else in this guide gets found. Most mistakes here are invisible on the page and only show up weeks later in Search Console, Google's free dashboard for site owners. What to write on each page, and how to improve it from Search Console data, is [21 Search and answer-engine research](21-search-research.md).

For scale: 96.55% of the 14 billion pages in one large study get no Google traffic at all ([Ahrefs, 2023](https://ahrefs.com/blog/search-traffic-study/)). The basics below do not guarantee traffic, but skipping them nearly guarantees none.

## Rules
1. **Every indexable page has:**
   - a unique `<title>`: the topic first, brand last (`Topic | Brand`), around 50–60 characters
   - a unique `<meta name="description">` written for a person, around 140–160 characters, with a site-wide summary on the home page
   - `<link rel="canonical">` with the absolute, final URL (HTTPS, chosen host, no query string)
   - `<html lang="...">` matching the content
   - exactly one `<h1>`, and headings in order

   *Why:* the lengths are habits, not limits. Google cuts by pixel width and may drop the brand when it repeats the site name, so write the important words first rather than padding to a number.
2. **Every URL you publish is the form the host serves.** On Cloudflare Pages that is `/contact` (not `/contact.html`) and `/about/` for `about/index.html`. Canonicals, `og:url`, hreflang, the sitemap and internal links all use it.
   *Why:* any other form costs a redirect per link and Search Console reports "Page with redirect" for every one.
3. **Clean URLs:** lowercase, hyphens (not underscores), short, and root-relative internal links (`/services/x`, never `../x`).
   *Why:* URLs are case-sensitive, so `/About` and `/about` are two pages; parent-relative links can create endless URL chains that waste crawl budget.
4. **Bilingual sites:** each language version is its own page at its own URL, tied to the others by `hreflang`.
   - Every page lists `hreflang` alternates for each language **and itself**, plus `x-default`, reciprocally. Use one method (HTML `<link>` tags or the sitemap) across the site.
   - Codes are an ISO 639-1 language (`es`, `en`), optionally with an ISO 3166-1 alpha-2 country (`es-co`, `en-gb`). Use the language alone unless you have separate versions per country.
   - Each version's canonical points to itself, never to the other language.
   - Slugs use the page's language (`/en/pricing`, `/precios`).
   - One language per page: navigation, buttons, footer and JSON-LD included.
   - The language switcher links to the same page in the other language, not to the home page, and internal links stay in the page's language.
   - No automatic redirect by IP address, ever. A redirect by browser language is an exception the owner decides and the site's AGENTS.md records, acceptable only when all of these hold: it runs only on the `x-default` home page; only when the visitor has no saved language choice, and a choice made with the switcher always wins; crawlers are never redirected; the switcher's link to the default language carries a parameter (`?lang=es`) that stops it; canonicals and hreflang stay exactly as in this rule. Anything short of that: no redirect, offer the switcher.
   - Both versions are in the sitemap.

   *Why:*
   - Without the self-reference and the return link, Google ignores the whole set. It supports only those two code lists, so `es-419` (Latin America) does nothing ([Google, 2026](https://developers.google.com/search/docs/specialty/international/localized-versions)).
   - Google decides a page's language from its visible text, not from `lang` or the URL, and asks for one language per page and no automatic language redirects ([Google, 2025](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites)). Its default crawler comes from US addresses ([Google, 2025](https://developers.google.com/search/docs/specialty/international/locale-adaptive-pages)), so a redirect by location can hide the Spanish version from it.
   - Google asks for words in the audience's language in the URL ([Google, 2026](https://developers.google.com/search/docs/crawling-indexing/url-structure)).
   - `<html lang>` (rule 1) still matters for screen readers ([09](09-accessibility.md)).
   - The redirect exception: one of our sites sends a first visit to its Spanish root from an English-first browser to `/en/`, by script. Googlebot sends no language preference and crawls from US addresses ([Google, 2025](https://developers.google.com/search/docs/specialty/international/locale-adaptive-pages)), so without the crawler exclusion the renderer would likely be sent away from the Spanish home, the page the rest of the site and every hreflang set points to.
5. **`sitemap.xml`** lists every indexable URL in its canonical form, with a `lastmod` that changes only when the content does (ISO 8601 with time). Leave out `priority` and `changefreq`. Thank-you, 404 and confirmation pages are excluded and carry `noindex`.
   *Why:* Google ignores `priority` and `changefreq` and trusts `lastmod` only while it is accurate; stamping every URL with the build time teaches both engines to ignore it.
6. **Moves are 301s, straight to the final URL.**
   - When anything moves, the old URL 301s to the new one. In Pages `_redirects`, always write the status (a line without one is a 302), and remember sources cannot match a query string.
   - When a page moves again, point the older lines at the final URL too. No chains.
   - Keep redirects at least a year; forever is simpler.
   - A deleted page with no replacement returns 404. Never redirect it to the home page. When several pages merge into one, all of them redirect to that page.
   - Every other form of the domain (`http://`, `http://www.`, `https://www.`) reaches the canonical `https://` host in one hop. Three sites in a row took two (an HTTPS upgrade, then a host redirect): one redirect rule that matches both schemes fixes it.

   *Why:* a 302 tells engines the move is temporary, so the old URL keeps the ranking. Google follows up to 10 hops but asks for a direct redirect, a year or more of keeping it, and warns that sending old URLs to the home page may be treated as a soft 404, an error page in disguise ([Google, 2026](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)). Google treats 404 and 410 the same ([Google, 2026](https://developers.google.com/search/docs/crawling-indexing/http-network-errors)), so the host's default 404 is enough.
7. **Verified owners:** Google Search Console (Domain property via DNS TXT) and Bing Webmaster Tools (import from Search Console). Submit the sitemap in both.
   *Why:* they are the only place you see indexing errors, real queries, and now AI-feature data (rule 8). Bing also feeds Copilot and several other assistants. Once there is data, run the monthly loop in [21](21-search-research.md) rule 9.
8. **AI features are switched on and watched.**
   - Search Console → Settings: the property is **included** in Search generative AI features. An exclusion removes the site from AI Overviews and AI Mode.
   - Search Console's *Generative AI* performance report and Bing's *AI Performance* report show where you appear in AI answers (standard 03, After).

   *Why:* one toggle, flipped by anyone with access, silently removes the site from Google's AI answers.
9. **Internal links use descriptive anchor text,** never "click here".
   *Why:* the anchor tells engines and assistants what the target page is about.
10. **Every indexable page has a link from another indexable page, and links onward.**
    - Owning pages ([21](21-search-research.md) rule 4) are linked from the main navigation or a hub page.
    - Every page ends with a next step: a related page or the call to action.
    - Links are plain `<a href>` in the HTML, not built by scripts.

    *Why:* Google says every page you care about should have a link from at least one other page on the site ([Google, 2025](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)). A page found only through the sitemap (an "orphan") gets no anchor text telling engines what it is about, and a dead end loses the visitor just when they were ready to act.
11. **Image file names describe the image:** short, hyphenated, in the page's language (`remote-bookkeeper-dashboard.webp`, not `IMG_0412.webp`). On bilingual sites, a localized image gets a translated file name. Alt text ([09](09-accessibility.md)) matters more.
    *Why:* Google says file names give only light clues and alt text is the most important image attribute, and asks for translated file names on localized images ([Google, 2026](https://developers.google.com/search/docs/appearance/google-images)).
12. **Scripts never change a page's title, meta description, canonical or `og:` tags after load.** The HTML file holds the approved ones. A page built from data gets them written into the file at build time. The only script that may touch them is an in-place language switch, and it sets the other language's approved values, generated from that page's own file.
    *Why:* Google runs the page's scripts before indexing it ([Google, 2026](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)), so it can index what a script wrote instead of the approved text. On one of our sites a page script replaced the approved description of every program page with a one-line bridge sentence; each check that read the files passed, while the rendered pages carried the wrong description on the pages a search recheck measured. The fix moved the text into the build.
13. **Fix problems at the template, not page by page.** When a check flags the same problem on several pages, group the pages by what generates them (template, page script, data file, build step) and fix that once. Then rerun the check on one page of each template.
    *Why:* most problems on a small site come from a shared source: the description above came from one script on ten pages. A page-by-page fix misses the next page made from the same template and is undone by the next build.
14. **Pages at Google positions 11 to 20 get links from pages that already rank.** In Search Console → Pages, list the pages with an average position of 11 to 20 for a query that matters, and add a descriptive link (rule 9) to each from one or two of your pages that already get clicks for a related query.
    *Why:* these pages are one step from the first page of results, and an internal link is the one change you can make today without new copy. Google uses links to find pages and understand what they are about ([Google, 2025](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)); a link from a page Google already trusts for the topic says the most. Then wait 4 to 6 weeks before judging ([21](21-search-research.md) rule 9).
15. **Tell search engines about a change only when it helps.** Match the request to the kind of change:
   - **Visual only** (layout, colors, images, motion): nothing. The indexed text did not change.
   - **An edit to a page that is already indexed:** nothing is needed. The sitemap `lastmod` (rule 5) and the normal recrawl cover it. A request only makes it sooner, and is worth it when the edit changes what a searcher or an assistant would quote: a title, a price, an FAQ answer, a fact.
   - **A new page:** its sitemap entry and a link from an indexed page (rule 10), then one indexing request in Search Console (URL Inspection → Request indexing) and one URL submission to Bing (Bing Webmaster → URL Submission, or IndexNow).
   - **A removed or moved page:** the redirect or the 404 from rule 6. No request. IndexNow also accepts URLs that now redirect or return 404, if you use it.
   - **Before asking, inspect.** URL Inspection shows whether the URL is already on Google and when it was last crawled. Ask once per URL.

   *Why:*
   - Requests are rationed. Google says there is a quota for submitting single URLs, that asking again for the same URL does not make it faster, that a crawl can take from a few days to a few weeks, and that a request does not guarantee indexing ([Google, 2026](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)). It publishes no number; site owners commonly report about 10 requests a day for each property, so plan on that and treat it as unofficial. Inspections have their own daily limit for each property ([Search Console Help, 2026](https://support.google.com/webmasters/answer/9012289)). Spending them on unchanged or cosmetic edits leaves none for the new page that needs one.
   - For many URLs Google asks for a sitemap instead, and uses `lastmod` when it is consistently accurate ([Google, 2026](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)). That is why rule 5 does the routine work.
   - Bing allows far more: up to 10,000 URL submissions a day per domain, though a site's real quota can be lower, and it now steers owners to IndexNow ([Bing Webmaster Help, 2026](https://www.bing.com/webmasters/help/URL-Submission-62f2860b)). IndexNow reaches Bing, Yandex, Naver, Seznam, Yep and Amazon from one call, asks for added, updated, removed and redirected URLs, and says not to resubmit unchanged ones ([IndexNow FAQ, 2026](https://www.indexnow.org/faq)). Google does not take part. With Cloudflare's Crawler Hints on ([17](17-zone-domain.md) rule 4), changes are sent to IndexNow for you.
16. **Submit a new site once, in the few places that feed everything else.** Do the "Yes" rows at launch; the rest need nothing or only matter in their own market. Checked 2026-12-12.

    | Where | Do once | What it buys | Worth it? |
    |---|---|---|---|
    | Google Search Console | Verify, submit the sitemap (rule 7) | Google Search, AI Overviews and AI Mode, which read the same index ([Google](https://developers.google.com/search/docs/appearance/ai-features)) | Yes |
    | Bing Webmaster Tools | Import from Search Console (rule 7) | Bing and Copilot, plus the engines that source from Bing: DuckDuckGo "largely" ([DuckDuckGo](https://duckduckgo.com/duckduckgo-help-pages/results/sources)), Ecosia in part ([Ecosia, 2026](https://support.ecosia.org/article/579-search-results-providers)), Yahoo | Yes |
    | IndexNow | A key file and a ping, or Cloudflare Crawler Hints ([17](17-zone-domain.md) rule 4) | One call reaches Bing, Yandex, Naver, Seznam, Yep, Amazon and the Internet Archive ([IndexNow](https://www.indexnow.org/searchengines.json)). Not Google | Yes, set once |
    | Brave Search | The submit form its crawler page links ([Brave](https://search.brave.com/help/brave-search-crawler)), one URL | Brave has its own index, and its Search API supplies web results to AI assistants: Anthropic lists Brave Search as a web-search provider for Claude ([Anthropic subprocessors](https://trust.anthropic.com/subprocessors)), and Brave says Mistral's Le Chat uses it ([Brave, 2025](https://x.com/brave/status/1887612739779965265)) | Yes, a minute. There is no dashboard to check afterwards |
    | AI search crawlers | Allow them in robots.txt ([07](07-ai-visibility.md) rule 2) | Eligibility for ChatGPT search, Claude, Perplexity and Apple's Siri and Spotlight. There is nowhere to submit | Yes |
    | Apple Business | Claim the location ([22](22-backlinks.md) rule 6) | Apple Maps, Siri and Spotlight place cards ([Apple, 2026](https://www.apple.com/newsroom/2026/03/introducing-apple-business-a-new-all-in-one-platform-for-businesses-of-all-sizes/)) | Only with a place customers visit |
    | Yandex, Naver, Seznam webmaster tools | An account and a verification each | Their dashboards. IndexNow already tells them about your pages | Only if you sell in Russia, Korea or Czechia |
    | Baidu | An account that agencies report needs a mainland China phone number | Baidu | Only with a presence in China |
    | DuckDuckGo, Ecosia, Qwant, Kagi, Yep, Mojeek | Nothing: none takes submissions | Covered by Bing, Google and IndexNow; Kagi mixes its own small index with other providers ([Kagi](https://help.kagi.com/kagi/search-details/search-sources.html)); Mojeek crawls by itself and finds sites through links | No action |

    *Why:* almost every search box and assistant draws on four indexes: Google, Bing, Brave, and each AI company's own crawler. A site that is in those four is in the rest without asking. Brave is the one people miss: it publishes no crawler name, will not crawl what Googlebot is barred from, and learns pages partly from its browser users who opted in to share them ([Brave](https://search.brave.com/help/brave-search-crawler)), so a new site with no Brave-browser visitors can wait a long time unless it is submitted. The rows marked "only if" cost an account, a foreign-language dashboard and upkeep for markets the business does not serve.

## How to build it
- Start each page from `templates/head.html`.
- Generate `sitemap.xml` from the page list with a short script, taking `lastmod` from each file's last real change (for example its last git commit).
- Search Console: add a Domain property, put the TXT record in Cloudflare DNS, verify; then Bing → Import from Google Search Console.

## Check
- `templates/tests/check-site.mjs` checks titles, descriptions, canonicals, one H1, `lang`, hreflang reciprocity, alt attributes and broken internal links, and warns on orphan pages (rule 10).
- Search Console → Pages: no "Duplicate without user-selected canonical", "Soft 404" or "Page with redirect" on URLs you link to.
- `curl -sI https://example.com/contact.html | grep -i location` shows the extensionless URL, and no page, canonical or sitemap entry uses the `.html` form.
- Redirects are one hop: for each source in `_redirects`, `curl -sIL -o /dev/null -w "%{num_redirects} %{url_effective}\n" https://example.com/old-path` prints `1` and the final URL.
- Host forms are one hop: `for u in http://example.com http://www.example.com https://www.example.com; do curl -sIL -o /dev/null -w "%{num_redirects} %{url_effective}\n" "$u/"; done` prints `1 https://example.com/` three times.
- A removed URL: `curl -s -o /dev/null -w "%{http_code} %{redirect_url}\n" https://example.com/removed-page` prints `404` with no redirect to `/`.
- hreflang codes: `grep -rhoE 'hreflang="[^"]+"' site | sort -u` lists only `xx`, `xx-yy` and `x-default` codes, with no `419`, `LA` or `UK`.
- Search Console → Settings → generative AI features: included.
- Launch submissions (rule 16): the site's notes list the date for Search Console, Bing, IndexNow or Crawler Hints, and the Brave form. `curl -s https://example.com/robots.txt | grep -iE "OAI-SearchBot|Claude-SearchBot|PerplexityBot"` shows them allowed, and no rule blocks Googlebot (Brave follows it).
- After a new page ships (rule 15): it is in the live sitemap, URL Inspection was run before the one indexing request, and the Bing submission (or IndexNow) is logged. No request was spent on a visual-only change.
- Rendered head equals the file (rule 12): for one page of each template, `chrome --headless=new --virtual-time-budget=8000 --dump-dom https://example.com/page | tr -d '
' | grep -oE '<(title|meta name="description")[^>]*>[^<]*'` prints the same title and description as `tr -d '
' < page.html | grep -oE '...'` (same pattern). The `tr` joins tags written over two lines.
- Language redirect, if the site has one (rule 4): a headless browser with an English locale and a Googlebot user agent stays on the default-language home; the same browser with a normal user agent and `?lang=es` stays too.

## Avoid
- Requesting indexing after every deploy, or again for a URL already asked for: the daily allowance is small and repeats do not speed anything up (rule 15).
- Paid "submit to 500 search engines" services, and accounts on Yandex, Naver or Baidu for a site that does not sell there (rule 16).
- Blocking Googlebot on a page you want in Brave or in assistants that use it: Brave will not crawl it either (rule 16).
- `<meta name="keywords">`: ignored for years; it only tells competitors your keywords.
- Canonicals pointing to another page, to the `pages.dev` host, or to a URL that redirects.
- Hreflang without the self-reference, or with a code Google does not support: `es-LA`, `es-419`, `en-UK`. Use `es`, `es-co`, `en-gb`.
- A Spanish page whose canonical points to the English one: it asks Google to drop the Spanish page. Google wants the canonical in the same language.
- Redirecting visitors to a language by IP address, or by browser setting outside the narrow exception in rule 4. Offer the switcher instead.
- `noindex` used to steer which URL becomes canonical. Google advises against it; use `rel="canonical"` ([Google, 2026](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)).
- `rel="next"` and `rel="prev"` for Google: it no longer uses them ([Google](https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading)).
- Redirect chains left behind by a second move, and deleted pages redirected to the home page.
- A www → apex rule that matches only `https://www.`. Then `http://www.` takes two hops: the host's force-HTTPS setting answers first, then the www rule. On Cloudflare, Single Redirects run before Always Use HTTPS, so match both schemes (`http.request.full_uri wildcard r"*://www.*"`, target `https://${2}`) and every host form lands in one hop (tested on two of our zones, 2026-11). Detect: the host-forms check in Check prints `2` for `http://www.`.
- A sitemap `lastmod` taken from git in CI with a shallow clone. `actions/checkout` fetches one commit by default, so every file gets the same date; set `fetch-depth: 0` ([GitHub actions/checkout](https://github.com/actions/checkout), 2026). A `--check` that compares the sitemap with git fails or passes for the wrong reason without it.
- Moving a site to a new DNS zone without re-verifying Search Console: the TXT record must exist in the new zone.
- Setting `document.title` or the meta description from JavaScript on a static site: it silently replaces the approved text (rule 12). Detect: `grep -rnE 'document\.title *=|description.*setAttribute' --include=*.js .` finds no line outside the language switch.
- Near-identical pages per city or per service variant, or footers listing dozens of cities: Google treats them as doorway pages. Each page needs its own real facts.

