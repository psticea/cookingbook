# Testing

## Approach

Automated tests are component and unit tests run with the project's test runner on every change; no end-to-end suite exists yet (see Q3). The project-level scenarios below are checked manually in a browser on a phone-sized and a desktop-sized viewport, in both languages and both themes. Recipe files are checked with the recipe validation script.

## Tests

| ID | Test | Covers | Type | Added | State |
|---|---|---|---|---|---|
| TS1 | Given the home page, when the visitor searches a title fragment and selects filter keywords, then only matching recipes remain, grouped by category, and sorting by cost reorders them. | AC1, R1.1–R1.4, NFR1 | manual | 2026-11-28 | not written |
| TS2 | Given a recipe page, when the visitor changes servings, ticks ingredients, switches language, and saves a note, then quantities scale, ticks remain, and the note is there after a reload while ticks are cleared. | AC2, R2.1–R2.4 | manual | 2026-11-28 | not written |
| TS3 | Given a first visit, when the visitor switches to English, dark theme, and large text and returns later, then the site opens in Romanian on the first visit and with the chosen preferences on the return. | AC3, R3.1–R3.3 | manual | 2026-11-28 | not written |
| TS4 | Given a recipe with an unpriced ingredient and nutrition data, when the visitor opens it, then the cost breakdown shows a partial estimate, the card shows an approximate cost, the Prices page lists the prices, and nutrition per serving is shown. | AC4, R4.1–R4.5 | manual | 2026-11-28 | not written |
| TS5 | Given a new valid recipe JSON in a category folder, when the site is validated and built, then validation passes and the recipe appears on the static site. | AC5, R5.1–R5.3 | manual | 2026-11-28 | not written |
| TS6 | Given the deployed site, when each page is opened at 320 px and on desktop, then the layout follows the design system, the About and Cooking Basics pages load, no cookies are set, and page views are recorded. | NFR1–NFR3 | manual | 2026-11-28 | not written |
