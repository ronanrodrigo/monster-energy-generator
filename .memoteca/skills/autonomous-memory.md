---
name: autonomous-memory
description: Three-tier memory system for autonomous operation — context (current state), session (daily log), core (persistent learnings). Use to maintain state across the autonomous loop.
---

# Skill: Autonomous Memory

Three-tier memory system that persists state across the autonomous development loop.

## Memory Tiers

### 1. Context — Current Task State

**Location:** `@.memoteca/memories/context/`

Active, working memory for the current loop. Updated in real-time.

#### Files

- `CURRENT_GOAL.md` — The active goal and decomposition
- `ACTIVE_FILES.md` — Files currently being edited
- `BLOCKERS.md` — Current blockers and their status

#### CURRENT_GOAL.md Template

```markdown
# Current Goal

## Objective
Build a landing page with auth on Vercel

## Owner/Repo
anomalyco/landing-page

## Sub-Tasks
- [x] 1. Scaffold project ✅
- [ ] 2. Create landing component
- [ ] 3. Add auth API route
- [ ] 4. Deploy to Vercel

## Current Sub-Task
#2 — Create landing component

## Iteration
2 of 10 (safety cap)
```

#### ACTIVE_FILES.md Template

```markdown
# Active Files

Currently being edited:

- `src/components/Hero/Hero.tsx` — last edit 10:02
- `src/components/Hero/Hero.test.tsx` — last edit 10:01
- `src/app/page.tsx` — last edit 09:58
```

#### BLOCKERS.md Template

```markdown
# Blockers

## Active
- None

## Resolved
- 2026-07-04 09:30 — Missing @testing-library/react dependency → installed
```

### 2. Session — Daily Progress Log

**Location:** `@.memoteca/memories/session/{YYYY-MM-DD.md}`

Append-only log of everything that happened during a session.

#### Template

```markdown
# Session — 2026-07-04

## Goal
Build a landing page with auth on Vercel

## Timeline

### [09:00] Loop Started
- Goal received and parsed
- Sub-tasks decomposed (5 items)
- Memory loaded: LEARNINGS.md has 3 relevant patterns

### [09:15] Sub-task 1: Scaffold — PASS ✅
- Created Next.js project with TypeScript + Tailwind
- Verified: pnpm install ✓, pnpm build ✓, pnpm test ✓
- Deploy URL: N/A (not deployed yet)
- Duration: 3m
- Retries: 0

### [09:30] Sub-task 2: Hero Component — FAIL ❌
- Created Hero.tsx and Hero.test.tsx
- Tests failed: missing @testing-library/react
- Fix: pnpm add -D @testing-library/react @testing-library/jest-dom
- Retry 1: PASS ✅
- Deploy URL: https://landing-abc123.vercel.app
- Duration: 8m
- Retries: 1

### [10:00] Sub-task 3: Auth API — IN PROGRESS
- Creating route handler...

## Summary
- Completed: 2/5 sub-tasks
- Time elapsed: 1h
- Retries total: 1
- Learnings: Need to check deps before testing
```

### 3. Core — Persistent Learnings

**Location:** `@.memoteca/memories/context/LEARNINGS.md`

Long-term knowledge that persists across sessions. Updated at the end of each loop.

#### Template

```markdown
# Learnings

## Patterns

### Always check dependencies before testing
- **Context:** First test run failed because @testing-library/react was missing
- **Fix:** Run `pnpm add -D` for test dependencies after scaffold
- **When to apply:** After any scaffold step, before first test run
- **Confidence:** High (happened 3 times)

### Vercel deploy needs vercel.json
- **Context:** Deploy failed with "No framework detected"
- **Fix:** Always create vercel.json with framework field
- **When to apply:** During scaffold, before first deploy
- **Confidence:** High (happened 2 times)

### Type errors often come from missing imports
- **Context:** TypeScript compilation fails with "Cannot find name"
- **Fix:** Check for missing imports before complex type fixes
- **When to apply:** When typecheck fails
- **Confidence:** Medium

## Project Knowledge

### anomalyco/landing-page
- Uses Next.js 14 with App Router
- Auth via NextAuth.js
- Deployed to Vercel
- Last deployed: 2026-07-04

## Anti-Patterns

### Don't fix types by adding `any`
- **Why:** Defeats the purpose of TypeScript
- **Instead:** Fix the actual type mismatch

### Don't skip tests to "save time"
- **Why:** Broken code gets deployed
- **Instead:** Fix the test or mark sub-task as blocked
```

## Operations

### Load Context

At the start of a loop:

1. Read `@.memoteca/memories/context/LEARNINGS.md`
2. Read `@.memoteca/memories/session/` for today's log (if exists)
3. Read any existing `CURRENT_GOAL.md`
4. Load relevant patterns from LEARNINGS.md

### Update Context

During the loop:

1. Update `CURRENT_GOAL.md` after each sub-task
2. Update `ACTIVE_FILES.md` when editing files
3. Update `BLOCKERS.md` when encountering/resolving issues

### Log Session

After each sub-task:

1. Append to today's session log
2. Record: status, evidence, duration, retries

### Finalize

After loop completes:

1. Archive `CURRENT_GOAL.md` → completed
2. Update `LEARNINGS.md` with new patterns
3. Write final summary to session log
4. Clean up `ACTIVE_FILES.md` and `BLOCKERS.md`

## File Cleanup

At the start of each new loop:

1. If `CURRENT_GOAL.md` exists but goal is complete → archive to session log
2. If `ACTIVE_FILES.md` has stale entries → remove them
3. If `BLOCKERS.md` has old resolved blockers → archive to LEARNINGS.md

## Integration with Orchestrator

The orchestrator calls this skill:

- **Before loop:** Load context and learnings
- **During loop:** Update context after each step
- **After loop:** Finalize memory with new learnings
- **On failure:** Record failure pattern in LEARNINGS.md

The memory system ensures the orchestrator learns from mistakes and doesn't repeat them.
