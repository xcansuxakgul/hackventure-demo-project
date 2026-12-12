# Autopilot run

_Written by the foreman when the team describes an idea. The factory's state: any session can resume from here._

**Idea:** DealFlow AI — intelligent B2B sales inbox that classifies emails (intent, objection, urgency, buying signal, approval needed) via a decision model, then uses an AI agent to retrieve history, calculate discounts, draft responses and route exceptions for human approval. Dashboard shows pipeline, processing time and hours saved.

**Stage:** 5. Iterate 1 — ✅ Done — back at GATE 2
**Waiting for:** GATE 2 — open http://localhost:5173, try it, then tell me what to add/change or say **deploy**
**Branch:** autopilot/dealflow-ai
**Branch:** autopilot/dealflow-ai
**App URL:** –
**Cost:** see the dashboard (`node .factory/scripts/dashboard.mjs`) or `node .factory/scripts/cost.mjs status`

## Stages
- [x] 0. Discover (skipped — team asked for build)
- [x] 1. Prototype (~1 min)               → 🧑 GATE 1: say "go" or what to change
- [x] 2. Setup (builder picked Vite + React + TypeScript)
- [x] 3. Quick build (first product)
- [x] 4. Verify (build + smoke test)      → 🧑 GATE 2: try it, ask for changes or say "deploy"
- [ ] 5. Iterate (on request, repeats)
- [ ] 6. Deploy (only after the team's yes)

## Iterations
_Number · title · items (S/M) · status. Newest first._
1 · Quote breakdown + rich drafts · M: quoteItems data + quote table in AgentActions + richer draft replies · ✅ Done, GATE 2

## Log
_Newest first: time · stage · what happened · evidence._
- 2026-12-12 · 5. Iterate 1 – Quote breakdown · added `quoteItems` to 5 emails with SKUs/product/qty/unit-price, a quote table in AgentActions, and richer multi-line draft replies. $0.02 spent. |
- 2026-12-12 · 2+3. Setup + Quick build · builder created 10 source files, Vite + React + TS · `dealflow/src/lib/decide.ts` with Eachlabs Decisions fallback, `dealflow/src/lib/demo-data.ts` with 6 synthetic B2B emails.
- 2026-12-12 · 1. Prototype · prototyper built `prototypes/dealflow-ai.html`  · 652 lines, 4 screens (inbox, classification, agent actions, dashboard), synthetic B2B data with TRY pricing. |

## Escalations
_Things autopilot could not solve within its limits. A human answers in chat (or `/continue <answer>`)._