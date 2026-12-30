# Add the site to Google Search Console

Do this once the site is live on its own address.

1. Set `NEXT_PUBLIC_SITE_URL` to the live address in your hosting settings and publish again.
2. Open [Google Search Console](https://search.google.com/search-console) and choose **Add property**.
3. Choose **URL prefix** and type the full live address, for example `https://jagdambfoundation.org/`.
4. Under **HTML tag**, copy only the code between the quotes after `content=`.
5. Add that code to your hosting settings as `GOOGLE_SITE_VERIFICATION` and publish again.
6. Return to Search Console and press **Verify**. Keep the code in place afterwards.
7. Open **Sitemaps**, type `sitemap.xml` and press **Submit**.
8. Open **URL inspection**, paste the homepage address and choose **Request indexing**. Repeat for the most important pages.

Google can take from a few days to a few weeks to show new pages.

The thank-you page is left out of the sitemap and marked "noindex", so Google does not list it.

## Logo, name and page links in the Google result

Google decides by itself when to show the logo, the site name and the links to inner pages (sitelinks). Nobody can switch them on. The website already has what Google asks for: a square logo icon, the site name in the page data, a short title for each page, its own description for each page, and links between all pages.

What helps most:

- Upload the newest version, then do steps 7 and 8 above for every page in the menu.
- Use the same name, "Jagdamb Social Foundation", on Google Maps, Facebook, Instagram and other sites, and link them to the website.
- People see the links mostly when they search for the foundation's name.

More from Google: [sitelinks](https://developers.google.com/search/docs/appearance/sitelinks), [site names](https://developers.google.com/search/docs/appearance/site-names), [logo icon](https://developers.google.com/search/docs/appearance/favicon-in-search).

## Check link previews

Previews work only after the site is live, because WhatsApp, Facebook, LinkedIn and X must be able to open the pictures.

- Facebook and WhatsApp: [Sharing Debugger](https://developers.facebook.com/tools/debug/)
- LinkedIn: [Post Inspector](https://www.linkedin.com/post-inspector/)

If an old picture shows, use **Scrape Again** in the Sharing Debugger.
