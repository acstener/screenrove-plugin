# Screenrove

Real UI references for every screen you build. Screenrove is a library of real interfaces captured from 220+ live products (8,400+ screens): landing and pricing pages, signup and onboarding flows, settings, dashboards, empty states and mobile menus, from Linear, Stripe, Vercel, Notion, Figma, Airtable, Todoist, Zapier, Resend, Duolingo, Airbnb and more. Every screen has notes on what it does, observed interactions and a measured design guide. With the plugin installed, Claude looks at how real products do a screen before it designs or builds one, without you having to ask.

## Install

In Claude Code:

```
/plugin install screenrove --marketplace acstener/screenrove-plugin
```

Or in two steps: `/plugin marketplace add acstener/screenrove-plugin`, then `/plugin install screenrove@screenrove`. Then type `/mcp`, choose the Screenrove server and sign in (free; a browser opens). If you added Screenrove earlier with `claude mcp add`, remove that one (`claude mcp remove screenrove`) so Claude doesn't see two copies of the tools.

## Use it

Ask Claude for references while you build: "Find me some pricing page references and let me pick one." Claude shows a few real screens side by side (right in the chat on claude.ai, Claude Desktop and Cowork; in your browser from Claude Code). Click the one you want and Claude builds from it, using the screenshot, the notes and the design guide, with your own branding and content.

Search by design problem: "Show me empty states for a projects table" or "How do other products do a kanban board?" Claude searches by task, pattern, component and state, and can show the same screen from other products.

Combine references: "Use Linear's issue composer and Vercel's pricing layout, in Stripe's style." Claude puts the chosen screens and one visual style into a single brief, with the conflicts resolved, and builds from it.

Ask for a review: "Check my onboarding against real products." Claude describes your screen's structure to Screenrove and reports how the closest real references compare, such as plan counts, missing sections and flow lengths.

Polish an interface: "Add some polish and sounds to this dashboard." Claude maps each part of your UI to real animations and sounds from the motion library and builds them from exact specs and code.

Match a look: "Make this feel like Linear." Claude uses the product's measured fonts (with free alternatives for licensed ones), palette and type scale, plus its real screens.

Research competitors: "Compare Notion, Asana and Slack pricing." Claude returns a fact table with capture dates.

Name it: "Short invented names for an AI tool on .ai" or "Logo references: lettermarks on a rounded tile." Claude grounds ideas in about 700 real product names and real logos, and proposes original ones.

The plugin has seven skills, `ui-references`, `check-my-ui`, `ui-polish`, `match-a-style`, `competitor-research`, `onboarding-emails` and `naming-and-logos`, and connects to the Screenrove MCP server at `https://screenrove.com/mcp`.

## How Claude knows to use it

- **The skills** say when they apply: designing, building or polishing any screen, planning a flow or its UX, a design review, pricing and competitors, onboarding emails, motion, naming and logos.
- **One hook** (`hooks/ui-prompt.mjs`, `UserPromptSubmit`). When your prompt touches product design (a page, screen, component, flow, UX, pricing, onboarding emails, animation, a name or a logo), it adds one line of context (about 80 tokens): if this is UI, UX or product-design work and you haven't said otherwise, check how real products do it with Screenrove first. It never blocks, never changes your prompt, prints nothing for other prompts and sends nothing anywhere. Turn it off with `SCREENROVE_HOOK=0` in your environment, or disable the plugin in `/plugin`.
- **The server's own instructions** say the same, for clients without the plugin.

Say "don't use references" (or put it in your CLAUDE.md) and Claude skips it.

## Data

The plugin sends search words, screen ids, the goal and stack you give a pick, and structural descriptions of your screens to `screenrove.com`. It never sends screenshots of your app. Picks are stored for up to a week so Claude can collect your choice. Screenrove records anonymous usage (tool names, argument names, result counts, and the words of searches that found nothing), never goals, stack text or descriptions. Full details: https://screenrove.com/privacy. Contact: hello@screenrove.com.
