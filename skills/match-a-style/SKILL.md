---
name: match-a-style
description: Make a UI look and feel like a real product using its measured design guide. Use when the user says "make it look like Linear", "in Stripe's style", "feel trustworthy like Monzo", "match <product>'s fonts/colours", wants a whole product's onboarding or screen rebuilt as a reference, or asks what fonts and colours a product uses.
---

Screenrove measures each product's fonts, palette, type scale, layout and components, separately for its marketing site and product UI. Use those measurements instead of guessing from memory. Only reference products that `list_products` or `search_screens` return.

## Match a look

1. Call `get_design` with `productId` and `context` (`marketing` for landing and pricing pages, `product` for the app itself).
2. Fonts: many brand fonts are licensed. Use the free alternative and its `<link>` line from `fonts` unless the user says they hold the licence.
3. Turn the palette and type scale into the project's tokens (CSS variables, Tailwind theme, etc.) rather than hard-coding values.
4. Take the structure from real screens too: `search_screens` with `product=<id>`, then `get_screen_image` on the 1 to 3 closest screens before building. Notes alone are not enough.

## Rebuild one product's reference

- `get_product` lists everything captured for a product (flow, marketing, product), with coverage notes. Some products are logged-out only.
- `build_handoff` with `referenceId` (`{product}-onboarding`, `{product}-collection` or one screen id), plus `goal` and `stack`, returns a complete prompt: ordered screens, transitions, images, the design guide and a checklist. Set `includeDesign: false` to keep the project's own design system.
- To mix several products ("Linear's composer in Stripe's style"), use `build_recipe` instead (see ui-references).

## Always

Write your own copy and branding. Never copy a reference's words, logos or illustrations. Values are as observed on the capture date.
