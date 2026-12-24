# Content guide

Most updates to this site are content changes, not code changes. This page covers where each piece of content lives and how to change it safely. After any change, run `npm run build` and `npm run lint`, and check the page in `npm run dev` in both light and dark mode.

| What | File | Images |
| --- | --- | --- |
| Events and workshops | `src/data/eventData.js` | `public/events/` |
| Board members (About page) | `src/data/boardMembers.json` | `public/boards/<year>/` |
| Home hero slideshow | `src/data/heroSlides.json` | `public/hero-images/` |
| Social links, email, phone | `src/constants/generalConstants.js` (`SOCIAL_LINKS`) | – |
| Site title and description (SEO) | `src/app/layout.js` (`metadata`) | – |
| Blog posts | Pulled from Medium automatically | – |

## Events

Each event is an object in `workshopData`:

| Field | Required | Notes |
| --- | --- | --- |
| `id` | yes | Unique number. Use the next unused one. |
| `boardYear` | yes | `"YY/YY"`, e.g. `"26/27"`. If it equals `CURRENT_BOARD_YEAR`, the event shows under **Current board** on `/events`; otherwise it shows under **Past boards**. |
| `date` | new events: yes | `"YYYY-MM"` or `"YYYY-MM-DD"`. Controls newest-first ordering and the date shown on the card. |
| `order` | no | Tie-breaker for events in the same month; lower comes first. |
| `title` | yes | |
| `description` | yes | One or two sentences. |
| `imageSrc` | yes | Path under `public`, e.g. `/events/mini-hackathon-2026-08.jpg`. |
| `altText` | yes | What the photo shows, for screen readers. |
| `imagePosition` | no | CSS `object-position` to fix the crop, e.g. `"50% 40%"`. |
| `organizer` | no | |
| `badgeText` | no | Only on older entries and no longer displayed; leave it out of new ones. |

The home page shows the 3 newest events automatically. You never need to reorder the array.

**Starting a new board year:** change `CURRENT_BOARD_YEAR` at the top of `eventData.js`.

## Board members

`boardMembers.json` is a list of years, **newest first**. The first entry is what `/about` shows by default.

```json
{
  "id": 1,
  "name": "Full Name",
  "position": "President",
  "image": "/boards/2026/Full_Name.png",
  "socialmedia": { "linkedin": "...", "github": "...", "instagram": "...", "facebook": "..." }
}
```

Only `linkedin`, `github`, `facebook` and `instagram` are shown as icons. Leave out any the person doesn't have. For a missing photo, use `/boards/maleAvatar.jpg` or `/boards/femaleAvatar.jpg`.

## Hero slideshow

`heroSlides.json` is a list of `{ "id": n, "background": "/hero-images/<file>" }`. The slides rotate every 5 seconds. Use wide landscape photos, around 1920px wide. White text sits on top of them, so darker images read better.

## Image guidelines

- Name files in kebab-case. For events, include the year and month (`genai-workshop-2026-03.jpg`). For people, use `First_Last.png`.
- Resize before committing: events and hero images around 1600 to 1920px wide, portraits around 600px. Aim for under 500 KB (under 300 KB for portraits). On macOS: `sips -Z 1600 photo.jpg`.
- Prefer `.jpg` or `.webp` for photos. Avoid `.jfif` and `.heic`.
- Images from another website only load if that host is listed in `next.config.mjs` (`images.remotePatterns`). It's simpler to download the image into `public/`.

## Blog

The `/blogs` page reads the club's Medium feed through the URL in `NEXT_PUBLIC_BLOG_API_URL` and shows the latest 6 posts. Publish on the [MS Club Medium page](https://medium.com/ms-club-of-sliit) and the posts appear here within a week (the feed is cached on the server and refreshed weekly, or on the next deploy); there's nothing to change in this repo.
