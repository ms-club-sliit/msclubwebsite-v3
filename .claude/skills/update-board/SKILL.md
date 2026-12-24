---
name: update-board
description: Add or edit board members / executive committee on the About page (src/data/boardMembers.json plus photos in public/boards/<year>/). Use when asked to add a new board year, change a member's name, position, photo or social links, or remove a member.
---

# Update the board

The board shown on `/about` (component `src/components/aboutUs/Team.js`) comes from `src/data/boardMembers.json`.

## Shape

```json
[
  {
    "id": 1,
    "year": "2026",
    "board": [
      {
        "id": 1,
        "name": "Full Name",
        "position": "President",
        "image": "/boards/2026/Full_Name.png",
        "socialmedia": {
          "linkedin": "https://www.linkedin.com/in/...",
          "instagram": "https://instagram.com/...",
          "github": "https://github.com/..."
        }
      }
    ]
  }
]
```

- The top-level array is **newest year first**. Index 0 is what `/about` shows by default; the arrows step to older years.
- Members appear in array order, so list them by seniority (President, Vice President, Secretary, ...).
- `socialmedia`: `Team.js` renders only `linkedin`, `github`, `facebook` and `instagram` icons. Older boards also carry `twitter` and `mlsa`, which are stored but never shown. Leave out keys the member doesn't have. Showing a new network means changing `Team.js`.
- `id` values only need to be unique within their array.

## Adding a new board year

1. Create `public/boards/<year>/` and add photos named `First_Last.<ext>` (square-ish, around 600px, under 300 KB). No photo? Use `/boards/maleAvatar.jpg` or `/boards/femaleAvatar.jpg`.
2. Insert a new object at the **start** of the array with `"year": "<year>"`, then renumber the top-level `id`s so they stay sequential (cosmetic, but keep it tidy).
3. Keep the JSON valid. Prettier (run by the pre-commit hook) will reformat it.

Note: the current 2026 entry points at images in `public/boards/2025/`. That's existing data; don't move those files unless asked.

## Check

`npm run build`, then in `npm run dev` open `/about`: step through the years, check that photos load and that the social icons link correctly in light and dark mode.
