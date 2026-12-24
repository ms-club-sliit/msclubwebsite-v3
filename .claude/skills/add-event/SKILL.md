---
name: add-event
description: Add a new event or workshop to the MS Club website (src/data/eventData.js plus its photo in public/events/). Use when asked to add, update or remove an event, workshop, hackathon or session, or to start a new board year for events.
---

# Add an event

Events live in `src/data/eventData.js` (`workshopData` array). They appear on the home page "Event Highlights" (newest 3) and on `/events` (Current Board / Past tabs). Both views sort with `sortEventsNewestFirst`, so **array order doesn't matter**; `date` and `order` do.

## Steps

1. **Photo**: put the image in `public/events/`. Name it `kebab-case-title-YYYY-MM.jpg` (e.g. `devops-workshop-sysco-labs-2026-10.jpg`). Keep it web-sized (around 1600px wide, ideally under 500 KB). If the user gave a large image and `sips` (macOS) is available: `sips -Z 1600 <file>`.
2. **Entry**: add an object to `workshopData`. Use the next unused `id` (check the largest existing one; ids must be unique because they're React keys).

   ```js
   {
     id: 28,                         // unique
     boardYear: "26/27",             // "YY/YY"; matches CURRENT_BOARD_YEAR => "Current Board" tab
     date: "2026-11",                // "YYYY-MM" or "YYYY-MM-DD"; drives newest-first sort and the date shown
     order: 1,                       // optional tie-breaker within the same month, lower first
     title: "Intro to Azure – by Company",
     organizer: "Company",           // optional
     description: "One or two sentences.",
     imageSrc: "/events/intro-to-azure-2026-11.jpg",
     altText: "Describe what's in the photo, not the event name",
     imagePosition: "50% 40%",       // optional CSS object-position to frame the crop
   }
   ```

   Older entries have no `date`; they sort after dated ones in their original order, and their cards show only the board year. Give every new entry a `date`. Older entries also carry a `badgeText` field, which the cards no longer display, so don't add it.
3. **New board year**: if the event belongs to a new board, update `CURRENT_BOARD_YEAR` at the top of the file. Every event with a different `boardYear` then moves to the Past tab.
4. **Check**: `npm run lint` and `npm run build`, then in `npm run dev` look at `/` (Event Highlights) and `/events` in light and dark mode. Check the photo crop and adjust `imagePosition` if faces are cut off.

## Removing or editing

Edit or delete the object. If you delete the last entry that uses an image, delete the image from `public/events/` too.
