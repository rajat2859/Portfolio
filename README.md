# Rajat Verma Portfolio

A responsive portfolio built with Next.js App Router, React, TypeScript, and Tailwind CSS.

## Run locally

Requires Node.js 20.9 or newer.

Development and builds use Next.js's supported Webpack mode because Windows Application Control on the development machine blocks the native compiler required by Turbopack. Webpack supports Next.js's WebAssembly compiler fallback.

```sh
npm install
npm run dev
```

Open http://localhost:3000. The portfolio does not require an API key or a backend. Contact actions support email, Gmail in the browser, phone calls, WhatsApp, LinkedIn, and GitHub. Copying uses the browser clipboard on HTTPS or localhost and provides a manual-copy instruction if permission is denied.

Edit profile, experience, skills, and project content in `src/data/portfolioData.ts`. The home route is `src/app/page.tsx`, which renders the portfolio in `src/App.tsx`. Feature components live in `src/features/`. Interactive features use client components; the page shell, hero, biography, skills, and footer render as server components. Global styles and page metadata are loaded by `src/app/layout.tsx`. CSS animations respect the reduced-motion preference and keep the hero visible without JavaScript.

## Validate and build

```sh
npm run lint
npm run build
npm run start
```


`npm run lint` runs Next.js route type generation and TypeScript checking (also available as `npm run typecheck`). `npm run preview` is an alias for the production server and requires a build first.

Deploy to a Next.js-compatible host, or run `npm run build` followed by `npm run start` on a Node.js server. The build output is `.next/`; the old Vite `dist/` deployment no longer applies. `npm run clean` removes generated `.next/`, `out/`, legacy `dist/`, and TypeScript build-cache files and works on Windows, macOS, and Linux.

## Browser checks

```sh
npx playwright install chromium
npm run build
npm run test:e2e
```

The browser checks start an isolated production server on port 3100. Chromium covers 14 viewport widths from 320px to 2560px, automated accessibility, keyboard navigation, all project filters, image and clipboard failure handling, contact destinations, direct section links, and content visibility without JavaScript. Responsive screenshots are saved in `test-results/`. Automated accessibility checks supplement manual review; they do not certify complete accessibility compliance.

For the additional Firefox and WebKit checks, run `npx playwright install firefox webkit`, then `npm run test:e2e:all`. Those browser engines also require their native host libraries. On the current development machine, Playwright reports unavailable DLLs and cannot launch Firefox or WebKit; Chromium is the verified default suite.

TypeScript rejects unused local variables and parameters. To check for unused files, exports, and dependencies across the project, run `npm exec --yes --package=knip -- knip --no-progress`.

## Design and contact configuration

The visual system is in `src/index.css`. Shared contact URLs are derived from profile data in `src/data/contactLinks.ts`, so the navigation, biography, hero, and contact cards stay consistent. Real project screenshots live in `public/projects/`; the cards retain a usable link if an image fails.

The LinkedIn profile is configured as `https://www.linkedin.com/in/rajat-verma-49a9b1181/`. Update the email or phone number in `src/data/portfolioData.ts` to update all active contact actions, including the WhatsApp country code.
