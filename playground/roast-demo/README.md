# Operations Center demo

This is a deliberately imperfect order-operations dashboard for exercising
`roast-my-code` and `unroast-my-code`.

The project is intentionally small enough to understand but realistic enough to
contain structural problems across modules. It includes order processing,
inventory reservations, customer support notes, SLA reporting, a simulated API,
authentication and permissions, payment and shipping gateways, background jobs,
exports, webhooks, bulk imports, cache, reconciliation, health checks, and a
tiny dashboard renderer.

The legacy dashboard panel is intentionally oversized: `src/ui/legacy-operations-panel.ts`
is over 1,000 lines and repeats section-specific rendering logic.

## Run

```sh
npm install
npm test
npm run lint
npm run typecheck
npm run build
npm run metrics
```

## Suggested skill exercises

Start with a review of the current codebase:

```text
Use $roast-my-code to review the full codebase of playground/roast-demo.
Do not modify files.
```

Then use the findings to drive a staged refactor:

```text
Use $unroast-my-code to refactor playground/roast-demo based on the
approved review. Preserve behavior and validate each area before continuing.
```

You can also ask your coding agent to open a test PR for this repository, explicitly naming the skill and keeping the scope limited to this demo:

```text
Use $roast-my-code to create a test PR for this repository, reviewing only playground/roast-demo.
Do not modify files outside that demo.
```

## Intentional problems

The code contains duplicated order rules, scattered state, obsolete adapters,
merge and patch helpers, feature flags, swallowed errors, sequential work that
can be independent, mixed UI/domain responsibilities, comments that restate the
code, weak tests, an oversized controller, an oversized legacy UI module,
duplicated API error handling, permissive request casts, authorization gaps,
global in-memory repositories, sequential jobs, fake external integrations, and
an intentionally shallow CI pipeline. Some problems are subtle on purpose: a
good review should connect the related symptoms instead of fixing them one at a
time.
