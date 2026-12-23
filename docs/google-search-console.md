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

## Check link previews

Previews work only after the site is live, because WhatsApp, Facebook, LinkedIn and X must be able to open the pictures.

- Facebook and WhatsApp: [Sharing Debugger](https://developers.facebook.com/tools/debug/)
- LinkedIn: [Post Inspector](https://www.linkedin.com/post-inspector/)

If an old picture shows, use **Scrape Again** in the Sharing Debugger.
