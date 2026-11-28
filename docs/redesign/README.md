# Motion-first portfolio redesign

The existing Next.js application now leads with video editing and motion graphics for Arabic and English advertising. All 16 original project routes remain available. Two independent concept films bring the archive to 18 projects. Recovery commit `1244e09` records the original site.

[Desktop homepage](full-1440.jpg) · [Mobile homepage](full-390.jpg) · [Eight viewport sizes](breakpoints.jpg) · [Phase Shift watch page](phase-shift.jpg) · [Signal Radio watch page](signal-radio.jpg)

## Creative direction

I reviewed the live portfolio and six reference sites in Edge at desktop and mobile widths.

| Reference | Observation and application |
| --- | --- |
| [Ordinary Folk](https://www.ordinaryfolk.co/) | A short typographic introduction leads into work. The new hero identifies Baktash’s role in three lines and links directly to the first project. |
| [Studio Dumbar](https://studiodumbar.com/) | Minimal navigation leaves the screen available to moving work. The portfolio uses three persistent links, with playback attached to each film. |
| [BUCK](https://buck.co/) | Image scale and short captions establish project hierarchy. Each homepage tile pairs a large image with its name and scope. |
| [Giant Ant](https://www.giantant.ca/) | Project-specific writing explains the visual alongside it. Both new films have a dedicated viewing page and a readable description of the sequence. |
| [ManvsMachine](https://mvsm.com/) | Tight project adjacency makes the archive easy to scan. The new grid uses one consistent gutter and changes to a single column on small screens. |
| [Vidico](https://vidico.com/) | Service language makes the commercial application clear. The bilingual spot and motion graphics service page connect technique with a campaign brief. |

DM Sans, Manrope, and Geist were rendered with the actual headline and supporting line. DM Sans retained a clear distinction among the headline, bilingual specialty, and small project captions. A single local variable WOFF2 serves the site. The layout caps at 1,248 px. It uses the existing canvas, surface, media, ink, quiet, rule, and signal tokens. No palette exception was needed. [Rendered font comparison](type-comparison.jpg)

## Content and implementation

- The hero pairs responsive WebP derivatives of the original transparent PNG with a finite SVG portrait sequence, a timeline, and a replay control. Reduced-motion settings disable the animation.
- *Phase Shift* is a four-second procedural loop. *Signal Radio* is a six-second bilingual launch spot for a fictional station. Both are labeled as concepts on the homepage, in the archive, and on their watch pages. Lightweight muted previews load on demand. Native players and text descriptions serve the full films.
- The old homepage mixed verified work with generic company names, unsupported counters, and repeated reviews. The new page quotes the supplied company-profile review and links to the other source screenshots. The academy’s student gallery assigned the same photos to different names, so it was removed. Instructor listings, registration, and shop payment links remain available.
- The old project data referenced missing gallery files. Project pages now use the available media, show the recorded scope and disciplines, and omit repetitive generated outcomes. The archive uses ordinary crawlable links.
- The SEO audit located obsolete positioning in the homepage, layout metadata, Person schema, footer, and manifest. Each published page now has a unique title, description, canonical URL, and one H1. The site includes social images, Person, WebSite, ProfilePage, breadcrumbs, and video metadata where applicable. The two studies support a dedicated motion graphics service page.
- Contra, Freelancer, and Preply returned identifiable profile pages. The other retained social links met access or connectivity restrictions during the browser check. The Person schema includes only the three corroborated destinations.

The visual review used hierarchy and proximity to group title, media, and actions. Accessibility checks covered reduced motion, focus, text contrast, navigation, and operable media. SEO and performance checks used the published guidance below. [NN/g visual design principles](https://www.nngroup.com/articles/principles-visual-design/) · [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) · [Google video SEO](https://developers.google.com/search/docs/appearance/video) · [Web Vitals](https://web.dev/articles/vitals)

## Verification on November 28, 2026

| Local production homepage | Mobile | Desktop |
| --- | ---: | ---: |
| Lighthouse performance | 97 | 100 |
| Accessibility | 100 | 100 |
| Best practices | 100 | 100 |
| SEO | 100 | 100 |
| Largest Contentful Paint | 2.52 s | 0.55 s |
| Cumulative Layout Shift | <0.001 | <0.001 |
| Total Blocking Time | 10 ms | 0 ms |

Lighthouse 13.6.0 ran against the production server on localhost in headless Edge with simulated throttling and the standard mobile and desktop profiles. The table reports one final run per profile. The mobile LCP was 0.02 s above the 2.5 s target. Field LCP, INP, and CLS require post-release traffic.

- The production build and TypeScript check passed. The repository has no separate lint or unit-test script.
- All 23 sitemap pages returned HTTP 200, with unique titles and descriptions. All were checked for horizontal overflow at 1920, 1440, 1280, 1024, 768, 430, 390, and 360 px. Sample unknown routes returned 404. Both the historical shop path and an explicit apex-host request returned 308 to the intended destination.
- Parsed 85 structured-data entities across 23 generated HTML pages. Verified breadcrumb ordering and linked local files for both VideoObjects. Local internal-link checks passed.
- axe reported zero WCAG A/AA violations on eight representative pages. Edge checks covered skip-link focus, navigation without JavaScript, reduced motion, disclosure of feedback, muted touch playback, pausing offscreen, and native watch-page playback. Registration and purchase disclosures exposed their original destinations. No payment or enrollment was submitted.

## Changed files

| Area | Main files |
| --- | --- |
| Site shell, typography, motion | [Layout](../../app/layout.tsx), [styles](../../app/globals.css), [navigation](../../components/layout/Navigation.tsx), [footer](../../components/layout/Footer.tsx) |
| Homepage and portrait | [Homepage](../../app/page.tsx), [hero](../../components/home/Hero.tsx), [portrait sequence](../../components/home/PortraitSequence.tsx), [work](../../components/home/WorkSection.tsx), [introduction](../../components/home/AboutSection.tsx) |
| Projects and services | [Project data](../../data/projects.ts), [project previews](../../components/work/ProjectIndex.tsx), [playback](../../components/work/MotionPreview.tsx), [archive](../../app/work/page.tsx), [project pages](../../app/work/%5Bslug%5D/page.tsx), [motion graphics service](../../app/services/motion-graphics/page.tsx) |
| Site data, discovery, redirects | [Contact and services](../../data/site.ts), [feedback](../../data/feedback.ts), [sitemap](../../app/sitemap.ts), [manifest](../../public/site.webmanifest), [Next.js configuration](../../next.config.ts) |
| Academy, shop, media | [Academy and shop components](../../components/ecosystem/), [local font and license](../../public/fonts/), [portrait, share image, and project films](../../public/images/) |

The redesign is local. Deployment, actual video publication dates, production validation, sitemap submission, and indexing checks remain release actions. [Search Console and publication checklist](../../SEO-SETUP.md)
