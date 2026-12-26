# Axis — Bar Menu & Calendar Events

A small static website for **Axis**, a bar at 3048 Dundas Street West —
"Junction's oldest bar." Pure HTML + CSS + vanilla JS: no build step, no
dependencies. Open any page directly in a browser.

## Pages

| Page | File | What's there |
|---|---|---|
| Landing | `index.html` | Hero, about + hours, "What's On" poster cards, weekly specials |
| Menu | `menu.html` | Bar / Food / Brunch tabs (ARIA tablist), print button |
| Events | `events.html` | Interactive month calendar with day details, "What's Coming Up" cards |

Shared: `style.css` (all styles), `script.js` (`toggleNav`, `escHtml`),
`menu.js` (menu data + tabs), `events.js` (event engine + calendar + cards),
`images/` (local hero images).

## Updating the menu

All menu content lives in `menu.js`:

- `MENU_ITEMS` — one object per item: `{ name, desc?, price }`. Items shared
  between tabs (Caesar, Mimosa) are defined once and referenced by key.
- `MENU_TABS` — one entry per tab: `{ id, label, note?, sections }`, where each
  section is `{ title, note?, items: [itemKey, ...] }`.

Add an item → add it to `MENU_ITEMS`, then reference its key from the right
section in `MENU_TABS`. `menu.html` itself contains no menu markup — it's just
the tab buttons and empty panels that `menu.js` fills in.

## Updating events

Two sources are merged at runtime by `events.js`:

1. **Recurring rules** (`AXIS_RULES` / `AXIS_BRUNCH` in `events.js`):
   - Trivia Night — every Tuesday, 8–10 PM
   - Live Music — every Monday & Friday, 9 PM
   - Board Games & Chess Night — 2nd Thursday of each month, 7 PM
   - Brunch — Thu–Sun 9 AM–3 PM (calendar tint only, no dots or cards)

2. **Inline JSON** — a `<script id="events-data" type="application/json">` tag
   in `events.html`:

   ```json
   { "name": "Trivia Night", "date": "2026-03-17", "time": "8 PM – 10 PM",
     "description": "…", "tag": "Social" }
   ```

   Use it to:
   - **add a true one-off** (any new name) — it appears on that date only; or
   - **override a recurring event** — match the recurring event's name exactly
     on a given date and that entry's `time` / `tag` / `description` win.

The calendar and the "What's Coming Up" cards both render from this merged
result, so they can never drift out of sync. Upcoming cards show the next
occurrences of every recurring rule plus future one-offs, sorted by date.

## Conventions

- BEM-like classes (`.block__element--modifier`), dark theme via CSS custom
  properties on `:root`, light `@media print` override for the menu page.
- No external requests — fonts are system stacks, images are local.
- Calendar day cells are `<button>`s: arrow keys move between days, Enter
  opens the day detail.