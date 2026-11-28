# Decisions

## Open questions

| ID | Question | Added | Blocks | State |
|---|---|---|---|---|
| Q1 | Which analytics provider is current? The README names Microsoft Application Insights, while the site's content security policy allows Cloudflare Web Analytics. | 2026-11-28 | F12, NFR2 | open |
| Q2 | Should recipe schema validation run automatically in the build or CI? Today it is a separate script, so an invalid recipe can be deployed. | 2026-11-28 | R5.2 | open |
| Q3 | Should the project-level scenarios TS1–TS6 become automated end-to-end tests? | 2026-11-28 | TS1–TS6 | open |
| Q4 | Where is the site hosted? The deployment workflow publishes to GitHub Pages, while older steering notes mention Azure Static Web Apps. | 2026-11-28 | deployment.md | open |
| Q5 | What are the recipe image dimensions? The README says 1200 × 800 px, older notes say 1200 × 1200 px squares. | 2026-11-28 | F02 | open |

## Decisions

### D1: The Light Table design system _(2026-11-28)_

The visual design was chosen from four homepage proposals (Market Grid, The Evening Kitchen, Enamel Pantry, The Light Table): photographs carry the colour, the interface stays neutral, and one variable typeface sets the hierarchy. DESIGN.md at the repository root is the normative reference for all new UI.

### D2: Cost estimates price the amounts used, not packages _(2026-11-28)_

Costs reflect the ingredient quantities a recipe uses rather than the packages a shopper buys, and unpriceable ingredients are marked unavailable instead of given a placeholder price. This keeps per-serving costs comparable between recipes at the price of not matching a real shopping receipt.

### D3: Trusted recipe sources _(2026-11-28, superseded by D4)_

The catalogue is aligned with six sources the author personally trusts and whose kind of food they like. On 2026-11-28 they account for 19 of the 37 recipes.

| Source | Where | Recipes |
|---|---|---|
| RecipeTin Eats (Nagi Maehashi) | recipetineats.com | 7 |
| Budget Bytes | budgetbytes.com | 4 |
| Pro Home Cooks | prohomecooks.com | 3 |
| Aaron and Claire | YouTube channel | 2 |
| Serious Eats, including Kenji López-Alt's Cooking Show | seriouseats.com | 2 |
| The Mediterranean Dish | themediterraneandish.com | 1 |

Each adapted recipe credits its source in the recipe notes.

### D4: Replace Pro Home Cooks with three written-first sources _(2026-11-28, supersedes D3)_

Pro Home Cooks is dropped: its ideas are good, but its written recipes are unreliable (missing units, vague quantities) and the channel has moved to lifestyle content. It is replaced by three written-first sources chosen in a three-model comparison: BBC Good Food for metric weeknight meals, stews and casseroles; Hungry Healthy Happy for lighter family meals; Well Plated for high-protein healthy dinners. Trusted sources must publish written recipes first, not video.

| Source | Where | Why it is trusted | Watch-out | Recipes (2026-11-28) |
|---|---|---|---|---|
| RecipeTin Eats (Nagi Maehashi) | recipetineats.com | Bold flavour, metric, swap notes | Often rich | 7 |
| The Mediterranean Dish (Suzy Karadsheh) | themediterraneandish.com | Vegetables, legumes, fish | Generous olive oil | 1 |
| Budget Bytes | budgetbytes.com | Simple, test-kitchen tested, cheap | US units, plainer taste | 4 |
| Serious Eats, including Kenji López-Alt | seriouseats.com | Top taste and testing, explains technique | Many steps and gear | 2 |
| Aaron and Claire | aaronandclaire.com | Fast Korean and Chinese stir-fries in a normal pan | Needs a few Asian sauces | 2 |
| BBC Good Food | bbcgoodfood.com | Test kitchen, metric, nutrition per serving; strongest for stews and casseroles | Many authors; pick well-rated recipes | 0 |
| Hungry Healthy Happy (Dannii Martin) | hungryhealthyhappy.com | Triple-tested, metric, healthy family food; many lighter curries | Fast timings assume shortcuts | 0 |
| Well Plated by Erin (Erin Clarke) | wellplated.com | High protein and vegetables, yogurt instead of cream | US units; American-style baked casseroles | 0 |

The three Pro Home Cooks recipes keep their credit. Each adapted recipe credits its source in the recipe notes.