---
name: verify
description: Run the same checks CI runs (lint + production build) for the MS Club website and report the result. Use before committing, before opening a PR, or when asked to check, verify or test changes.
---

# Verify

There is no test suite; CI (`.github/workflows/ci.yml`) runs exactly a build and a lint, so do the same.

1. If `node_modules` is missing, or lint says `Cannot find module 'eslint-plugin-unused-imports'`, run `npm install` first.
2. `npm run lint`. Fix every error. Common ones here: missing braces (`curly`), `==` instead of `===` (`eqeqeq`), unused imports or vars (delete them, or prefix with `_` if intentionally unused).
3. `npm run build`. Common failures:
   - `useSearchParams() should be wrapped in a suspense boundary`: wrap the client component in `<Suspense>` (see `src/app/join-us/page.js`).
   - `Invalid src prop ... hostname is not configured`: add the host to `images.remotePatterns` in `next.config.mjs`.
   - Hooks or browser APIs in a component without `"use client"`.
4. If UI changed: `npm run dev`, then open the affected routes in light and dark mode at both mobile and desktop width. Check the browser console for errors.
5. Report what passed and what failed, with the relevant output. Don't call it done if the build or lint failed.
