# Mohamad Faris Danial — Portfolio 2026

Portfolio covering Faris's work in computer hardware, customer and technical support, and teaching at Tech Terrain College, with a case study of his AssetFlow project at `/projects/assetflow/`. Built with Astro and Tailwind CSS 4.


## Requirements

- Node.js 24+
- Use Git Bash on Windows (PowerShell may block `npm`)

## Commands

```bash
npm install
npx playwright install chromium   # once, for end-to-end tests
npm run dev                       # http://localhost:4321
npm run verify                    # type check, unit tests, build, dist check, e2e tests
```

| Script | What it does |
|---|---|
| `npm run build` | Static build into `dist/` |
| `npm run test` | Vitest unit tests (`tests/unit`) |
| `npm run test:e2e` | Playwright tests against the built site (`tests/e2e`, desktop 1280px and phone 360px) |
| `npm run check:dist` | Privacy and size gate on `dist/` |
| `npm run assets:import` | Re-imports images and brand assets from the owner's folders |
| `npm run og` | Renders `scripts/og-image.svg` to `public/og-image.png` |

## Editing content

Most portfolio copy lives in typed data modules.

| File | Content |
|---|---|
| `src/data/profile.ts` | Name, tagline, about text, contact links, resume |
| `src/data/experience.ts` | Roles, periods and highlights (timeline and teaching section) |
| `src/data/skills.ts` | Practical skills and learning topics |
| `src/data/education.ts`, `src/data/credentials.ts` | Education and certificates |
| `src/data/assetflow.ts` | AssetFlow project card and case study |

Astro optimises the portrait, backgrounds and badges in `src/assets/` at build time. The downloadable portfolio resume is maintained separately in `public/resume.pdf`.

## Privacy rule

Several certificate PDFs print the owner's national IC number. **Never copy a certificate PDF into this repository.** Certificates appear as data cards only. `npm run check:dist` fails the build output if it finds an IC-shaped number or any PDF other than `resume.pdf`, and a unit test checks the same in the data modules.

## Deploying

Deploy `dist/` to Vercel (`vercel.json` sets security headers, including a Content Security Policy, and long-lived caching for `/_astro/*`). The canonical URL is `https://portfolio-nine-sandy-ysts5ij3xd.vercel.app`, set in `astro.config.mjs`, `src/site.config.ts` and `public/robots.txt`.
