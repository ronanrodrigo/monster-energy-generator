---
name: loop-detection
description: Prevent infinite loops by tracking identical tool calls, file edits, and error patterns. Breaks after 3 identical attempts. Use alongside the autonomous loop to prevent runaway retries.
---

# Skill: Loop Detection

Prevent the autonomous loop from spinning forever on the same failure.

## What to Track

### 1. Identical Tool Calls

Track every tool call signature:

```yaml
tool_calls:
  - tool: bash
    command: "pnpm test"
    timestamp: "2026-07-04T10:00:00Z"
  - tool: bash
    command: "pnpm test"
    timestamp: "2026-07-04T10:02:00Z"
  - tool: bash
    command: "pnpm test"
    timestamp: "2026-07-04T10:04:00Z"
    # 3rd identical call → BREAK
```

**Break rule:** 3 identical tool calls with identical arguments in the same sub-task → stop and escalate.

### 2. Identical File Edits

Track file edit operations:

```yaml
file_edits:
  - file: "src/components/Hero/Hero.tsx"
    action: "edit"
    old_string: "interface HeroProps {"
    new_string: "interface HeroProps { title: string; }"
  - file: "src/components/Hero/Hero.tsx"
    action: "edit"
    old_string: "interface HeroProps { title: string; }"
    new_string: "interface HeroProps { title: string; subtitle?: string; }"
  - file: "src/components/Hero/Hero.tsx"
    action: "edit"
    old_string: "interface HeroProps { title: string; subtitle?: string; }"
    new_string: "interface HeroProps { title: string; }"
    # Reverting → potential loop
```

**Break rule:** 3 edits to the same file that revert previous changes → stop and escalate.

### 3. Identical Errors

Track error messages:

```yaml
errors:
  - message: "Cannot find module '@testing-library/react'"
    count: 1
  - message: "Cannot find module '@testing-library/react'"
    count: 2
  - message: "Cannot find module '@testing-library/react'"
    count: 3
    # Same error 3 times → escalation needed
```

**Break rule:** Same error message 3 times → stop and escalate.

### 4. Circular Dependencies

Detect when fix A causes problem B, and fix B causes problem A:

```yaml
cycle_detection:
  - fix: "Add missing type"
    caused: "Import error"
  - fix: "Add missing import"
    caused: "Type error"
  - fix: "Add missing type"
    # Cycle detected
```

**Break rule:** Same fix-applied pattern 2 times → escalate with cycle report.

## Detection State

Maintain state per sub-task:

```yaml
loop_detection:
  sub_task: "Hero component"
  iteration: 1
  identical_calls:
    - tool: bash
      command: "pnpm test"
      count: 1
  identical_edits:
    - file: "src/components/Hero/Hero.tsx"
      count: 1
  identical_errors:
    - error: "Cannot find module '@testing-library/react'"
      count: 1
  cycles: []
  should_break: false
  break_reason: null
```

## Break Actions

When a break is triggered:

1. **Stop** the current sub-task immediately
2. **Record** the break reason in state
3. **Escalate** to the orchestrator:

```yaml
escalation:
  type: loop_detected
  sub_task: "Hero component"
  reason: "Same test failure 3 times"
  identical_calls:
    - tool: bash
      command: "pnpm test"
      count: 3
  last_error: "Cannot find module '@testing-library/react'"
  history:
    - attempt: 1, error: "Cannot find module '@testing-library/react'"
    - attempt: 2, error: "Cannot find module '@testing-library/react'"
    - attempt: 3, error: "Cannot find module '@testing-library/react'"
```

4. **Do not retry** — the orchestrator must decide what to do

## Reset Rules

Reset counters when:

- A different sub-task starts
- The user provides new input
- A fundamentally different approach is taken (not just a tweak)

Do NOT reset when:

- The same fix is applied again
- The same error keeps appearing
- The same file is edited back and forth

## Integration

The loop-detection skill runs in parallel with the goal-evaluator:

```
Implement → {
  Evaluate (goal-evaluator) → PASS/FAIL
  Detect Loops (loop-detection) → OK/BREAK
}
```

If both say OK → proceed.
If evaluator says FAIL and detection says OK → retry.
If detection says BREAK → escalate, regardless of evaluator result.
