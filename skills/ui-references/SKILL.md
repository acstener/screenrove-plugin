---
name: ui-references
description: Find real product screens to build a UI from. Use when the user is designing or building a screen or flow (pricing page, signup, onboarding, empty state, dashboard, settings, checkout, booking, search, landing page) and wants inspiration, references, examples of how other products do it, or asks to build something "like Stripe" or "like Linear".
---

Screenrove holds real captures of 30+ live products (among them Linear, Stripe, Vercel, Notion, Figma, Airtable, Todoist, Zapier, Resend, Duolingo and Airbnb) with notes, observed interactions and measured design guides. Use its tools rather than describing products from memory.

## Let the user choose (default)

When the user should pick the reference, which is most of the time:

1. Call `pick_reference` with short search words (`q`, e.g. "pricing" or "onboarding"), and `goal` set to what the user is building. Use `screens` instead of `q` if you already have screen ids.
2. Showing the options:
   - In claude.ai, Claude Desktop and Cowork, the picker appears in the conversation. Tell the user to click the one they want.
   - In Claude Code or any client without the in-chat picker, open the returned `url` for them (on macOS run `open "<url>"`), or give them the link. Say that `canvasUrl` is a zoomable canvas view of the same options if they want to see long pages in full.
3. Call `wait_for_pick` with the `pickId`. It waits up to 50 seconds; if it returns `pending`, call it again. When the user clicks in the chat, a message arrives telling you to call it.
4. The result is the chosen screen's screenshot and a build prompt. Follow the prompt: read the screenshot, then build with the user's own stack, branding and content.

If the result is `dismissed`, ask what they want instead and search with different words.

## Look things up directly

- `search_screens`: find screens by keyword, product or kind (`flow`, `marketing`, `product`).
- `list_products`: every product with its capture date and what its collection covers. Some are marketing pages only.
- `list_flows` and `get_flow`: captured journeys (onboarding, signup, checkout, booking) step by step, with the transitions between steps.
- `get_screen_image`: see a screenshot. Long pages return the top of the page; `size: "full"` returns the whole page, which can be too large to view.
- `get_design`: the measured palette, type scale and layout notes for a product. Marketing and product UI are measured separately.
- `compare_screens`: two captured screens side by side, or one screen against a description of what the user is building.
- `build_handoff`: a complete build prompt for `{product}-onboarding`, `{product}-collection` or any screen id, with an optional `goal` and `stack`.

## Rules

- Captures are observations from each product's capture date, not official specs or source code. Build original work: use the reference's structure and hierarchy, not its logos, copy or brand.
- Keep the observed-versus-recommended distinction the tools use. Don't claim a product does something the notes don't say.
