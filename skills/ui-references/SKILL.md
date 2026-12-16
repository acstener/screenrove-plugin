---
name: ui-references
description: Look at how real products do a screen or flow before designing, building or planning it. Use whenever the user's task touches UI or UX: designing, building, redesigning, restyling, improving or polishing any interface (a landing or marketing page, pricing page, signup or login, onboarding flow, settings screen, dashboard, empty state, nav or mobile menu, modal, table, form, checkout or any other screen), or planning or improving a user flow or its UX (steps, drop-off, first-run experience, information architecture), even if they don't mention references, inspiration or Screenrove. Also use for UI inspiration, examples, "how do other apps do X", or something "like Stripe" or "like Linear". Not for changes with nothing visual or experiential in them (logic, data fetching, tests).
---

Screenrove holds real captures of 220+ live products (among them Linear, Stripe, Vercel, Notion, Figma, Airtable, Todoist, Zapier, Resend, Duolingo and Airbnb) with notes, observed interactions and measured design guides. Use its tools rather than describing products from memory, and look before you write UI: a model's idea of "a good pricing page" is an average; a real one has decisions in it.

## Quick look (default when the user just asked you to build something)

1. Call `search_screens` with the screen you're about to build (`q`, e.g. "pricing page", "settings", "empty project list"; add tag filters below when it helps).
2. Call `get_screen_image` on 1 to 3 of the best results and look at them: layout, hierarchy, spacing, what each section is for.
3. Build with the user's own stack, brand, colours and copy, taking structure and the decisions you saw, not the reference's words or logo. Tell the user in one line which screens you looked at (product and link), so they can ask for a different direction.

One search is enough for a small change. If the user says they don't want references, skip this.

## Let the user choose

When the user wants to pick the reference, or the direction is open and they're there to choose:

1. Call `pick_reference` with short search words (`q`, e.g. "pricing" or "onboarding") and/or tag filters (`pattern`, `state`, `component`, `task`; see below), and `goal` set to what the user is building. Use `screens` instead if you already have screen ids, for example from `search_screens` or `find_related_screens`.
2. Showing the options:
   - In claude.ai, Claude Desktop and Cowork, the picker appears in the conversation. Tell the user to click the one they want.
   - In Claude Code or any client without the in-chat picker, open the returned `url` for them (on macOS run `open "<url>"`), or give them the link. Say that `canvasUrl` is a zoomable canvas view of the same options if they want to see long pages in full.
3. Call `wait_for_pick` with the `pickId`. It waits up to 50 seconds; if it returns `pending`, call it again. When the user clicks in the chat, a message arrives telling you to call it.
4. The result is the chosen screen's screenshot and a build prompt. Follow the prompt: read the screenshot, then build with the user's own stack, branding and content.

If the result is `dismissed`, ask what they want instead and search with different words.

## Search by design problem

Every screen is tagged on four facets: **task** (what the person is doing, e.g. `create`, `invite`, `choose-plan`), **pattern** (the screen archetype, e.g. `pricing-page`, `list-view`, `board-view`, `settings`, `create-flow`), **component** (e.g. `modal`, `date-picker`, `comparison-table`) and **state** (e.g. `empty`, `first-run`, `filtered`, `error`).

- Translate the request into tags: "an empty projects table" is `pattern: "list-view,table-view"` with `state: "empty"`. Commas mean any of them; different facets must all match. Labels and aliases work too ("kanban", "zero state").
- Call `list_tags` when unsure of the vocabulary. Results include `refine`, the commonest other tags among the matches, for narrowing a broad search.
- Plain keywords (`q`) also match tags, titles and notes, and can be combined with tag filters. If `partial` is true, no screen matched every word.
- Once one screen fits, `find_related_screens` returns the same problem solved in other products, each with why it matched. Use it to give the user a real choice across products.

## Combine several references

When the user wants parts of different products ("Linear's issue composer with Stripe's look"), call `build_recipe` with up to 6 `screens`, each written as `"screen-id: what to take from it"`, plus `style` (the product whose measured visual language to use), `goal` and `stack`. It returns one brief: structure from each screen, every visual token from the style only, with the conflicts spelled out, and the screenshots attached. Without `style` it tells you to use the project's own design system. Follow the brief as you would a handoff.

## Look things up directly

- `search_screens`: find screens by keyword or tags, filtered by product, kind (`flow`, `marketing`, `product`) or scope.
- `list_products`: every product with its capture date and what its collection covers. Some are marketing pages only.
- `list_flows` and `get_flow`: captured journeys (onboarding, signup, checkout, booking) step by step, with the transitions between steps.
- `get_screen_image`: see a screenshot. Long pages return the top of the page; `size: "full"` returns the whole page, which can be too large to view.
- `get_design`: the measured palette, type scale and layout notes for a product. Marketing and product UI are measured separately. For a full "look like X" job, see the match-a-style skill.
- For animation and sounds once the screen is built, see the ui-polish skill.
- `compare_screens`: two captured screens side by side, or one screen against a description of what the user is building.
- `build_handoff`: a complete build prompt for `{product}-onboarding`, `{product}-collection` or any screen id, with an optional `goal` and `stack`.

## Rules

- Captures are observations from each product's capture date, not official specs or source code. Build original work: use the reference's structure and hierarchy, not its logos, copy or brand.
- Keep the observed-versus-recommended distinction the tools use. Don't claim a product does something the notes don't say.
