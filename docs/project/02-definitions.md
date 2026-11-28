# Definitions

**Recipe** _(added 2026-11-28)_
A dish published on the site, with bilingual title, **ingredients**, instructions, preparation time, original **servings**, **effort level**, image, **filter keywords**, and optional nutrition data. Stored as one JSON file inside its **category** folder.
_Avoid_: dish page, entry

**Category** _(added 2026-11-28)_
One of the eight fixed groups a **recipe** belongs to: breakfast, pasta, stir-fries, soups and stews, main courses, burgers and wraps, salads and bites, basics. A recipe has exactly one.
_Avoid_: section, type

**Ingredient** _(added 2026-11-28)_
A quantity, unit, and name used by a **recipe**, optionally grouped under an **ingredient subsection**.
_Avoid_: item, product

**Ingredient subsection** _(added 2026-11-28)_
A named group of **ingredients** within a recipe, such as a sauce or a marinade.
_Avoid_: ingredient group, part

**Servings** _(added 2026-11-28)_
The number of portions a **recipe** yields; the original value is set by the recipe, the selected value by the visitor.
_Avoid_: portions, people

**Effort level** _(added 2026-11-28)_
How demanding a **recipe** is: easy, medium, or hard.
_Avoid_: difficulty (except as a **filter keyword** type)

**Filter keyword** _(added 2026-11-28)_
A tag on a **recipe** used to narrow the catalogue, grouped by type such as difficulty, meat type, cook type, and main ingredient.
_Avoid_: tag, label

**Checklist** _(added 2026-11-28)_
The **ingredient** list on a recipe page where the visitor ticks off what is already added; it is not saved.
_Avoid_: shopping list

**Trusted source** _(added 2026-11-28)_
A recipe website or channel the author relies on for recipes to adapt; the list is in [D4](07-decisions.md).
_Avoid_: reference, inspiration

**Price list** _(added 2026-11-28)_
The author-maintained table of ingredient prices per unit, in lei, used to compute a **cost estimate**.
_Avoid_: price database

**Cost estimate** _(added 2026-11-28)_
The computed cost of a **recipe**'s ingredients at the selected **servings**, with a total and a per-serving value. It is partial when some ingredients cannot be priced.
_Avoid_: price, budget

**Preference** _(added 2026-11-28)_
A visitor setting remembered in the browser: language, theme (light or dark), or text size (normal or large).
_Avoid_: setting, option

**Personal note** _(added 2026-11-28)_
Free text a visitor saves for a **recipe**, kept only in their browser.
_Avoid_: comment (comments are on the About page)
