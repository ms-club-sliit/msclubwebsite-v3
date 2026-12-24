# Architecture

How the MS Club website fits together. For day-to-day content updates, see [CONTENT_GUIDE.md](./CONTENT_GUIDE.md).

## Stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router), React 18, JavaScript |
| Styling | Tailwind CSS 3 with theme tokens (CSS variables in `src/app/globals.css`), `darkMode: "class"` |
| Motion | framer-motion (`swiper` is installed but unused) |
| Icons | lucide-react (UI), react-icons (brand logos) |
| UI kit | None. `antd` is still in `package.json` but no longer imported |
| HTTP | axios (`utils/apiUtils.js`) |
| Validation | Yup (`src/types/`) |
| Notifications | react-toastify via `utils/toastUtils.js` |
| Build output | `output: "standalone"` (self-hosted Node server) |

## Routes

| Route | File | Main components | Data source |
| --- | --- | --- | --- |
| `/` | `app/page.jsx` | `home/*` (About, History, Events, Benefits, Join) | `data/eventData.js`, `data/heroSlides.json` |
| `/about` | `app/about/page.js` re-exports `about-us-2.js` | `aboutUs/Team.js`, `aboutUs/join-our-section.js` | `data/boardMembers.json` |
| `/events` | `app/events/page.jsx` | `events/EventSection.jsx`, `events/EventCard.jsx` | `data/eventData.js` |
| `/blogs` | `app/blogs/page.jsx` | `blog/BlogSection.jsx` (server), `blog/BlogList.jsx`, `blog/BlogCard.jsx` | Medium RSS-to-JSON feed (`NEXT_PUBLIC_BLOG_API_URL`), fetched on the server, revalidated weekly |
| `/contact` | `app/contact/page.js` | `contact/contactFormSection.jsx` | POST `/contact` |
| `/join-us` | `app/join-us/page.js` | `joinUs/JoinUsFormSection.jsx` (two-step form) | POST `/application` |

Every page renders its own `common/Header` and `common/Footer`, and most render `common/Hero` with page-specific props. `app/layout.js` holds the font (Inter), site metadata, the pre-hydration theme script and the global `<ToastContainer />`.

## Rendering model

Almost every section component is a client component (`"use client"`) because of framer-motion, state or browser APIs. Content in `src/data/` is imported straight into components and bundled at build time, so a content change needs a rebuild and redeploy. The one exception is `/blogs`: `blog/BlogSection.jsx` is an async server component that fetches the Medium feed and passes the posts to the client `blog/BlogList.jsx` (search). The route is ISR (`revalidate = 604800`, one week), so the feed is fetched at build time and then at most once a week; if a revalidation fails, the last good page keeps being served. There are no Route Handlers, server actions or middleware.

## Data flow for network calls

```
component ──> src/apis/index.js ──> utils/apiUtils.js (axios, baseURL = NEXT_PUBLIC_BACKEND_BASE_URL, 15 s timeout)
                    │                   └─ response interceptor turns HTTP errors into Error("Server error: <status>")
                    └─ fetchBlogPosts (server only) uses fetch() with next.revalidate = BLOG_REVALIDATE_SECONDS against NEXT_PUBLIC_BLOG_API_URL and returns the first 6 `.items`, mapped to { id, title, link, author, image, pubDate }
```

- Endpoint paths are in `constants/apiConstants.js` (`JOIN_API_ENDPOINT = "/application"`, `CONTACT_API_ENDPOINT = "/contact"`).
- The backend is a separate service and isn't in this repo.
- Forms validate with Yup (`types/joinUs` has two schemas, one per step; `types/contactUs`), then call the API and report through `ToastUtils.success/error/warn/info`.
- `BlogSection` parses each post's HTML `description` with `DOMParser` to find the cover image and shows the first 6 posts.

### Adding a new API call

1. Add the path to `constants/apiConstants.js`.
2. Add a function to `src/apis/index.js` that uses `apiClient` and returns `response.data`.
3. If it takes user input, add a Yup schema under `src/types/<feature>/index.js`.
4. Call it from the component and handle errors with `ToastUtils`.

## Theming

- `layout.js` injects an inline script that reads `localStorage.theme` (falling back to `prefers-color-scheme`) and sets the `dark` class and `data-theme` on `<html>` before React hydrates. This prevents a flash of the wrong theme. `<html suppressHydrationWarning>` is set for the same reason.
- `common/ThemeToggle.jsx` toggles and persists the theme.
- Components use theme tokens (`bg-card`, `text-fg-2`, `border-line` and so on). Their values switch with the `.dark` class, so components rarely need `dark:` variants.

## Environment

| Variable | Used by | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_BACKEND_BASE_URL` | `utils/apiUtils.js` | Join and contact form submissions |
| `NEXT_PUBLIC_BLOG_API_URL` | `apis/index.js` | Returns JSON with an `items` array (RSS-to-JSON of the club's Medium feed). Read only on the server; if unset, `/blogs` shows its empty state |

Both are read through `constants/build-constants.js` and inlined at **build** time. Changing them means rebuilding. They're public, so never store secrets in them.

## Tooling

- **ESLint** (`.eslintrc.json`): `next/core-web-vitals` plus `unused-imports`, `curly`, `eqeqeq`, `prefer-const`, `no-var`.
- **Prettier**: defaults (no config file). Runs on staged files through lint-staged.
- **Husky** `pre-commit`: `npx lint-staged`.
- **CI** (`.github/workflows/ci.yml`): Node 24, `npm install`, `npm run build`, `npm run lint` on pushes/PRs to `main` and `development`.

## Known quirks and tech debt

- The "Join" buttons point to a Microsoft Form (`JOIN_FORM_URL` in `constants/generalConstants.js`) while `/join-us` is being fixed. The mobile menu and footer still link to `/join-us`.
- File naming is inconsistent in `aboutUs/` and `app/about/` (`Team.js`, `join-our-section.js`, `about-us-2.js`).
- Unused files still in the tree: `components/events/EventHeroSection.jsx`, `components/home/EventCard.jsx`, `components/joinUs/FeatureCard.jsx`.
- `antd` and `@ant-design/icons` are installed but unused, so they can be removed from `package.json`.
- `swiper` is in `dependencies` but never imported.
- The 2026 board entry in `boardMembers.json` uses photos from `public/boards/2025/`.
