# Portfolio release and Search Console

The canonical origin is `https://www.baktashwahidy.com`. Next.js generates the sitemap from the project archive and serves robots.txt. The application permanently redirects the apex hostname to www and the historical shop URL to /shop. Existing project paths are preserved.

## At publication

1. Deploy the production build through the existing hosting workflow. Confirm certificates and HTTP-to-HTTPS handling for both www and the apex host at the deployment edge.
2. Set `PHASE_SHIFT_PUBLISHED_AT` and `SIGNAL_RADIO_PUBLISHED_AT` to the actual ISO 8601 first-publication timestamps, including the time zone, for the two new films. Rebuild to include the dates in each statically generated VideoObject.
3. Fetch the production homepage, sitemap, robots file, motion graphics service page, and both watch pages. Check the poster, MP4, canonical URL, social image, redirects, and 404 response using the public domain.
4. Use Google's Rich Results Test on both published watch pages. The local checks cover parseable JSON-LD, breadcrumb positions, video names, durations, media paths, and visible native players. Google evaluates eligibility using the published page.

## With property access

- Open the verified domain property in Google Search Console. Preserve existing verification records. If a domain property still needs verification, complete Google's DNS challenge with the domain owner.
- Submit `https://www.baktashwahidy.com/sitemap.xml`. Use URL Inspection and its live test on the homepage, /services/motion-graphics, /work/phase-shift, and /work/signal-radio. Request indexing after confirming Google can reach the pages and media.
- Review Page indexing, Video indexing, and Core Web Vitals as data becomes available. Field targets at the 75th percentile are LCP ≤ 2.5 seconds, INP ≤ 200 milliseconds, and CLS ≤ 0.1.

[Google video search guidance](https://developers.google.com/search/docs/appearance/video) · [Core Web Vitals field thresholds](https://web.dev/articles/vitals)
