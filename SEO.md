# Search discovery and maintenance

## Implemented

- Static readable HTML, crawlable topic/chapter links, and permanent principle URLs.
- Page-specific titles, descriptions, canonical URLs, Open Graph and social metadata.
- WebSite, Article, and visible-hierarchy BreadcrumbList structured data; no invented ratings, credentials, or tested-result claims.
- A crawlable sitemap containing canonical content routes. Internal search is `noindex, follow` and omitted from the sitemap; query/filter variants resolve canonically to their parent page.
- A practical level-blockout guide linked from the homepage, guide index, topic page, and principle paths.

## Owner setup: Google Search Console

1. Open [Search Console](https://search.google.com/search-console/) with the account that should own the property.
2. Add the Domain property `adventuresincausality.com`.
3. Copy Google's exact TXT verification record into the domain DNS. Do not replace mail or existing records. Verify ownership.
4. Submit `https://adventuresincausality.com/sitemap.xml`.
5. Inspect the homepage and `/guide/level-blockout/`; check rendered content, canonical selection, and indexing status. Request indexing if appropriate.
6. Review impressions, relevant queries, clicks, and indexing errors after several weeks. Improve pages to answer real unmet questions rather than manufacture keyword variants.

This repository cannot verify account ownership or submit a property without the owner's account/session. A sitemap and valid markup do not guarantee indexing, rich results, or rankings. No tracking scripts were added.

## Editorial priorities

Expand useful worked examples from real reader questions. Keep one strong page per distinct need, preserve counterexamples, cite primary sources, and link related concepts with descriptive text. Invite relevant communities to critique useful pages; avoid link purchases or mass promotional posts.

## Primary references checked September 18, 2026

- [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Google breadcrumb structured data](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb)
- [Google Search Console ownership verification](https://support.google.com/webmasters/answer/9008080)

Run `npm test` after changes. Rendered-output checks cover canonical tags, metadata uniqueness, structured data, sitemap membership, internal link destinations, source records, and privacy boundaries.
