# Autonomous Development

## Overview

The memoteca autonomous development system drives goal-driven loops for web development using Vercel. It decomposes goals, executes sub-tasks, evaluates progress, retries on failure, and learns from each session.

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    ORCHESTRATOR                           │
│  Receives goal → decomposes → executes → evaluates       │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐              │
│  │ Scaffold │  │ Implement│  │  Deploy  │              │
│  │  Skill   │  │  (Devoto)│  │  Skill   │              │
│  └──────────┘  └──────────┘  └──────────┘              │
│                                                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐              │
│  │  Goal    │  │  Loop    │  │ Memory   │              │
│  │Evaluator │  │Detection │  │  Skill   │              │
│  └──────────┘  └──────────┘  └──────────┘              │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

## Components

### Orchestrator Agent

**Location:** `agents/orchestrator/SKILL.md`

The brain of the system. Accepts a goal and drives the entire development loop:

1. **Parse Goal** — extract requirements, owner, repo, features
2. **Decompose** — break into sub-tasks with dependencies
3. **Execute Loop** — for each sub-task:
   - Scaffold (if new)
   - Implement code
   - Run tests
   - Deploy to Vercel preview
   - Evaluate result
   - Retry on failure (max 3)
4. **Final Evaluation** — verify everything works
5. **Report** — generate completion summary

### Scaffold Skill

**Location:** `skills/scaffold/SKILL.md`

Always runs before any code generation:

- Detects framework (Next.js, Astro, SvelteKit, etc.)
- Creates project structure
- Sets up Vercel config
- Configures testing (Vitest + RTL)
- Creates CI/CD pipeline
- Generates barrel files

### Vercel Deploy Skill

**Location:** `skills/vercel-deploy/SKILL.md`

Wraps all Vercel operations:

- Deploy preview URLs
- Environment variable management
- Custom domain setup
- Health checks after deploy
- Rollback on failure
- Production promotion

### Goal Evaluator

**Location:** `skills/goal-evaluator/SKILL.md`

After each step, evaluates if the goal is met:

- Checks file existence
- Runs tests
- Verifies build
- Checks deployment status
- Returns typed results: `goal_met`, `goal_not_met_yet`, `build_failed`, `tests_failing`, `deploy_failed`, `escalation_needed`

### Loop Detection

**Location:** `skills/loop-detection/SKILL.md`

Prevents infinite loops:

- Tracks identical tool calls
- Tracks identical file edits
- Detects circular dependencies
- Breaks after 3 identical attempts
- Escalates to user on repeated failures

### Memory System

**Location:** `skills/autonomous-memory/SKILL.md`

Three-tier memory:

- **Context** — current task state (active files, current goal)
- **Session** — daily progress log
- **Core** — persistent learnings across sessions

## Workflow

### Starting a Loop

```
User: "Build a landing page with auth on Vercel"
```

The orchestrator:

1. Parses the goal
2. Loads memory (LEARNINGS.md)
3. Creates project directory
4. Decomposes into sub-tasks
5. Starts execution loop

### Sub-Task Execution

For each sub-task:

```
┌─────────────────────────────────────┐
│  1. Update CURRENT_GOAL.md          │
│  2. Check LEARNINGS.md              │
│  3. Execute (scaffold/code/test)    │
│  4. Run goal-evaluator              │
│  5. Run loop-detection              │
│  6. Log to session memory           │
│  7. Update TODO.md                  │
└─────────────────────────────────────┘
```

### Failure Handling

When a sub-task fails:

1. Goal evaluator returns `goal_not_met_yet`
2. Check LEARNINGS.md for known fixes
3. Apply fix
4. Retry (max 3 times per sub-task)
5. If same error 3 times → escalate to user
6. If total iterations > 10 → safety cap

### Completion

When all sub-tasks pass:

1. Run full test suite
2. Verify all deployments
3. Generate completion report
4. Update LEARNINGS.md
5. Archive session memory

## Safety

### Iteration Limits

- **Max 10 iterations** across entire loop
- **Max 3 retries** per sub-task
- **Break on identical errors** 3 times

### Escalation

Escalate to user when:

- Retry limit reached
- External dependency down
- Goal is ambiguous
- Safety risk detected

### Guardrails

- **Never commit secrets**
- **Never delete user data** without confirmation
- **Never deploy to production** without approval
- **Always preview** before production

## Memory Integration

### Before Loop

1. Read `LEARNINGS.md` for past patterns
2. Check `CURRENT_GOAL.md` for existing state
3. Load today's session log

### During Loop

1. Update `CURRENT_GOAL.md` after each sub-task
2. Update `ACTIVE_FILES.md` when editing files
3. Update `BLOCKERS.md` when encountering issues

### After Loop

1. Update `LEARNINGS.md` with new patterns
2. Archive session log
3. Clean up context files

## Example Session

### Goal
"Build a todo app with Next.js and deploy to Vercel"

### Decomposition
1. Scaffold Next.js project
2. Create Todo component
3. Create Todo API route
4. Add persistence (localStorage)
5. Deploy to Vercel

### Execution

| Step | Task | Status | Time | Retries |
|------|------|--------|------|---------|
| 1 | Scaffold | ✅ PASS | 2m | 0 |
| 2 | Todo Component | ✅ PASS | 5m | 0 |
| 3 | API Route | ✅ PASS | 4m | 1 |
| 4 | Persistence | ✅ PASS | 3m | 0 |
| 5 | Deploy | ✅ PASS | 2m | 0 |

### Result
- **Total time:** 16 minutes
- **Total retries:** 1
- **URL:** https://todo-app.vercel.app

## Patterns

### Scaffold First
Always create project structure before writing code. This ensures consistency and prevents rework.

### Deploy and Verify
Every feature must be deployed and verified before marking complete. Preview URLs are evidence.

### Goal-Driven
Every action must trace back to the original goal. If it doesn't contribute, don't do it.

### Fail-Fast
Detect failures early, retry intelligently, escalate when stuck. Don't spin forever.

### Memory-Powered
Learn from each session. If a fix worked before, try it again. If something failed, avoid it.

### Vercel-Native
Use Vercel's strengths: preview deploys, edge functions, serverless, automatic SSL.

## Integration with Devoto

The Devoto agent handles individual sub-tasks:

- Receives task from orchestrator
- Executes using 8-step workflow
- Returns result with evidence
- Integrates with scaffold and deploy skills

The orchestrator handles the loop, Devoto handles the work.
