# Diagrams

## Domain model _(added 2026-11-28)_

How recipes relate to categories, ingredients, prices, and visitor data.

```mermaid
classDiagram
  class Category
  class Recipe
  class IngredientSubsection
  class Ingredient
  class FilterKeyword
  class PriceList
  class CostEstimate
  class PersonalNote
  class Preference

  Category "1" --> "*" Recipe : contains
  Recipe "1" --> "*" IngredientSubsection : groups
  IngredientSubsection "1" --> "*" Ingredient
  Recipe "1" --> "*" Ingredient : uses
  Recipe "*" --> "*" FilterKeyword : tagged with
  Recipe "1" --> "1" CostEstimate : per selected servings
  PriceList "1" --> "*" CostEstimate : prices
  Recipe "1" --> "0..1" PersonalNote : visitor's
  Preference ..> Recipe : changes language and display
```

## Visitor flow _(added 2026-11-28)_

From the home page to cooking a recipe.

```mermaid
flowchart LR
  Home[Home page: categories and recipe grid] -->|search or filter keywords| Home
  Home -->|open recipe| RecipePage[Recipe page]
  RecipePage -->|choose servings| Scaled[Scaled ingredients and cost estimate]
  Scaled --> Checklist[Checklist while cooking]
  RecipePage --> Notes[Personal note]
  Home -->|side menu| Pages[Cooking Basics, About, Prices]
```
