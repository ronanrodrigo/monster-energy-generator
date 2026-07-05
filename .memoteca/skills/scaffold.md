---
name: scaffold
description: Generate project scaffolding before writing any code. Detects framework, creates directory structure, sets up Vercel config, env templates, CI/CD, testing, and barrel files. Always run before implementation.
---

# Skill: Scaffold

**Scaffold First.** Never write application code without first generating the project structure.

## When to Use

- Starting a new project
- Adding a new component directory
- Adding a new API route group
- Any time the user says "scaffold", "init", "set up", "bootstrap"

## Framework Detection

Check the target directory for clues:

| Signal | Framework |
|--------|-----------|
| `next.config.*` | Next.js |
| `astro.config.*` | Astro |
| `svelte.config.*` | SvelteKit |
| `vite.config.*` | Vite |
| `nuxt.config.*` | Nuxt |
| `package.json` with `react` | React (Vite or CRA) |
| Nothing | Ask user or default to Next.js |

## Scaffold Steps

### Step 1: Project Creation

For Next.js (default):
```bash
npx create-next-app@latest {project-name} \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir \
  --import-alias "@/*" \
  --use-pnpm
```

For Astro:
```bash
npm create astro@latest {project-name}
```

For SvelteKit:
```bash
npx sv create {project-name}
```

For Vite React:
```bash
pnpm create vite {project-name} --template react-ts
```

### Step 2: Directory Structure

After framework scaffolding, create:

```
{project}/
├── src/
│   ├── app/                    # Next.js App Router (or pages/ for Astro)
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/                 # Reusable UI primitives
│   │   ├── layout/             # Layout components
│   │   └── index.ts            # Barrel file
│   ├── lib/                    # Utility functions, helpers
│   │   └── index.ts            # Barrel file
│   ├── hooks/                  # Custom React hooks
│   │   └── index.ts
│   ├── types/                  # TypeScript type definitions
│   │   └── index.ts
│   └── test/
│       └── setup-dom.ts        # Test setup (Vitest + RTL)
├── public/                     # Static assets
├── scripts/                    # Build/dev scripts
├── .env.example                # Environment variable template
├── .env.local                  # Local env (gitignored)
├── vercel.json                 # Vercel configuration
├── vitest.config.ts            # Test configuration
├── tsconfig.json               # TypeScript config
├── .eslintrc.json              # ESLint config
├── .prettierrc                 # Prettier config
├── pnpm-lock.yaml
└── package.json
```

### Step 3: Vercel Configuration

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

### Step 4: Environment Variables Template

Create `.env.example`:
```bash
# Application
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Authentication (if needed)
# AUTH_SECRET=
# NEXTAUTH_URL=

# Database (if needed)
# DATABASE_URL=

# API Keys (if needed)
# OPENAI_API_KEY=
```

### Step 5: CI/CD Pipeline

Create `.github/workflows/deploy.yml`:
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
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: coverage
          path: coverage/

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

### Step 6: Testing Setup

Create `vitest.config.ts`:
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

Create `src/test/setup-dom.ts`:
```typescript
import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

afterEach(() => {
  cleanup();
});

// Mock matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }),
});
```

### Step 7: Package.json Scripts

Ensure these scripts exist:
```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "test": "vitest",
    "test:watch": "vitest --watch",
    "test:coverage": "vitest run --coverage",
    "typecheck": "tsc --noEmit"
  }
}
```

### Step 8: Barrel Files

Create `src/components/index.ts`:
```typescript
// Re-export all components
export * from './ui';
export * from './layout';
```

Create `src/lib/index.ts`:
```typescript
// Re-export all utilities
```

Create `src/types/index.ts`:
```typescript
// Re-export all types
```

### Step 9: Validation

After scaffolding, verify:

1. `pnpm install` succeeds
2. `pnpm build` succeeds
3. `pnpm test` runs (even if no tests yet)
4. `pnpm typecheck` passes
5. `.env.example` exists
6. `vercel.json` exists
7. `.github/workflows/deploy.yml` exists

## Component Scaffold

When adding a new component (not a full project):

```bash
mkdir -p src/components/{name}
touch src/components/{name}/index.ts
touch src/components/{name}/{Name}.tsx
touch src/components/{name}/{Name}.test.tsx
```

Component template:
```typescript
// src/components/{name}/{Name}.tsx
interface {Name}Props {
  // Define props
}

export function {Name}({ }: {Name}Props) {
  return (
    <div>
      {/* Component content */}
    </div>
  );
}
```

## API Route Scaffold

When adding a new API route:

```bash
mkdir -p src/app/api/{route-name}
touch src/app/api/{route-name}/route.ts
touch src/app/api/{route-name}/route.test.ts
```

Route template:
```typescript
// src/app/api/{route-name}/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  return NextResponse.json({ message: 'Hello' });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  return NextResponse.json({ received: body }, { status: 201 });
}
```
