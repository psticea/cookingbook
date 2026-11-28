# Cookingbook

## Purpose

Cookingbook is a personal, bilingual cookbook website (Romanian by default, English available) that publishes the author's tested recipes. Beyond reading a recipe, it helps while cooking: quantities scale to the chosen servings, ingredients can be ticked off, and each recipe shows an estimated cost and nutrition per serving. It is a static, mobile-first site with no accounts; personal settings and notes stay in the visitor's browser.

## Acceptance criteria

- **AC1**: A visitor can browse all recipes by category and narrow them with title search and keyword filters.
- **AC2**: A visitor can cook from a recipe page: ingredients scaled to the chosen servings, a checklist, instructions, and personal notes.
- **AC3**: All content is available in Romanian and English; language, theme, and text size are remembered between visits.
- **AC4**: Each recipe shows an estimated ingredient cost and nutrition per serving.
- **AC5**: Adding a recipe means adding one schema-validated JSON file; the site builds and runs as static files.

## Out of scope

- User accounts and server-side storage: preferences and notes live only in the visitor's browser.
- Recipes submitted by visitors: the catalogue is curated by the author.
- Shopping-package pricing: cost estimates cover the amounts used, not the packages bought.
