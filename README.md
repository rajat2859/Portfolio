# Rajat Verma Portfolio

A responsive React and TypeScript portfolio built with Vite, Tailwind CSS, and Motion.

## Run locally

```sh
npm install
npm run dev
```

Open http://localhost:3000. The portfolio does not require an API key or a backend. Contact actions support email, Gmail in the browser, phone calls, WhatsApp, LinkedIn, and GitHub. Copying uses the browser clipboard on HTTPS or localhost and provides a manual-copy instruction if permission is denied.

Edit profile, experience, skills, and project content in `src/data/portfolioData.ts`. The components rendered by `src/App.tsx` live in `src/features/`.

## Validate and build

```sh
npm run lint
npm run build
npm run preview
```


Deploy the generated `dist/` directory to a static host. `npm run clean` removes the generated build and works on Windows, macOS, and Linux.

## Design and contact configuration

The visual system is in `src/index.css`. Shared contact URLs are derived from profile data in `src/data/contactLinks.ts`, so the navigation, biography, hero, and contact cards stay consistent. Real project screenshots live in `public/projects/`; the cards retain a usable link if an image fails.

The LinkedIn profile is configured as `https://www.linkedin.com/in/rajat-verma-49a9b1181/`. Update the email or phone number in `src/data/portfolioData.ts` to update all active contact actions, including the WhatsApp country code.
