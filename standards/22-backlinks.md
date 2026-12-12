# 22 · Backlinks
**Applies to:** every site, once it is live. A few links a quarter, never a campaign for volume.

## Why
A backlink is a link to your site from someone else's. Google still uses links to find pages and to judge what they are about ([Google](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)). Pages without them rarely get traffic: of about 20 million pages with no other site linking to them, only 2,997 got more than 1,000 Google visits a month ([Ahrefs, 2023](https://ahrefs.com/blog/search-traffic-study/)).

The same places matter for AI assistants. When you ask an assistant "best X for Y", the pages it cites are often directories, review sites and list articles, not the businesses themselves. Your prompt runs ([03 Win the comparison](03-win-the-comparison.md)) show which ones for your category: being listed there is how you get into the answer.

For a small service business the goal is a handful of good links a quarter, from places a buyer would actually see. Bought links and link schemes break Google's spam policies and can get the site demoted ([Google](https://developers.google.com/search/docs/essentials/spam-policies#link-spam)).

## Rules
1. **Same facts everywhere.** Business name, address, phone, URL, one-line description and pricing wording on every listing match the site, its JSON-LD and llms.txt ([06](06-structured-data.md), [07](07-ai-visibility.md)).
   *Why:* two versions of the business (an old phone number, a different name) split trust between them, and assistants may repeat the wrong one.
2. **Link to the owning page,** not always the home page: the service, role or location page for the cluster the listing is about ([21](21-search-research.md) rule 4).
   *Why:* the link then strengthens the page that should rank for that topic.
3. **Plain anchors:** the business name or a natural phrase. Never the same keyword anchor across many sites.
   *Why:* "links with optimized anchor text" in guest posts and press releases are named link spam in Google's policies.
4. **Give partners an approved description to paste.** On regulated sites it passes the site's banned-terms list ([18](18-privacy-compliance.md)).
   *Why:* a partner who writes their own blurb often adds a claim you are not allowed to make, on a page you do not control.
5. **Log every link** in the site's private search log: where, which page it points to, date, contact, status.
   *Why:* links disappear when sites redesign; the log is how you notice and ask for them back.
