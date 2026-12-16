---
name: check-my-ui
description: Compare the user's own screen or flow with real products. Use when the user asks for a design or UX review or audit, asks what's wrong with their UI or why users drop off, asks how their UI compares with other apps, wants to know if their onboarding is too long or their pricing page is missing something, or shares a screenshot of their UI and asks for feedback, even if they don't mention Screenrove.
---

Use Screenrove's `check_my_ui` tool to compare the user's UI with the closest real references.

1. Look at the user's screenshot or running app yourself. Never send the image, and leave out real names, emails, prices and customer data: describe structure only.
2. Call `check_my_ui` with:
   - `description` (required): one or two sentences on what the screen is for and how it's laid out.
   - `screenType`: the closest type, e.g. `pricing`, `onboarding-step`, `sign-up`, `empty-state`, `dashboard`.
   - `sections`: page sections top to bottom, for long pages.
   - `flowSteps`: each step's title, for multi-screen flows.
   - `planCount`: for pricing screens.
3. The report lists the closest references with observed facts: plan counts, section order, common sections the references have that the user's lacks, and flow lengths compared only with flows of the same kind. The best match's screenshot is attached.
4. Turn the facts into suggestions for the user, and say clearly which parts are observations and which are your recommendations. Don't treat another product's choice as automatically right.
5. To show more products that solve the same problem as a reference, call `find_related_screens` with its id.
6. If the user wants to rebuild from one of the references, call `pick_reference` with those `screens` ids so they can choose, then follow the ui-references workflow.
