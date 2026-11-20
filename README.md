# Apexo landing page

The single-screen landing page for [Apexo](https://apexo.app) — a free, open-source,
offline-first dental practice manager.

The page is one viewport tall and has no vertical scrolling. Moving the page left or right
(wheel, trackpad, swipe, drag, arrow keys or the straight timeline in the dock) advances the
screenshot carousel and the matching feature copy.

Live at [https://apexo.app](https://apexo.app)

Brand accent: `#004DFD` (`--accent` in the stylesheet).

## Files

| Path | Purpose |
| --- | --- |
| [`index.html`](index.html) | Page shell: top bar, stage, dock, menu |
| [`assets/css/site.css`](assets/css/site.css) | Design system, layout, motion, RTL and responsive rules |
| [`assets/js/i18n.js`](assets/js/i18n.js) | Language table and all copy (10 languages) |
| [`assets/js/app.js`](assets/js/app.js) | Carousel, gestures, language switching, platform detection |
| [`assets/screens/desktop/`](assets/screens/desktop) | Horizontal (PC) screenshots |
| [`assets/screens/mobile/`](assets/screens/mobile) | Vertical (phone) screenshots |

There is no build step. Open the page over any static file server.

## Replacing the screenshots

The images currently in `assets/screens/` are generated placeholders. Replace them with real
app screenshots using the same file names:

- Desktop set — 1600 × 1000 (16:10): `01-calendar.png` … `08-ownership.png`
- Mobile set — 430 × 932 (portrait): `01-calendar.png` … `08-ownership.png`

The browser picks the set automatically: portrait or narrow screens get the mobile images in a
phone frame, landscape screens 900 px and wider get the desktop images in a window frame. Both
frames are defined in `site.css`.
## Editing features

A feature lives in two places:

1. `FEATURES` in `assets/js/app.js` for the id, tint colour and the two image paths.
2. `features.<id>` in each language inside `assets/js/i18n.js` for the name, kicker, title and body.

The order in `FEATURES` is the order of the carousel. Every feature is a deep link:
`https://apexo.app/#patients`.

## Languages

Supported: English, Arabic, Spanish, Greek, Central Kurdish (Sorani), Persian, French, Italian,
Turkish and Urdu.

- The first visit guesses the language from `navigator.languages`; a manual choice is remembered in
  `localStorage` (`apexo.lang`).
- `?lang=ckb` (or `?lang=ar`) forces a language for previewing.
- Right-to-left languages set `dir="rtl"` on `<html>`, which flips the layout, the carousel
  direction, the timeline and the arrows automatically.
- To add a language, append it to `APEXO.LANGS` and add a matching entry under `APEXO.I18N`.
  Missing keys fall back to English.

## Downloads

The dock guesses the visitor's platform and uses it for the main download button. The chevron next
to it lists every platform (Windows installer, Microsoft Store, macOS, App Store, Google Play and
the web app); on wide screens the other platforms also appear as icon shortcuts.

Links are refreshed at runtime from
[`download.apexo.app/metadata.json`](https://download.apexo.app/metadata.json); the static URLs in
`PLATFORMS` are the fallback when that request fails.
