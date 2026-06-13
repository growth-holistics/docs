# Algolia Crawler fix — legal docs not searchable

**For:** whoever has access to the Algolia Crawler dashboard / API
**Date:** 2026-06-12
**Crawler ID:** `b065577c-9312-4ad4-bd48-faf80d7e3176`

## Problem

The legal/compliance docs were restructured and now publish under a new URL tree:

| Old URL (still in index) | New URL (live) |
| --- | --- |
| `/docs/security-compliance/data-processing-agreement` | `/legal/dpa` |
| `/docs/security-compliance/gdpr` | `/legal/gdpr` |
| `/docs/security-compliance/terms-of-service` | `/legal/terms` |
| `/docs/security-compliance/privacy-policy` | `/legal/privacy-policy` |
| `/docs/security-compliance/annex-*` | `/legal/annex-*` |

The crawler is scoped to `/docs/**`, so:
1. The new `/legal/**` pages are never crawled → not searchable.
2. The index still holds the old `/docs/security-compliance/*` records → search returns those (stale / wrong links).

## Fix

In the Algolia Crawler config for crawler `b065577c-…`, add the `/legal` tree to
`startUrls`, `sitemaps`, and `pathsToMatch`:

```js
startUrls: [
  'https://docs.holistics.io/docs',
  'https://docs.holistics.io/legal',
],
sitemaps: [
  'https://docs.holistics.io/sitemap.xml',
],
pathsToMatch: [
  'https://docs.holistics.io/docs/**',
  'https://docs.holistics.io/legal/**',
],
```

Then **save the config and run a reindex** (Crawler dashboard → "Restart crawling",
or the `/crawlers/{id}/reindex` REST endpoint). Reindexing replaces the stale
`/docs/security-compliance/*` records with the new `/legal/*` ones.

## Notes / safety

- **Archive stays out of search by design.** All pages under `/legal/archive/**`
  carry `<meta name="robots" content="noindex, nofollow"/>`, so they're excluded
  from `sitemap.xml` and won't be indexed even with the wider scope. No action
  needed — this is intentional (users should never land on outdated legal text
  from search).
- Old `/docs/security-compliance/*` URLs already 301-redirect to `/legal/*`
  (see `docusaurus/redirects.yml`), so existing links keep working; the reindex
  is what cleans up the search results.
- The repo's `docusaurus/script/algolia_crawler.js` only *triggers* a reindex and
  polls status — it does not define crawler scope. Scope lives only in the Algolia
  dashboard config.
