---
name: naming-and-logos
description: Name a product and design its logo or app icon, grounded in how real products are named and branded. Use when the user wants name ideas, a domain, help choosing between names, asks what makes a good SaaS or AI tool name, or wants logo, wordmark or app icon references.
---

Screenrove knows about 700 real product names (pattern, TLD, domain style, length, syllables, casing) and each library product's actual logo. Use them to ground suggestions in what real products do.

## Naming

1. Ask (or infer) the category, tone and any constraints: length, TLD, real word vs invented.
2. Call `name_patterns` for that slice (e.g. `category: "AI tools"`) to see what's common: pattern shares, TLDs, domain styles like getX.com, lengths.
3. Call `search_names` with filters (`pattern`, `tld`, `length`, `syllables`, `domainStyle`, `q`) for real examples to learn from.
4. Propose original names that fit the patterns, saying which pattern each follows. Never propose an existing product's name.
5. Optionally pass up to 10 candidate domains in `dnsHint` for a quick DNS check. It's a hint, not a registrar check: tell the user to confirm availability and trademarks before committing.

## Logos and icons

1. Call `search_logos` with filters: `markType` (symbol, lettermark, wordmark, combination), `shape` (e.g. "rounded tile"), `colour`, `lowercase`, `category` or `q`.
2. Use the results to discuss directions (e.g. "most dev tools use a mono symbol on a square tile").
3. Design something original. Logos are their owners' trademarks: study them, never copy or trace them.
