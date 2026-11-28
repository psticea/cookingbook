# Requirements

## AC1: A visitor can browse all recipes by category and narrow them with title search and keyword filters

| ID | Requirement | Added | State | Completed |
|---|---|---|---|---|
| R1.1 | The home page lists every recipe, grouped by its category. | 2026-11-28 | completed | |
| R1.2 | Typing at least 2 characters in the search bar shows only recipes whose title, in the current language, contains the text. | 2026-11-28 | completed | |
| R1.3 | Selecting filter keywords shows only recipes that have all selected keywords; search and filters apply together. | 2026-11-28 | completed | |
| R1.4 | Recipes can be sorted, including by cost per serving. | 2026-11-28 | completed | |

## AC2: A visitor can cook from a recipe page

| ID | Requirement | Added | State | Completed |
|---|---|---|---|---|
| R2.1 | A recipe page shows the image, preparation time, servings, effort level, ingredients (grouped by subsection when defined), and instructions. | 2026-11-28 | completed | |
| R2.2 | Changing servings recalculates every ingredient quantity proportionally. | 2026-11-28 | completed | |
| R2.3 | Ingredients can be ticked off; ticks survive changing servings, language, or text size and reset when another recipe is opened or the page reloads. | 2026-11-28 | completed | |
| R2.4 | A visitor can write a personal note for a recipe and find it again on a later visit in the same browser. | 2026-11-28 | completed | |

## AC3: All content is available in Romanian and English, with remembered preferences

| ID | Requirement | Added | State | Completed |
|---|---|---|---|---|
| R3.1 | Romanian is the default language; every page and recipe can be shown in English. | 2026-11-28 | completed | |
| R3.2 | The visitor can switch theme (light, dark) and text size (normal, large). | 2026-11-28 | completed | |
| R3.3 | Language, theme, and text size are kept across pages and visits. | 2026-11-28 | completed | |

## AC4: Each recipe shows an estimated cost and nutrition per serving

| ID | Requirement | Added | State | Completed |
|---|---|---|---|---|
| R4.1 | A recipe page shows a cost breakdown at the selected servings, with a total and a per-serving estimate. | 2026-11-28 | completed | |
| R4.2 | Ingredients that cannot be priced are marked unavailable; a partial estimate shows the known subtotal and the number of excluded ingredients. | 2026-11-28 | completed | |
| R4.3 | Recipe cards on the home page show the cost per serving, marked as approximate when partial. | 2026-11-28 | completed | |
| R4.4 | A Prices page lists the price list used for estimates. | 2026-11-28 | completed | |
| R4.5 | A recipe with nutrition data shows its nutrition per serving. | 2026-11-28 | completed | |

## AC5: Adding a recipe means adding one validated JSON file; the site is static

| ID | Requirement | Added | State | Completed |
|---|---|---|---|---|
| R5.1 | A recipe JSON file placed in a category folder appears on the site without other code changes. | 2026-11-28 | completed | |
| R5.2 | Recipe files can be checked against the recipe schema. | 2026-11-28 | completed | |
| R5.3 | The production build is a set of static files served without a backend. | 2026-11-28 | completed | |

## Non-functional

| ID | Requirement | Target | Added | State | Completed |
|---|---|---|---|---|---|
| NFR1 | Mobile-first layout | Usable without horizontal scrolling from 320 px wide; 2 recipe columns on phones, 3 on tablets, 4 on desktop | 2026-11-28 | completed | |
| NFR2 | Privacy | No accounts; preferences and notes stored only in the visitor's browser; analytics without cookies | 2026-11-28 | completed | |
| NFR3 | Visual consistency | Every UI follows the Light Table design system | 2026-11-28 | completed | |
