# CLAUDE.md

Website for the **MS Club of SLIIT** (student tech community). Next.js 15 App Router, React 18, plain JavaScript (no TypeScript), Tailwind CSS 3. Mostly static content driven by files in `src/data/`; the only network calls are the Medium blog feed and two form submissions to the club backend.

More detail: `docs/ARCHITECTURE.md` (how the code fits together) and `docs/CONTENT_GUIDE.md` (how to update events, board members, hero slides).

## Commands

```bash
npm install          # required first; a stale node_modules makes lint fail with "Cannot find module 'eslint-plugin-unused-imports'"
npm run dev          # http://localhost:3000
npm run lint         # next lint (ESLint 8, .eslintrc.json)
npm run build        # production build (output: 'standalone')
npx prettier --write <files>   # no config file, Prettier defaults
```

There is no test suite. **Verification = `npm run build` and `npm run lint` both pass**, which is exactly what CI (`.github/workflows/ci.yml`, Node 24) runs on pushes/PRs to `main` and `development`. For UI changes, also check the page in `npm run dev` in both light and dark mode and at mobile width.

The Husky pre-commit hook runs `lint-staged`: Prettier on `src/**/*.{js,jsx,json,html,css}` then ESLint on `src/**/*.{js,jsx}`. A failing commit means a lint error in a staged file; fix it, don't bypass with `--no-verify`.

## Layout

```
src/
  app/              routes: / (page.jsx), /about, /blogs, /events, /contact, /join-us
  components/       grouped by page: common/, home/, aboutUs/, blog/, events/, contact/, joinUs/
  data/             site content: eventData.js, boardMembers.json, heroSlides.json
  apis/index.js     all API calls (fetchBlogPosts, submitJoinForm, submitContactForm)
  utils/            apiUtils.js (axios client for backend), toastUtils.js (react-toastify wrapper)
  constants/        build-constants.js (env vars), apiConstants.js (endpoints), generalConstants.js (SOCIAL_LINKS)
  types/            Yup validation schemas (not TS types): contactUs/, joinUs/
public/             images: boards/<year>/, events/, hero-images/, assets/
```

Note the folder is `src/apis/` (plural), not `src/api/`. Import with the `@/` alias (`@/components/...`), which maps to `src/`.

## Conventions

- **Pages** are thin: `Header` + `Hero` (props for title/text/buttons, `compact` for sub-pages, optional mono `stamp`) + section components + `Footer`. Each page composes its own Header/Footer; there's no shared layout for them. `src/app/layout.js` only sets the fonts, the site-wide metadata defaults and title template, the theme bootstrap script and `<ToastContainer />`.
- **Page titles**: every `page.js` exports `metadata` with a short `title` (e.g. `"Events"`) and a `description`. The template in `layout.js` turns the title into `"Events | MS Club of SLIIT"`, and link previews (`og:title`) use it too. A new page must do the same, so `page.js` has to stay a server component; put `"use client"` in its section components instead.
- **Components**: PascalCase `.jsx`, default export, function components. Add `"use client"` only when the component uses state, effects, browser APIs or framer-motion. Some older files (`aboutUs/Team.js`, `aboutUs/join-our-section.js`, `app/about/about-us-2.js`) break the naming pattern; leave them unless a task is specifically about them.
- **Styling uses theme tokens, not raw colors.** Colors are CSS variables in `src/app/globals.css` (`:root` = light, `.dark` = dark), exposed as Tailwind colors in `tailwind.config.js`, so one class works in both themes:
  - surfaces: `bg-page`, `bg-card`, `bg-raised`, `bg-deep`
  - text: `text-fg`, `text-fg-2`, `text-fg-3`
  - borders: `border-line`, `border-line-strong`
  - the single accent: `bg-accent`, `text-accent-ink`

  Don't add `slate-*`, `gray-*`, `blue-*` or hex colors, or `dark:` variants for anything the tokens already cover.
- **Shared classes** in `globals.css`:
  - `.btn` plus a size (`.btn-lg`, `.btn-md`, `.btn-sm`) and a style (`.btn-primary`, `.btn-secondary`)
  - `.field`, `.field-label` and `.field-error` for every form input. Set `aria-invalid="true"` for the error state.
  - `.stamp`, the mono date and board-year label that is the site's signature detail

  Use these instead of restyling buttons and inputs.