6. **Earn links from these sources, in this order:**
   1. *Profiles and directories:* Google Business Profile, Bing Places, Apple Business Connect, a LinkedIn company page; the review directories your prompt runs show being cited (for B2B services, sites like Clutch, GoodFirms or UpCity), with 2 or 3 real client reviews; partner directories of the software you work in (for an accounting firm, QuickBooks ProAdvisor or the Xero advisor directory), only where someone on the team holds a current certification and only for services you sell. A payroll partner directory says you run payroll; a lapsed certificate shown as current is a false claim ([04](04-content-quality.md) rule 5).
   2. *Partner and vendor pages:* tools you are certified in, clients and referral partners with a "partners" or "resources" page. Ask after a project goes well.
   3. *Local citations* (businesses with a location): each location on the three map profiles above with its own address and hours; the local chamber of commerce member directory; city guides; local businesses that refer clients, each linking the location page.
   4. *Guest posts and podcasts:* one specific, useful article for a newsletter or blog the buyer already reads, with the link in the author bio; podcast show notes. One a quarter is plenty.
   5. *Your own data, or a page of sourced statistics:* one small, real, dated data point a year (what clients pay, how long a task takes, what buyers ask most), anonymized, with the method stated, updated yearly on the same URL. A business with no data of its own yet can publish a statistics page about its field instead: 20 to 40 figures buyers and journalists look for, each with its source, a link and the year, grouped by question, dated, and refreshed on the same URL. On a regulated site every line passes the banned-terms list. It is the earned-link route: writers and assistants cite a figure and link where they found it, with no outreach.
   6. *Journalist requests:* answer only where you have real expertise, fast and short, with your title and one line of proof. HARO, relaunched free by Featured.com in April 2025 ([Octiv Digital](https://www.octivdigital.com/ideas-and-advice/featured-acquires-haro-rolls-it-back-to-version-users-love/)); Qwoted (free plan, 2 pitches a month, [Qwoted](https://app.qwoted.com/pricing_plans)); `#journorequest` on X, Bluesky and LinkedIn. A few placements a year is a normal result.
   7. *A free tool:* one small calculator, checker or converter for a task your buyers do often, running in the browser with no account, on a permanent URL, with a paragraph that says what it does. Pitch it to authors of articles about that task, naming the spot where it helps. Writers link tools because a tool saves them explaining the sum.
   8. *Resource pages and list articles:* pages whose job is to list useful things (`inurl:resources "your topic"`, `"helpful tools" "your topic"`), and the list articles your prompt runs show assistants citing again and again that name two or more competitors and not you. Offer the tool (7) or the statistics page (5), never the home page, and say which section it belongs in. If they ask for money, it is a paid placement and needs `rel="sponsored"`: skip it.
   9. *Someone else's dead or outdated link:* an article that links a page that now returns 404, or still recommends a tool that shut down (confirm with the vendor's own dated notice). Tell the editor exactly which link or step no longer works, and offer a page of yours that does the same job. Only when you have that page.

   *Why:* the first sources are free, fast and the ones assistants and map results read; the later ones take effort but earn links that last. For the statistics page: in a Princeton-led study, adding statistics to a page raised its visibility in generative engine answers by roughly 30 to 40%, among the best of the methods tested ([Aggarwal et al., GEO, 2023](https://arxiv.org/abs/2311.09735)).
7. **Regulated businesses list only in matching categories.** A wellness or longevity business uses wellness and lifestyle listings, never medical-provider directories, unless it is licensed as one.
   *Why:* a listing in the wrong category is a public claim the business cannot back. It holds even when assistants cite those directories for the category: in one run an assistant's answer leaned on three directories in a category the business could not claim; the listings went to matching categories instead.
8. **Reclaim links to pages that no longer exist.** Each quarter, list the pages other sites link to and check each one still answers 200. Any that 404s gets a 301 to the closest current page ([05](05-search.md) rule 6), or ask the linking site to update the URL.
   *Why:* a link you already earned is kept with one redirect line, and it is the cheapest link you will ever get.
9. **Bilingual sites list in both languages.** Spanish-language directories, chambers and partner pages link to the Spanish URL; English ones to the English URL. The approved description exists in both languages, each checked against the banned-terms list.
   *Why:* a Spanish listing that links the English page sends Spanish buyers to the wrong language and strengthens the wrong owning page.
10. **One price per profile: the lowest real "from" price.** A profile or listing (Business Profile, directories, a company page's About text) names one price, the lowest thing a buyer can actually buy, written as "from" (for a center, its entry assessment; for a service firm, its smallest plan). No other price appears anywhere in it. The one exception is a list where each service is its own entry with its own price field, such as LinkedIn's Services section: each entry may show that service's own "from" price.
    *Why:* every price on a page you do not control goes stale on its own schedule, and assistants repeat whichever version they read first. One "from" price stays true when prices change above it, and it matches the site's JSON-LD and llms.txt (rule 1).
11. **Profile and listing descriptions come in short paragraphs.** Two to four sentences each, a blank line between them, in the order a buyer asks: what it is, for whom, what is included, how to start. Never one block of text.
    *Why:* most listing boxes keep line breaks, and buyers read profiles on a phone, where one block of 700 characters reads as a wall and the first line is all they see.
12. **On the Business Profile, the primary category is the most important field.** Pick the category buyers actually search, checked against the categories of the profiles in the top 3 map results for the main query, and on regulated sites one the business can claim (rule 7). Add secondary categories only for services sold today.
    *Why:* local search practitioners rank the primary category as the strongest single factor for the map results ([Whitespark Local Search Ranking Factors](https://whitespark.ca/local-search-ranking-factors/), a yearly expert survey, not Google data); Google says relevance, distance and prominence decide local results, and the category is what tells it relevance ([Google](https://support.google.com/business/answer/7091)). A category that cannot be claimed is the same false claim as the wrong directory.
13. **Claim unlinked mentions.** Each quarter, search `"Business Name" -site:example.com` (and the owner's name with the business) in Google and Bing. Where a page names the business without a link, ask the author for one to the owning page, with the exact URL and the approved description.
    Keep it running with a free alert on the business name (Google Alerts) instead of remembering the search. If the author says no to the link, the mention still counts: log it.
    *Why:* the writer already chose to mention you, so it is the easiest yes there is; a mention without a link gives the site nothing to find you by. Mentions also matter by themselves for AI answers: across 75,000 brands, branded web mentions correlated with appearing in Google's AI Overviews at 0.664, against 0.218 for backlinks ([Ahrefs, 2025](https://ahrefs.com/blog/ai-overview-brand-correlation/); a correlation, not proof of cause).
14. **Pitch a real person in under 100 words.** Write to the author or editor, never `info@`. Say what is wrong or missing on their page, where, and what you offer; lead with what their readers get. One follow-up after about a week, then stop. Every message is a draft the owner reads before it goes, from the business's own mailbox. An agent may find the pages and write the drafts; it does not send them.
    *Why:* an editor decides in a few seconds, and a specific fix to their own page is the only pitch that reads as help. Automated outreach under the business's name is how a domain earns spam complaints, and one unreviewed draft with a wrong claim sits in someone's inbox for good.
15. **Pass the value on: the pages that earn links link to the pages that sell.** Links land on tools, statistics pages and guides. Each of those links, in its text, to the service or location page for the same topic, with a plain descriptive anchor ([21](21-search-research.md) rule 7). Before chasing new links, list the pages that already have them (Search Console → Links → Top linked pages) and check each one links onward.
    *Why:* a service page rarely earns a link of its own, so its strength comes through internal links from the pages that do. It costs one line of HTML and no outreach.

## How to build it
1. Copy the outside pages that your prompt runs cited (03, Before step 6) into the search log as targets.
2. Claim the map profiles and the directories in rule 6.1 first, with the approved description and the same facts as the JSON-LD. This is the owner's work: it needs their accounts, real reviews, current certifications and a public address. The agent hands over one list with, for each target, what it needs first, the link target, the approved description in each language and any outreach draft. In three runs every target waited on one of those.
3. Each quarter pick 3 to 5 targets from rules 6.2 to 6.6, log the outreach, and recheck the AI prompt runs to see whether the new sources appear.
4. Measure: Search Console → Links (top linking sites and top linked pages, a sample rather than every link, [Google](https://support.google.com/webmasters/answer/9049606)); Bing Webmaster → Backlinks; Ahrefs free (formerly Webmaster Tools), Site Explorer for your verified sites with the top 1,000 backlinks ([Ahrefs](https://ahrefs.com/webmaster-tools), 2026); GA4 referral traffic per linking site.
5. Reclaim (rule 8): export Search Console → Links → Top linked pages (and Ahrefs' backlinks list), then run the status check under Check on every URL in it. In the same pass, run the unlinked-mention search (rule 13) and log each page found.

## Check
- Every listing in the log links to the URL the log names: `curl -sL https://listing.example/your-business | grep -o 'href="https://example.com[^"]*"'` returns that URL.
- The phone and address on each listing match the site's JSON-LD: `grep -o '"telephone": *"[^"]*"' site/index.html`.
- Search Console → Links → Top linking text: no single keyword phrase dominates apart from the brand name.
- The log shows 3 to 5 new relevant linking domains in the last quarter, each with its target page.
- Every linked page still works: with the exported URLs in `linked.txt`, `while read u; do curl -s -o /dev/null -w "%{http_code} $u\n" "$u"; done < linked.txt | grep -v "^200"` prints nothing, or only 301s that land on a 200.
- Bilingual sites: each Spanish listing in the log links a Spanish URL, and each English one an English URL.
- Each profile text in the log shows one price (rule 10): `grep -oE '\$ ?[0-9][0-9.,]*' profile.txt | sort -u` prints one value, the site's lowest "from" price; and it has a blank line between paragraphs (rule 11).
- The Business Profile's primary category is written in the log with the date it was checked against the top 3 map results (rule 12).
- The log has an unlinked-mention search dated this quarter (rule 13).
- Each page in Search Console → Links → Top linked pages, other than the home page, contains a link to a service or location page (rule 15): `curl -s https://example.com/linked-page | grep -o 'href="/services/[^"]*"'` prints at least one.
- The log marks recovered links (rule 8) apart from new ones, and counts linking sites as well as links.

## Avoid
- **Buying links**, link packages, private blog networks (sites built only to link out) and paid "guest post" marketplaces. All link spam under Google's policies.
- **Link exchanges at scale**, sitewide footer links, keyword-stuffed anchors.
- **"N free dofollow backlinks" lists of launch and startup directories.** They are built for software launches, most have no category for a service business, and a buyer never opens them. Rule 6.1 already names the listings worth having.
- **Infographics or guest content given on condition of a link.** Exchanging goods or content for links is on Google's link-spam list; give it away and let the author decide.
- **Hundreds of low-quality directories** and AI-written guest posts. Google's policies name low-quality directory links; a buyer never sees them.
- **Expired-domain redirects** and "link insertion" offers in cold emails.
- **A review-site profile with no reviews.** It does little; get 2 or 3 real reviews or skip it.
- **Listing or PR text with banned terms** or results claims for a regulated business.
- **A price list in a profile**, or a price that is not the lowest real one ("from" the price of a bundle). It breaks rule 10 the first time one price changes.
- **A statistics page with figures nobody can trace.** One untraceable number discredits the page; every figure keeps its source link and year, or it comes out ([04](04-content-quality.md) rule 5).
