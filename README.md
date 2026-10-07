# Screenrove

Build UI from real product references. Screenrove is a library of real interfaces captured from live products: onboarding flows, signed-in product journeys, pricing and marketing pages from 30+ products, including Linear, Stripe, Vercel, Notion, Figma, Airtable, Todoist, Zapier, Resend, Duolingo and Airbnb. Every screen has notes on what it does, observed interactions and a measured design guide, and each collection says what it covers: marketing pages only, a public demo, or a signed-in journey.

## Use it

Ask Claude for references while you build: "Find me some pricing page references and let me pick one." Claude shows a few real screens side by side (right in the chat on claude.ai, Claude Desktop and Cowork; in your browser from Claude Code). Click the one you want and Claude builds from it, using the screenshot, the notes and the design guide, with your own branding and content.

Search by design problem: "Show me empty states for a projects table" or "How do other products do a kanban board?" Claude searches by task, pattern, component and state, and can show the same screen from other products.

Combine references: "Use Linear's issue composer and Vercel's pricing layout, in Stripe's style." Claude puts the chosen screens and one visual style into a single brief, with the conflicts resolved, and builds from it.

Ask for a review: "Check my onboarding against real products." Claude describes your screen's structure to Screenrove and reports how the closest real references compare, such as plan counts, missing sections and flow lengths.

The plugin has two skills, `ui-references` and `check-my-ui`, and connects to the Screenrove MCP server at `https://screenrove.com/mcp`. No account or key is needed.

## Data

The plugin sends search words, screen ids, the goal and stack you give a pick, and structural descriptions of your screens to `screenrove.com`. It never sends screenshots of your app. Picks are stored for up to a week so Claude can collect your choice. Screenrove records anonymous usage (tool names, argument names, result counts, and the words of searches that found nothing), never goals, stack text or descriptions. Full details: https://screenrove.com/privacy. Contact: hello@screenrove.com.
