---
name: competitor-research
description: Research how real products price, package, structure and lay out their UI, without building anything. Use when the user asks what to charge or how to structure plans and tiers, compares competitors' pricing ("how much does X charge", "what plans do Notion and Asana have"), wants to compare two products' screens, or wants to explore a competitor's whole product, even if they don't mention Screenrove.
---

Use Screenrove's captured data for facts rather than memory, and always give the capture date: prices and plans change.

## Compare pricing

Call `compare_pricing` with 2 to 8 `products` (ids from `list_products`) or pricing `screens` ids. It returns plans and prices, cheapest paid plan, monthly/yearly toggle and saving, free plan, trial, seat model, enterprise tier, limits, and a Markdown table. Show the table, list anything in `missing` as unknown rather than guessing, and cite each page's url and captured date.

## Compare screens

Call `compare_screens` with `screenA` and `screenB` (e.g. two pricing pages), or `screenA` plus `targetDescription` to compare a reference with what the user plans to build. Use `focus` (layout, sections, actions, dimensions, typography) to narrow it. Look at both with `get_screen_image` before drawing visual conclusions.

## Explore a competitor

- `get_product` lists everything captured for one product, with coverage notes (some are logged-out only). `detail: "full"` adds notes and tags.
- `list_flows` and `get_flow` walk through a captured journey step by step.
- `find_related_screens` shows how other products solve the same screen.

## Always

Separate observations (what was captured) from your recommendations. Only name products the catalog returns.
