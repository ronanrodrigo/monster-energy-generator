---
name: autonomous-loop
description: Master task template for the orchestrator. Executes the full autonomous development loop — receive goal, decompose, scaffold, implement, test, deploy, evaluate, retry, report. Use as the main entry point for autonomous development.
---

# Task: Autonomous Loop

The master task template that drives the entire autonomous development cycle.

## Input

```yaml
goal:
  description: "Build a landing page with auth on Vercel"
  owner: "github-username"
  repo: "repo-name"
  framework: "nextjs"
  features:
    - "Responsive landing page"
    - "Authentication with GitHub OAuth"
    - "Protected dashboard"
  deploy_target: "vercel"
  acceptance_criteria:
    - "Page loads at Vercel URL"
    - "Auth flow works end-to-end"
    - "All tests pass"
    - "CI pipeline is green"
  max_iterations: 10
  max_retries_per_task: 3
```

## Execution Flow

### Phase 1: Initialization

1. **Parse Goal** — Extract all fields, validate completeness
2. **Load Memory** — Read `@.memoteca/memories/context/LEARNINGS.md`
3. **Check Existing State** — Read `@.memoteca/projects/{owner}/{repo}/TODO.md` if exists
4. **Create Project Directory** — `@.memoteca/projects/{owner}/{repo}/`

### Phase 2: Decomposition

Break the goal into sub-tasks:

```markdown
# TODO — {goal description}

## Sub-Tasks
- [ ] 1. Scaffold project (@task:web-app-scaffold)
- [ ] 2. Create landing page component (@task:component)
- [ ] 3. Set up authentication (@task:feature)
- [ ] 4. Create dashboard page (@task:component)
- [ ] 5. Add protected route middleware (@task:feature)
- [ ] 6. Deploy to Vercel (@task:deploy)
- [ ] 7. Final verification

## Dependencies
- Task 2 depends on Task 1
- Task 3 depends on Task 1
- Task 4 depends on Task 3
- Task 5 depends on Task 3
- Task 6 depends on Tasks 2, 4, 5
- Task 7 depends on Task 6
```

### Phase 3: Execution Loop

For each sub-task (respecting dependencies):

```
┌──────────────────────────────────────────────────────┐
│                SUB-TASK EXECUTION                     │
├──────────────────────────────────────────────────────┤
│                                                       │
│  1. Update CURRENT_GOAL.md with active sub-task       │
│  2. Check LEARNINGS.md for relevant patterns          │
│  3. Execute the sub-task (scaffold/code/test)         │
│  4. Run goal-evaluator                                │
│     ├─ goal_met → mark complete, proceed              │
│     ├─ goal_not_met_yet → diagnose, fix, retry        │
│     ├─ build_failed → fix build error, retry          │
│     ├─ tests_failing → fix tests, retry               │
│     ├─ deploy_failed → fix deploy, retry              │
│     └─ escalation_needed → escalate to user           │
│  5. Run loop-detection                                │
│     ├─ OK → continue                                  │
│     └─ BREAK → escalate to user                       │
│  6. Log to session memory                             │
│  7. Update TODO.md status                             │
│                                                       │
└──────────────────────────────────────────────────────┘
```

### Phase 4: Deployment

After all sub-tasks pass:

1. Deploy full project to Vercel preview
2. Run health check on all pages
3. Verify auth flow works
4. Get user approval for production

### Phase 5: Production (if approved)

1. Set production environment variables
2. Deploy to production
3. Verify production URL
4. Add custom domain if configured

### Phase 6: Finalization

1. Run full test suite one more time
2. Generate completion report
3. Update LEARNINGS.md with new patterns
4. Archive session memory
5. Clean up ACTIVE_FILES.md and BLOCKERS.md

## Loop Control

### Iteration Counter

Track total iterations across all sub-tasks:

```yaml
loop_state:
  total_iterations: 0
  max_iterations: 10
  current_sub_task: "landing-page"
  sub_task_retries: 0
  max_retries_per_task: 3
```

### Break Conditions

Stop the loop when:

1. **All sub-tasks pass** → success
2. **Total iterations > 10** → safety cap
3. **Sub-task retries > 3** → escalation needed
4. **Loop detection triggers** → infinite loop detected
5. **User says stop** → manual intervention

### Recovery

When a sub-task fails:

1. Read the error from goal-evaluator
2. Check LEARNINGS.md for known fixes
3. Apply the fix
4. Retry the sub-task
5. If same error 3 times → escalate

## Progress Tracking

Update TODO.md in real-time:

```markdown
# TODO — Landing Page with Auth

## Status: IN PROGRESS (Step 3 of 7)

## Sub-Tasks
- [x] 1. Scaffold project ✅ (2m, 0 retries)
- [x] 2. Landing page component ✅ (5m, 0 retries)
- [ ] 3. Authentication (in progress — retry 1/3)
- [ ] 4. Dashboard page
- [ ] 5. Protected routes
- [ ] 6. Deploy to Vercel
- [ ] 7. Final verification

## Current Activity
Retrying authentication setup — missing AUTH_SECRET env var

## History
| Step | Task | Status | Time | Retries | URL |
|------|------|--------|------|---------|-----|
| 1 | Scaffold | ✅ PASS | 2m | 0 | — |
| 2 | Landing | ✅ PASS | 5m | 0 | https://... |
| 3 | Auth | 🔄 RETRY | — | 1 | — |
```

## Completion Report

```markdown
# Autonomous Loop Complete

## Goal
Build a landing page with auth on Vercel

## Results
| Step | Task | Status | Time | Retries | URL |
|------|------|--------|------|---------|-----|
| 1 | Scaffold | ✅ PASS | 2m | 0 | — |
| 2 | Landing | ✅ PASS | 5m | 0 | https://... |
| 3 | Auth | ✅ PASS | 8m | 1 | — |
| 4 | Dashboard | ✅ PASS | 4m | 0 | — |
| 5 | Protected | ✅ PASS | 3m | 0 | — |
| 6 | Deploy | ✅ PASS | 2m | 0 | https://... |
| 7 | Verify | ✅ PASS | 1m | 0 | — |

## Summary
- **Total time:** 25 minutes
- **Total retries:** 1
- **Iterations used:** 8/10
- **Production URL:** https://landing.vercel.app

## Learnings
- Auth setup needs AUTH_SECRET before deploy
- Protected routes work better with middleware pattern

## Artifacts
- Project: @.memoteca/projects/anomalyco/landing/
- TODO.md: All tasks marked complete
- Session memory: @.memoteca/memories/session/2026-07-04.md
- LEARNINGS.md: Updated with 2 new patterns
```

## Safety

- **Never commit secrets** — use .env.example templates
- **Never delete user data** — ask first
- **Never deploy to production** without explicit approval
- **Always preview** before production
- **Max 10 iterations** total
- **Max 3 retries** per sub-task
- **Escalate** when stuck, don't guess

## Integration

This task uses:

- `@.memoteca/skills/scaffold` — Project scaffolding
- `@.memoteca/skills/vercel-deploy` — Deployment operations
- `@.memoteca/skills/goal-evaluator` — Progress evaluation
- `@.memoteca/skills/loop-detection` — Infinite loop prevention
- `@.memoteca/skills/autonomous-memory` — State persistence
- `@.memoteca/agents/devoto` — Individual task execution
- `@.memoteca/tasks/web-app-scaffold.md` — Scaffold task
- `@.memoteca/tasks/component.md` — Component task
- `@.memoteca/tasks/api-route.md` — API route task
- `@.memoteca/tasks/feature.md` — Feature task
- `@.memoteca/tasks/deploy.md` — Deployment task
