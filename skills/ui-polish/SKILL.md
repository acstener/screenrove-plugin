---
name: ui-polish
description: Add motion, micro-interactions and sounds that make a UI feel finished. Use when the user asks to "add polish", "make it feel nice", "add animations", "micro-interactions", "hover states", "press feedback", "add sounds", or says an interface feels flat, janky, static or unfinished, or is building a button, toggle, toast, loader, number ticker, check-off, AI thinking state or similar interactive element.
---

Screenrove's motion library holds UI animations and sounds from open-source libraries and designers' recordings, each with an exact spec (properties, duration, easing or spring, delay, trigger) and most with vanilla code. Build from these specs instead of inventing timings.

## Polish a whole UI

1. Call `get_motion_guidelines` once per session for the house rules: duration and easing tokens, enter vs exit easing, springs and reduced motion.
2. List the parts of the UI (from the code, a screenshot or the running app): e.g. "save button, search field, results grid, toast, AI chat".
3. Call `suggest_polish` with `elements` (or `description`, or Screenrove `screens` ids). Set `sound: false` if the user doesn't want sounds. It returns entries per part, plus `additions`: touches the UI doesn't have yet.
4. Pick a small, coherent set. Prefer subtle details over flashy effects, and don't animate everything.
5. For each pick, call `get_motion` with its `motionId`. Follow the prompt: keep the timings, scale distances to the element, translate the code to the user's stack.

## Polish one element

Call `search_motion` with `q` (e.g. "copy button", "number ticker", "thinking shimmer") and optionally `category` or `trigger`, `hasCode: true` for working code, or `basis: "code"` for exact values. Then `get_motion` on the best match.

To see everything in one library: `search_motion` with `source=<id>` and `fields: "brief"` (sources are listed by `get_motion_guidelines`, e.g. interior, beautifului, cuelume).

## Always

- Respect `prefers-reduced-motion` as each entry's accessibility notes say.
- Values from a recording are approximate; say so if precision matters.
- Credit the original source where its licence requires it.