- **Section layout**: content width `max-w-site`, page padding `px-6 md:px-8`, vertical rhythm `py-16 md:py-24` (home sections `py-20 md:py-28`). `common/BackgroundContainer` is exactly that wrapper. Headings are sentence case, `font-medium` (never bold), with `tracking-[-0.02em]` at 3xl and up.
- **Dark mode is class-based** (`.dark` on `<html>`). The inline script in `layout.js` sets the theme before hydration, and `common/ThemeToggle.jsx` toggles it (localStorage key `theme`). Don't add a second theme mechanism. Check every change in both themes.
- **Icons**: `lucide-react`, 16 to 20px with `strokeWidth={1.5}`, colored with a text token (usually `text-fg-3`), never their own colors. `react-icons` is only for brand logos. No emoji in the UI. `antd` is still installed but no longer imported; don't bring it back.
- **Fonts**: Inter (`font-sans`) for everything; JetBrains Mono (`font-mono`) only for dates, board years and counts.
- **Motion**: the default easing is `cubic-bezier(0.22, 1, 0.36, 1)` at 150ms. Use `transition-colors` or `transition-[transform,opacity]`, never `transition-all`. No `hover:scale`, looping or pulsing animation, or glow shadows. Use at most one short fade-and-rise (6 to 12px) on entry.
- **Images**: use `next/image`. Remote images only work for hosts listed in `next.config.mjs` `images.remotePatterns` (Medium CDN, Unsplash). Add a host there if you need a new one.
- **External links / social URLs** come from `SOCIAL_LINKS` in `constants/generalConstants.js`; don't hard-code them again.
- **ESLint rules that bite**: `curly` (always use braces, even for one-line `if`), `eqeqeq`, `prefer-const`, `no-var`, and unused imports/vars are errors. Prefix intentionally unused vars/args/caught errors with `_` (e.g. `catch (_err)`).

## Data and API

- **Events**: `src/data/eventData.js` exports `workshopData`, `CURRENT_BOARD_YEAR`, `sortEventsNewestFirst`, `formatEventDate`. Always render events through `sortEventsNewestFirst`; the home page shows the top 3, `/events` splits by `boardYear === CURRENT_BOARD_YEAR` into Current/Past tabs. Use the `add-event` skill.
- **Board members**: `src/data/boardMembers.json` is an array of years, **newest first**; index 0 is shown by default on `/about`. Use the `update-board` skill.
- **Backend**: `apiClient` in `utils/apiUtils.js` uses `NEXT_PUBLIC_BACKEND_BASE_URL`; endpoints live in `constants/apiConstants.js`; new calls go in `src/apis/index.js`. Validate forms with a Yup schema in `src/types/<feature>/index.js` and show results with `ToastUtils`.
- **Env**: copy `sample.env` to `.env` (`NEXT_PUBLIC_BACKEND_BASE_URL`, `NEXT_PUBLIC_BLOG_API_URL`). Both are `NEXT_PUBLIC_`, so they're inlined into the client bundle at build time; never put secrets in them. `NEXT_PUBLIC_BLOG_API_URL` is only read on the server (`/blogs` is ISR, revalidated weekly); without it the page shows its empty state.

## Current state worth knowing

- The **"Join" buttons** (desktop Header, the Hero's default first button, home `JoinSection`, About page CTA) temporarily point to a Microsoft Form instead of `/join-us`. The URL lives in one place, `JOIN_FORM_URL` in `constants/generalConstants.js`; switch it back to `"/join-us"` there when the page is ready. Don't change this unless asked. The mobile menu's "Join Us" and the footer still link to `/join-us`.
- **Hero links**: `button1Link` / `button2Link` set where the buttons go. Links starting with `http` open in a new tab automatically; internal routes and `#anchors` stay in the same tab. Pass `button1Target` / `button2Target` to override.
- `/join-us` reads prefill values from query params (`useSearchParams`), so its form must stay wrapped in `<Suspense>` or the build fails.

## Git workflow

- Branch from `main`, open a PR to `main`. Branch names seen in this repo: `feature/...`, `fix/...`, `chore/...`, `refactor/...`.
- Commit messages: Conventional Commits with an optional scope, e.g. `feat(events): ...`, `fix(contact): ...`, `chore(constants): ...`.
- Fill in `.github/pull_request_template.md`; include screenshots for visual changes.
- Keep PRs focused; no drive-by refactors or mass reformatting of untouched files.
