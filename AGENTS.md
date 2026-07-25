# Encurage Web Repository Instructions

## Repository scope

This repository contains the public Encurage marketing and help-center website.
It is a React/Create React App web project.

It does not contain the React Native app, native iOS or Android projects,
Firebase Functions, authentication, push-notification, in-app billing, or
medication-scheduling implementation. Redirect those tasks to the appropriate
mobile/backend repository. Do not infer product behavior from website copy.

## Repository map

- `src/index.js`: browser entry point and global CSS imports
- `src/App.js`: route tree and top-level providers
- `src/layouts/`: shared site and Help Center layouts
- `src/pages/`: route-level marketing, FAQ, and policy content
- `src/components/`: reusable UI and browser integrations
- `src/css/`: global and page-oriented styles
- `src/imgs/`, `src/assets/`: images and animation assets
- `scripts/generate-sitemap.js`: sitemap route list and generation
- `public/`: HTML shell, manifests, icons, robots, and sitemap

## Setup and commands

- Install from the lockfile with `npm ci`.
- Start locally with `npm start`.
- Lint with `./node_modules/.bin/eslint src --ext .js,.jsx`.
- Run tests noninteractively with:
  `CI=true npm test -- --watchAll=false --watchman=false`
- Build with `npm run build`.
- Never run `npm run eject`.

`npm run build` rewrites `public/sitemap.xml`. Inspect that diff and include it
only when intentional.

## Code conventions

- Use functional React components and hooks.
- Preserve named exports and existing PascalCase component filenames.
- Use JavaScript/JSX, double quotes, semicolons, and existing CSS organization.
- Do not introduce TypeScript syntax without adding and approving a complete
  TypeScript configuration.
- Keep route components focused; isolate reusable integration logic.
- Prefer native semantic controls over clickable `div` elements.
- New controls must support keyboard use, focus states, accessible names, and
  appropriate ARIA state.

## Routes, sitemap, and SEO

When routes change, update and verify:

1. `src/App.js`
2. Header/footer or Help Center navigation
3. `scripts/generate-sitemap.js`
4. Page Helmet metadata and canonical URL
5. Route and sitemap tests

Preserve existing public URLs unless a redirect and SEO migration are approved.

## Privacy and integrations

- Nonessential analytics and third-party calls must be consent-gated.
- Consent choices must persist and be testable.
- External submissions must verify server success, report failures accurately,
  permit retry, and prevent duplicate submission.
- Do not log email addresses, health information, or other personal data.
- Do not add secrets or privileged credentials to frontend code.
- Document approved public client identifiers and endpoint ownership.

## Protected content

Medical, medication-safety, privacy, legal, and subscription-copy changes
require approval from the designated product/legal or clinical owner.
Do not silently change pricing, entitlements, medical claims, or policy meaning.

## Verification

For behavior changes:

1. Add or update focused automated tests.
2. Run ESLint.
3. Run noninteractive tests with Watchman disabled.
4. Run the production build.
5. Verify mobile, tablet, and desktop behavior when UI changes.
6. Inspect `git diff` and generated sitemap changes.
7. Report every skipped or unavailable check.

Do not use `--passWithNoTests` as the permanent test gate.

## Worktree and release safety

- Preserve unrelated tracked and untracked user changes.
- Do not deploy, publish, change production services, or alter external
  integrations without explicit authorization.
- Keep changes narrowly scoped and reversible.
