# TerraVale · Land & Cultivation

A responsive, fictional agricultural land and farm-management concept. TerraVale is not affiliated with Daily Food Farms or any other business. This site does not sell land, solicit investment, predict returns, transmit enquiries, or collect personal information.

## Run locally

Use Node.js 22.19+ or Node.js 24 and npm. The exact dependency graph is recorded in `package-lock.json`.

```sh
npm ci
npm run dev
```

Open <http://localhost:3000>. There is no database, API key, login, or required environment variable.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run lint` | ESLint with Next.js and TypeScript rules |
| `npm run typecheck` | TypeScript in strict mode |
| `npm test` | Unit tests for pricing maths and form validation |
| `npm run build` | Compile and prerender the production site |
| `npm start` | Serve the production build locally |
| `npm run test:e2e` | Chromium interaction, breakpoint and accessibility tests |

Before the first browser run, use `npx playwright install chromium`. Run `npm run build` before the browser suite. The default suite starts a local production server. To test an existing build, set `BASE_URL`; set `CHROMIUM_PATH` only if you want to supply an existing Chromium executable.

## How the code fits together

- `src/app/`: the App Router entry point, root layout, global styles, metadata and favicon. The page is prerendered; the server renders the main composition and static editorial content.
- `src/sections/`: each page section in reading order. Navigation, tab switching, estimator, FAQ and enquiry are interactive client boundaries; their state stays local.
- `src/components/`: shared logo, heading/kicker, native dialog navigation and progressive scroll reveals.
- `src/lib/content.ts`: model types, fictional offerings, crop rates, journey and FAQs. Edit copy here, not in event handlers.
- `src/lib/estimate.ts`: a pure function computes separate land and management lines. All rates are fictional naira per 1,000 m²; crop management is for one sample season. Valid areas are 250–5,000 m² in increments of 250. Own ignores the crop; Grow never includes land.
- `src/lib/enquiry.ts`: pure, local form validation. The interactive form never submits a network request and is disabled until JavaScript is ready.
- `tests/`: Node unit tests and Playwright browser checks. Axe provides an additional automated check; it does not replace manual accessibility testing.
- `public/images/`: locally bundled WebP photos. Next.js serves responsive image variants. The hero uses a separately cropped mobile source; galleries use lazy loading.

## Design decisions

Serif headlines, a botanical mark, forest and ivory, a photographic hero and editorial figures rather than a repeated card grid. Short labels distinguish the three participation models. The calculator shows both cost lines instead of hiding what's not included. Links and labels are descriptive; the mobile navigation uses a native modal for focus trapping and Escape handling. Tailwind tokens and utilities sit alongside shared editorial CSS. Motion is reserved for the tab panel and total; CSS handles simple interactions and reduced-motion preferences. No animation is necessary to read the page.

## Photo and font credits

All photographs are illustrative stock, not locations or workers belonging to TerraVale. Images are resized and cropped for this page.

| File | Original |
| --- | --- |
| Hero (desktop, mobile and social preview) | [Yiquan Zhang, Unsplash](https://unsplash.com/photos/aerial-view-of-patterned-fields-amidst-rolling-hills-at-sunrise-TKkW304M4Tw) |
| Field | [Bernd Dittrich, Unsplash](https://unsplash.com/photos/aerial-view-of-a-farm-field-with-rows-of-crops-u-epjX1aCd8) |
| Planting | [Planting seedlings, Pexels](https://www.pexels.com/photo/anonymous-farmer-planting-seedlings-into-soil-7728082/) |
| Tomato | [Red tomatoes on plant, Pexels](https://www.pexels.com/photo/red-tomatoes-on-plant-7745029/) |
| Habanero | [Small red habanero, Pexels](https://www.pexels.com/photo/small-red-habanero-pepper-growing-8494295/) |
| Sweet pepper | [Red pepper on plant, Pexels](https://www.pexels.com/photo/vibrant-red-pepper-growing-on-plant-33236783/) |
| Cucumber | [Cucumber growing on a vine, Pexels](https://www.pexels.com/photo/green-cucumber-growing-on-a-vine-in-garden-31737290/) |
| Greenhouse | [Plantation of tomatoes, Pexels](https://www.pexels.com/photo/plantation-of-tomatoes-8180574/) |
| Harvest | [Harvested tomatoes and peppers, Pexels](https://www.pexels.com/photo/close-up-of-fresh-harvested-tomatoes-and-peppers-33816607/) |

Licences: [Unsplash](https://unsplash.com/license), [Pexels](https://www.pexels.com/license/). Fonts: Newsreader and DM Sans, self-hosted WOFF2 subsets from Fontsource under the SIL Open Font License (licence files beside the fonts in `src/fonts/`). The TerraVale mark is original to this project.

## Deploy on Vercel

1. In a Vercel Hobby account for personal, non-commercial work, choose **Add New → Project** and import `mosesanidugbe/landing-page`.
2. Select **Next.js**, repository root, and Node.js 24.x. Leave install and build commands at their defaults and production branch at `main`.
3. Deploy. Use the free `.vercel.app` production URL. Check it in a signed-out window. If Deployment Protection blocks production visitors, change only this project's production access to public.
4. Open the estimator and submit a fictional enquiry; no external service should be contacted. The Open Graph route uses Vercel's production URL at build time.

## Known limitations

No real offers, availability, prices, operational monitoring or enquiry delivery. The range is bounded and the cost model intentionally does not include tax, fees, negotiations or production variability. Mobile widths are tested in Chromium emulation, not on physical devices; manual screen-reader and cross-browser performance tests are not part of the suite. Lighthouse is a synthetic measurement and can vary with the machine and network.
