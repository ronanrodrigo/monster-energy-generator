---
name: goal-evaluator
description: Evaluate whether the current goal or sub-task is met. Checks file existence, tests, builds, deployment status. Returns typed blockers. Use after each implementation step in the autonomous loop.
---

# Skill: Goal Evaluator

After each step, evaluate if the goal is met. Return typed results so the orchestrator can decide whether to proceed, retry, or escalate.

## Evaluation Checklist

### 1. File Existence

Check that expected files were created:

```bash
# For a component
ls -la src/components/{name}/{Name}.tsx
ls -la src/components/{name}/{Name}.test.tsx

# For an API route
ls -la src/app/api/{route}/route.ts

# For a full project
ls -la package.json
ls -la vercel.json
ls -la .env.example
ls -la .github/workflows/deploy.yml
ls -la vitest.config.ts
```

### 2. Code Compilation

```bash
pnpm typecheck
# Must exit 0
```

### 3. Tests Pass

```bash
pnpm test:coverage
# Must exit 0
# Check coverage thresholds met
```

### 4. Build Succeeds

```bash
pnpm build
# Must exit 0
```

### 5. Deployment Live

```bash
curl -s --max-time 10 -o /dev/null -w "%{http_code}" {DEPLOY_URL}
# Must return 200
```

### 6. User Acceptance

If the goal includes subjective criteria (design, copy, UX), ask the user.

## Result Types

Return one of:

### `goal_met`
All checks pass. Proceed to next sub-task.

```yaml
result: goal_met
evidence:
  files: ["src/components/Hero/Hero.tsx", "src/components/Hero/Hero.test.tsx"]
  tests: "12 passed, 0 failed"
  build: "success"
  deploy_url: "https://project-hash.vercel.app"
  coverage: "85% lines"
```

### `goal_not_met_yet`
Some checks fail, but it's fixable. Retry.

```yaml
result: goal_not_met_yet
blocker: tests_failing
details:
  failing_test: "Hero renders heading"
  error: "Cannot find module '@testing-library/react'"
fix_suggestion: "Install missing dependency: pnpm add -D @testing-library/react"
```

### `missing_evidence`
Can't verify because artifacts don't exist yet.

```yaml
result: missing_evidence
missing:
  - "No test file found for Hero component"
  - "No deploy URL provided"
fix_suggestion: "Create Hero.test.tsx and run tests"
```

### `build_failed`
Build or compilation failed.

```yaml
result: build_failed
stage: typecheck | build | test
error: "Type 'string' is not assignable to type 'number'"
file: "src/components/Hero/Hero.tsx:15"
fix_suggestion: "Fix type error in HeroProps interface"
```

### `tests_failing`
Tests exist but are failing.

```yaml
result: tests_failing
passed: 10
failed: 2
total: 12
failing:
  - name: "Hero renders heading"
    error: "expect(received).toBeInTheDocument()"
  - name: "Hero handles click"
    error: "Timeout exceeded"
fix_suggestion: "Check test setup and mock dependencies"
```

### `deploy_failed`
Deployment or health check failed.

```yaml
result: deploy_failed
url: "https://project-hash.vercel.app"
status_code: 502
error: "Bad Gateway"
fix_suggestion: "Check serverless function logs, may be missing env var"
```

### `escalation_needed`
Cannot proceed without human intervention.

```yaml
result: escalation_needed
reason: "Third-party API is down"
context: "Auth provider returning 503"
attempts: 3
```

## Safety Cap

**Maximum 10 iterations** across the entire loop. If the evaluator returns `goal_not_met_yet` or `build_failed` more than 10 times total, escalate:

```yaml
result: escalation_needed
reason: "Safety cap reached (10 iterations)"
history:
  - iteration: 1, result: tests_failing
  - iteration: 2, result: build_failed
  - iteration: 3, result: tests_failing
  - ...
```

## Per-Sub-Task Cap

**Maximum 3 retries** per sub-task. After 3 failures on the same sub-task:

```yaml
result: escalation_needed
reason: "Sub-task retry limit reached (3/3)"
sub_task: "Authentication API route"
last_error: "Cannot connect to database"
```

## Integration

The orchestrator calls this skill after every implementation step:

```
Implement → Evaluate → {PASS → next} | {FAIL → diagnose → fix → evaluate}
```

The evaluator never fixes anything — it only reports. The orchestrator decides what to do with the report.
