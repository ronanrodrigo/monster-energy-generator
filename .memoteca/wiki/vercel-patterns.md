# Vercel Deployment Patterns

## Overview

This document captures Vercel-specific patterns and best practices for the memoteca autonomous development system.

## Deployment Types

### Preview Deployments

- Automatic on push to non-main branches
- Unique URL: `{project}-{hash}-{team}.vercel.app`
- Used for testing before production
- Environment variables from `preview` scope

### Production Deployments

- Triggered by push to `main` or manual promotion
- Uses `--prod` flag
- Environment variables from `production` scope
- Custom domains point here

### Rollback

- Promote any previous deployment to production
- Use `vercel promote {deployment-url}`
- Zero-downtime rollback

## Environment Variables

### Scopes

| Scope | When Used |
|-------|-----------|
| `production` | Only in production deployments |
| `preview` | In preview deployments (non-production) |
| `development` | In `vercel dev` local development |

### Best Practices

1. **Never commit secrets** — use `.env.example` as template
2. **Set vars per scope** — different values for preview vs production
3. **Use `NEXT_PUBLIC_` prefix** — for client-side accessible vars
4. **Validate on startup** — fail fast if required vars missing

### Setting Variables

```bash
# Interactive
vercel env add DATABASE_URL production

# From pipe
echo "$VALUE" | vercel env add KEY_NAME preview

# From file
while IFS='=' read -r key value; do
  [[ "$key" =~ ^#.*$ || -z "$key" ]] && continue
  echo "$value" | vercel env add "$key" preview
done < .env.example
```

## Framework Configurations

### Next.js

```json
{
  "framework": "nextjs",
  "buildCommand": "pnpm build",
  "outputDirectory": ".next",
  "installCommand": "pnpm install --frozen-lockfile"
}
```

**App Router** (recommended):
- `src/app/` for routes
- `src/app/api/` for API routes
- `src/app/layout.tsx` for root layout

**Pages Router** (legacy):
- `pages/` for routes
- `pages/api/` for API routes

### Astro

```json
{
  "framework": "astro",
  "buildCommand": "pnpm build",
  "outputDirectory": "dist"
}
```

### SvelteKit

```json
{
  "framework": "sveltekit",
  "buildCommand": "pnpm build",
  "outputDirectory": "build"
}
```

## Serverless Functions

### Location

- Next.js: `src/app/api/**/*.ts` or `pages/api/**/*.ts`
- Root: `api/**/*.ts`

### Patterns

```typescript
// Basic handler
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  return NextResponse.json({ hello: 'world' });
}

// With error handling
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    // Process...
    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
```

### Edge Functions

```typescript
export const config = {
  runtime: 'edge',
};

export default async function handler(request: Request) {
  return new Response('Hello from Edge');
}
```

## Health Checks

After deployment, verify the URL is live:

```bash
# Basic check
curl -s -o /dev/null -w "%{http_code}" $URL
# Expected: 200

# Content check
curl -s $URL | grep -q "<title>"
# Expected: 0 (found)

# Timeout check
curl -s --max-time 10 -o /dev/null -w "%{http_code}" $URL
# Expected: 200
```

## Custom Domains

```bash
# Add domain
vercel domains add example.com

# Verify DNS
dig example.com +short
# Should point to cname.vercel-dns.com

# SSL is automatic
```

## CI/CD Integration

### GitHub Actions

```yaml
- uses: amondnet/vercel-action@v25
  with:
    vercel-token: ${{ secrets.VERCEL_TOKEN }}
    vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
    vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

### Required Secrets

- `VERCEL_TOKEN` — from Vercel dashboard
- `VERCEL_ORG_ID` — from `.vercel/project.json`
- `VERCEL_PROJECT_ID` — from `.vercel/project.json`

## Common Issues

| Issue | Cause | Solution |
|-------|-------|----------|
| 403 on deploy | Auth expired | `vercel login` |
| Build fails | Missing deps | Check `package.json`, `pnpm install` |
| 500 on API | Missing env var | Set in Vercel dashboard |
| Slow cold start | Large bundle | Optimize imports, use edge |
| SSL error | DNS not propagated | Wait 5 min, check `dig` |

## Patterns for Autonomous Development

1. **Always preview first** — never deploy direct to production
2. **Health check every deploy** — verify 200 before marking complete
3. **Set env vars before deploy** — avoid runtime errors
4. **Use preview for testing** — production only after verification
5. **Keep deployments small** — one feature per deploy when possible
6. **Monitor function logs** — `vercel logs` for debugging
