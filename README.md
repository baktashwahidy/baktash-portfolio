# Baktash Wahidy portfolio

Next.js App Router portfolio for video editing, motion graphics, and Arabic and English video advertising. The archive includes two independent motion concepts and the existing graphic design work.

## Run locally

Use the checked-in npm lockfile.

```sh
npm ci
npm run dev
```

Use `npm run check` for TypeScript, `npm run build` for a production build, and `npm start` to serve that build.

## Content

- Edit contact information and services in `data/site.ts`. The homepage uses the original portrait in `public/images/_Cover.png` through responsive WebP derivatives.
- Maintain project descriptions, images, film descriptions, and media URLs in `data/projects.ts`. The two featured films are selected in `lib/projects.ts`. The other projects populate the two scrolling rows.
- The original academy and shop remain available at `/imkon` and `/shop`.

See [release checks](SEO-SETUP.md) and the [redesign report](docs/redesign/README.md).
