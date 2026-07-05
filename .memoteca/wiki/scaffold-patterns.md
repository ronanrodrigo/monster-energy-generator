# Scaffold Patterns

## Overview

This document captures scaffold generation patterns for the memoteca autonomous development system. The core principle: **always scaffold before coding**.

## Why Scaffold First?

1. **Consistency** — every project starts with the same structure
2. **Tooling** — test, lint, build configs are ready immediately
3. **CI/CD** — deploy pipeline exists from day one
4. **Avoids rework** — no "oh, we forgot the test setup" later
5. **AI-friendly** — clear structure for code generation

## Framework Detection

Before scaffolding, detect the target framework:

```bash
# Check for existing config files
ls next.config.* 2>/dev/null && echo "Next.js"
ls astro.config.* 2>/dev/null && echo "Astro"
ls svelte.config.* 2>/dev/null && echo "SvelteKit"
ls vite.config.* 2>/dev/null && echo "Vite"
ls nuxt.config.* 2>/dev/null && echo "Nuxt"

# Check package.json
cat package.json | grep -q '"next"' && echo "Next.js"
cat package.json | grep -q '"astro"' && echo "Astro"
cat package.json | grep -q '"svelte"' && echo "SvelteKit"
```

## Scaffold Templates

### Next.js (Default)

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

**Post-scaffold additions:**
- `vercel.json`
- `.env.example`
- `.github/workflows/deploy.yml`
- `vitest.config.ts`
- `src/test/setup-dom.ts`
- Barrel files

### Astro

```bash
npm create astro@latest {name} \
  --template basics \
  --typescript strict
```

### SvelteKit

```bash
npx sv create {name} \
  --template minimal \
  --types ts
```

### Vite React

```bash
pnpm create vite {name} \
  --template react-ts
```

## Directory Structure

### Standard Next.js

```
project/
├── src/
│   ├── app/                    # App Router
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   └── api/               # API routes
│   ├── components/
│   │   ├── ui/                # Reusable UI
│   │   ├── layout/            # Layout components
│   │   └── index.ts           # Barrel
│   ├── lib/                   # Utilities
│   │   └── index.ts
│   ├── hooks/                 # Custom hooks
│   │   └── index.ts
│   ├── types/                 # TypeScript types
│   │   └── index.ts
│   └── test/
│       └── setup-dom.ts
├── public/                    # Static assets
├── scripts/                   # Build scripts
├── .env.example
├── vercel.json
├── vitest.config.ts
├── .github/workflows/deploy.yml
└── package.json
```

### Component Structure

```
components/
├── ui/
│   ├── button/
│   │   ├── Button.tsx
│   │   ├── Button.test.tsx
│   │   └── index.ts
│   ├── card/
│   │   ├── Card.tsx
│   │   ├── Card.test.tsx
│   │   └── index.ts
│   └── index.ts              # Barrel
├── layout/
│   ├── header/
│   │   ├── Header.tsx
│   │   ├── Header.test.tsx
│   │   └── index.ts
│   └── index.ts
└── index.ts
```

### API Route Structure

```
app/
├── api/
│   ├── users/
│   │   ├── route.ts
│   │   ├── route.test.ts
│   │   └── schema.ts         # Validation
│   ├── auth/
│   │   └── [...nextauth]/
│   │       └── route.ts
│   └── health/
│       └── route.ts
```

## Barrel Files

Barrel files re-export from a directory for cleaner imports:

```typescript
// src/components/index.ts
export * from './ui';
export * from './layout';

// src/components/ui/index.ts
export { Button } from './button/Button';
export { Card } from './card/Card';

// src/lib/index.ts
export { cn } from './utils';
export { formatDate } from './date';
```

**Benefits:**
- Clean imports: `import { Button } from '@/components'`
- Centralized exports
- Easy to refactor

## Configuration Files

### vercel.json

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "nextjs",
  "buildCommand": "pnpm build",
  "outputDirectory": ".next",
  "installCommand": "pnpm install --frozen-lockfile"
}
```

### vitest.config.ts

```typescript
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup-dom.ts'],
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      include: ['src/lib/**', 'src/components/**'],
      exclude: ['src/test/**', '**/*.d.ts', '**/*.config.*'],
      thresholds: {
        lines: 70,
        functions: 70,
        statements: 70,
        branches: 60,
      },
    },
  },
});
```

### .env.example

```bash
# Application
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Authentication
# AUTH_SECRET=
# GITHUB_ID=
# GITHUB_SECRET=

# Database
# DATABASE_URL=
```

### .github/workflows/deploy.yml

```yaml
name: Deploy

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
        with:
          version: 9
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm test:coverage

  deploy:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
```

## Validation Checklist

After scaffolding, verify:

- [ ] `pnpm install` succeeds
- [ ] `pnpm build` succeeds
- [ ] `pnpm test` runs
- [ ] `pnpm typecheck` passes
- [ ] `pnpm lint` passes
- [ ] `vercel.json` exists
- [ ] `.env.example` exists
- [ ] `.github/workflows/deploy.yml` exists
- [ ] `vitest.config.ts` exists
- [ ] Barrel files exist

## Common Mistakes

1. **Skipping scaffold** — leads to inconsistent structure
2. **Forgetting .env.example** — deploy fails on missing vars
3. **No test setup** — tests added later are inconsistent
4. **Missing barrel files** — messy imports everywhere
5. **No CI/CD** — manual deploys are error-prone

## Integration with Orchestrator

The orchestrator always runs scaffold before implementation:

```
Goal → Decompose → [Scaffold → Implement → Test → Deploy] × N → Report
```

If the project already exists, skip full scaffold but verify:
- Barrel files exist
- Test setup exists
- CI/CD exists
- Vercel config exists

If any are missing, add them before proceeding.
