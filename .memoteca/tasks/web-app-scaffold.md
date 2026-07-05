---
name: web-app-scaffold
description: Full Next.js app scaffold with TypeScript, Tailwind, testing, CI/CD, and Vercel config. Use when starting a new web application from scratch.
---

# Task: Web App Scaffold

Create a complete Next.js application scaffold ready for development and deployment.

## Input

```yaml
project:
  name: "my-app"
  owner: "github-username"
  framework: "nextjs"  # nextjs | astro | sveltekit | vite
  features:
    - tailwind: true
    - auth: false
    - database: false
    - api: true
```

## Steps

### 1. Create Project

```bash
npx create-next-app@latest {name} \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir \
  --import-alias "@/*" \
  --use-pnpm
```

### 2. Create Directory Structure

```bash
mkdir -p src/components/{ui,layout}
mkdir -p src/lib
mkdir -p src/hooks
mkdir -p src/types
mkdir -p src/test
mkdir -p scripts
mkdir -p public/images
```

### 3. Create Barrel Files

```bash
touch src/components/index.ts
touch src/lib/index.ts
touch src/hooks/index.ts
touch src/types/index.ts
```

### 4. Configure Vercel

Create `vercel.json`:
```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "nextjs",
  "buildCommand": "pnpm build",
  "outputDirectory": ".next",
  "installCommand": "pnpm install --frozen-lockfile"
}
```

### 5. Create Environment Template

Create `.env.example`:
```bash
# Application
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 6. Configure Testing

Create `vitest.config.ts` (see scaffold skill for full config).

Create `src/test/setup-dom.ts` (see scaffold skill for full config).

Add to `package.json`:
```json
{
  "scripts": {
    "test": "vitest",
    "test:watch": "vitest --watch",
    "test:coverage": "vitest run --coverage"
  }
}
```

### 7. Create CI/CD

Create `.github/workflows/deploy.yml` (see scaffold skill for full config).

### 8. Validate

Run these commands and verify exit 0:

```bash
pnpm install
pnpm build
pnpm test
pnpm typecheck
```

## Acceptance Criteria

- [ ] `pnpm install` succeeds
- [ ] `pnpm build` succeeds
- [ ] `pnpm test` runs (even if no tests)
- [ ] `pnpm typecheck` passes
- [ ] `vercel.json` exists
- [ ] `.env.example` exists
- [ ] `.github/workflows/deploy.yml` exists
- [ ] `vitest.config.ts` exists
- [ ] `src/test/setup-dom.ts` exists
- [ ] Barrel files exist in `src/components/`, `src/lib/`, `src/hooks/`, `src/types/`

## Evidence

After completion, provide:

```yaml
evidence:
  build: "success"
  test: "0 tests, 0 failures"
  typecheck: "success"
  files_created:
    - "package.json"
    - "vercel.json"
    - ".env.example"
    - "vitest.config.ts"
    - "src/test/setup-dom.ts"
    - ".github/workflows/deploy.yml"
    - "src/components/index.ts"
    - "src/lib/index.ts"
```
