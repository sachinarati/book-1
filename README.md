# SEO file for The Things Love Teaches Us

This package is designed for the existing GitHub Pages project site:
https://sachinarati.github.io/book-1/

## What is included

- `sitemap.xml` — tells search engines the canonical homepage URL for this one-page book website.

## How to publish it

1. Open the GitHub repository that publishes `https://sachinarati.github.io/book-1/`.
2. Upload `sitemap.xml` into the repository's publishing root — the same folder that contains the site's `index.html`.
3. Commit the change and wait for GitHub Pages to publish it.
4. Open this address to check that it loads as XML:
   https://sachinarati.github.io/book-1/sitemap.xml
5. Open Google Search Console: https://search.google.com/search-console/
6. Add or select the URL-prefix property `https://sachinarati.github.io/book-1/` and complete ownership verification.
7. In the Sitemaps report, submit `sitemap.xml`.

## Important note about robots.txt

This is a GitHub Pages *project site* under `/book-1/`, not a site hosted at the domain root. Search engines look for `robots.txt` at `https://sachinarati.github.io/robots.txt`, not at `https://sachinarati.github.io/book-1/robots.txt`. Therefore, putting a `robots.txt` file in this book repository would not control crawling for this site. It is intentionally not included, to avoid giving you a file that appears useful but is ignored for that purpose.

## What this can and cannot do

A sitemap helps search engines discover the page. It does not guarantee indexing, rankings, or first-page placement. Submit it through Search Console and monitor the URL Inspection and Pages reports.

No HTML file is changed by this package.
