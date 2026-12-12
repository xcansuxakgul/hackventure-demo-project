# Autopilot run

_Written by the foreman when the team describes an idea. The factory's state: any session can resume from here._

**Idea:** DealFlow AI — intelligent B2B sales inbox that classifies emails (intent, objection, urgency, buying signal, approval needed) via a decision model, then uses an AI agent to retrieve history, calculate discounts, draft responses and route exceptions for human approval. Dashboard shows pipeline, processing time and hours saved.

**Stage:** 1. Prototype — waiting for GATE 1
**Waiting for:** GATE 1 — open the prototype, try it, then say **go** to build or tell me what to change
**Branch:** autopilot/dealflow-ai
**App URL:** –
**Cost:** see the dashboard (`node .factory/scripts/dashboard.mjs`) or `node .factory/scripts/cost.mjs status`

## Stages
- [x] 0. Discover (skipped — team asked for build)
- [x] 1. Prototype (~1 min)               → 🧑 GATE 1: say "go" or what to change
- [ ] 2. Setup (builder picks the stack)
- [ ] 3. Quick build (first product)
- [ ] 4. Verify (build + smoke test)      → 🧑 GATE 2: try it, ask for changes or say "deploy"
- [ ] 5. Iterate (on request, repeats)
- [ ] 6. Deploy (only after the team's yes)

## Iterations
_Number · title · items (S/M) · status. Newest first._

## Log
_Newest first: time · stage · what happened · evidence._
- 2026-12-12 · 1. Prototype · prototyper built `prototypes/dealflow-ai.html`  · 652 lines, 4 screens (inbox, classification, agent actions, dashboard), synthetic B2B data with TRY pricing. |

## Escalations
_Things autopilot could not solve within its limits. A human answers in chat (or `/continue <answer>`)._