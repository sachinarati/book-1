# The Things Love Teaches Us — Author Website

A responsive, interactive, static author website for **The Things Love Teaches Us: Small Lessons in Sacrifice, Courage, Failure, and Beginning Again** by Sachin Chandrakant Bavdhankar.

Built with plain HTML, CSS and JavaScript. No build tools, frameworks, package installation or server-side code are required.

## Included

- Responsive editorial-style landing page for desktop, tablet and mobile.
- Book overview and themes.
- Interactive chapter explorer covering all 17 chapters, with theme filters, search and a chapter-detail dialog.
- Rotating reflection quotes.
- Author introduction.
- Country selector for Amazon marketplaces.
- Separate Kindle and paperback purchase links, respecting the marketplace availability lists supplied by the author.
- Basic SEO and social-sharing metadata.
- Local book-cover image and favicon.

## Publish on GitHub Pages

1. Create a new GitHub repository, for example `the-things-love-teaches-us`.
2. Upload **all files and folders inside this project**. `index.html` must be at the repository root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site. The URL will be shown in the Pages settings.

You can also use GitHub Desktop or `git` to push the folder contents.

## Amazon editions and marketplace links

The website uses the two ASINs provided by the author:

- Kindle edition: `B0HVXRNRT2`
- Paperback edition: `B0HVXYV6QZ`

The country selector builds the exact `dualbookshelf.marketplacelink` URL pattern supplied by the author. It only enables formats for the marketplaces where the author supplied a link.

If Amazon changes an edition's ASIN, update `kindleAsin` or `paperbackAsin` near the bottom of `script.js`.

If a marketplace link changes, review the `kindleMarkets` and `paperbackMarkets` sets in `script.js`.

## Before publishing — important checks

1. **Cover image:** `assets/book-cover.jpg` was cropped from the Amazon product screenshot supplied for this website. It is a usable visual placeholder, but it is not the original full-resolution cover file. Replace it with the original high-resolution front-cover image when available for the sharpest display.
2. **Author portrait:** The author section intentionally uses a typographic monogram rather than inventing a photograph. Replace it with a portrait only if desired.
3. **Marketplace links:** The Kindle and paperback ASIN mapping follows the author's supplied links and Amazon Japan listing context. Test each edition link in the intended country storefront before public launch.
4. **Prices:** Prices are intentionally not hard-coded because they can vary by marketplace and change over time.
5. **Contact links:** No email or social-profile URLs were supplied, so none have been invented.
6. **Fonts:** Google Fonts are used when available. The page falls back to Georgia and system sans-serif fonts if Google Fonts cannot load.

## Local preview

You can open `index.html` directly in a modern browser. For a local web server, run this from the project folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Editing the site

- Page content and chapter cards: `index.html`
- Styling and responsive layouts: `styles.css`
- Chapter details, filters, quotes and Amazon marketplace logic: `script.js`
- Images and favicon: `assets/`

The chapter summaries and reflection prompts are original short summaries based on the supplied manuscript, not full chapter reproductions.
