# AGENTS.md — Bar-menu-and-calendar-events

Pure static site (HTML + CSS + JS). No build step, no dependencies, no package.json.

## Quick start

Open any `.html` file in a browser — no server required. `index.html` is the entrypoint.

## Project structure

```
index.html    — Landing page (hero, about, "What's On" cards, specials)
menu.html     — Menu shell: ARIA tablist + empty tabpanels (no menu markup)
events.html   — Events page: inline JSON data tag, calendar + cards containers
style.css     — All styles (dark theme, custom properties, print styles)
script.js     — Shared utilities: toggleNav(), escHtml() (loaded on every page)
menu.js       — Menu data (MENU_ITEMS / MENU_TABS) + tab rendering + ARIA tabs
events.js     — Event engine: recurring rules, calendar widget, upcoming cards
images/       — Local hero images (axis-bar.jpg 800×600, hero-bg.jpg)
```

Menu items live in `menu.js` (`MENU_ITEMS`), not in the HTML. To change a
price or description, edit that object — shared items (Caesar, Mimosa) are
defined once and referenced from every tab that lists them.

## Events data

Recurring events are generated algorithmically by `events.js` (`AXIS_RULES`):
- Trivia Night: every Tuesday, 8–10 PM
- Live Music: every Monday and Friday, 9 PM
- Board Games & Chess Night: 2nd Thursday of each month, 7 PM
- Brunch: Thu–Sun (9 AM – 3 PM) — tints calendar cells only, no dots/cards

`events.html` holds an inline `<script id="events-data" type="application/json">`
tag used for (a) true one-off events and (b) overrides of recurring events.
Each entry:
```json
{ "name": "...", "date": "YYYY-MM-DD", "time": "...", "description": "...", "tag": "..." }
```

Override semantics: a JSON entry whose `name` exactly matches a recurring
event on that date overrides it in place — the JSON entry's time/tag/
description win, and the recurring event's defaults apply otherwise.
Non-matching JSON entries are treated as one-offs. The "What's Coming Up"
cards come from `axisUpcoming()`: the next occurrences of every rule plus
future one-offs, sorted by date — so the cards never go stale.

## Style conventions

- BEM-like class naming: `.block__element--modifier`
- Dark theme via CSS custom properties on `:root`; `@media print` swaps them for light
- Single `style.css` file, no preprocessors
- Fonts: Georgia (display), Helvetica Neue (body) — no external font loads
- Images are local (`images/`) — no external/CDN requests
- Interactive calendar cells are `<button>` elements (keyboard + screen-reader access)

## Remote

`https://github.com/coding-with-hans-heinemann/Bar-menu-and-calendar-events.git`