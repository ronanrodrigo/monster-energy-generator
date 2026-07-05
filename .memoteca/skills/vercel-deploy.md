---
name: vercel-deploy
description: Wrap all Vercel CLI operations — deploy previews, env management, custom domains, health checks, rollback, and production promotion. Use when deploying to Vercel or managing Vercel projects.
---

# Skill: Vercel Deploy

Wrap Vercel CLI operations for reliable, verifiable deployments.

## Prerequisites

- Vercel CLI installed (`pnpm add -g vercel`)
- Authenticated (`vercel login`)
- Project linked (`vercel link`)

## Commands

### 1. Deploy Preview

Deploy a preview (non-production) build:

```bash
# From project root
vercel deploy --yes
```

Capture the preview URL from output. Format:
```
✅ Preview: https://{project}-{hash}-{team}.vercel.app
```

### 2. Deploy Production

Promote the latest preview to production:

```bash
vercel deploy --prod --yes
```

Or deploy directly to production:
```bash
vercel --prod
```

### 3. Environment Variables

Add an env var:
```bash
vercel env add {KEY_NAME} {environment}
# environments: production, preview, development
# value is read from stdin
```

Add from .env.example:
```bash
# Read each line from .env.example and add to Vercel
while IFS='=' read -r key value; do
  [[ "$key" =~ ^#.*$ || -z "$key" ]] && continue
  echo "$value" | vercel env add "$key" preview
done < .env.example
```

List env vars:
```bash
vercel env ls
```

Remove env var:
```bash
vercel env rm {KEY_NAME} {environment}
```

### 4. Custom Domains

Add a domain:
```bash
vercel domains add {domain.com}
```

List domains:
```bash
vercel domains ls
```

Remove domain:
```bash
vercel domains rm {domain.com}
```

### 5. Health Check

After deployment, verify the URL is live:

```bash
# Basic health check
curl -s -o /dev/null -w "%{http_code}" {DEPLOY_URL}
# Expected: 200

# Full health check
curl -s {DEPLOY_URL} | head -c 500
# Should return HTML content
```

Check with timeout:
```bash
curl -s --max-time 10 -o /dev/null -w "%{http_code}\n" {DEPLOY_URL}
```

### 6. Deployment Status

Check deployment status:
```bash
vercel ls
# Lists recent deployments with status
```

Get specific deployment:
```bash
vercel inspect {deployment-url}
```

### 7. Rollback

If a deployment fails or causes issues:

```bash
# List recent deployments
vercel ls

# Promote a previous deployment to production
vercel promote {deployment-url}
```

Or rollback via dashboard URL (manual).

### 8. Link Project

Link a local project to Vercel:

```bash
vercel link
# Follow prompts to select or create project
```

This creates `.vercel/project.json` with org/project IDs.

## Deployment Flow

```
┌─────────────┐
│  Code Ready  │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│ vercel      │  Deploy preview
│ deploy      │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│ Health      │  curl URL, check 200
│ Check       │
└──────┬──────┘
       │
       ├─ FAIL → diagnose, fix, redeploy
       │
       ▼
┌─────────────┐
│ User        │  Manual approval gate
│ Review      │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│ vercel      │  Promote to production
│ deploy      │
│ --prod      │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│ Production  │  Final verification
│ Verify      │
└─────────────┘
```

## Error Handling

| Error | Cause | Fix |
|-------|-------|-----|
| 403 | Auth expired | `vercel login` |
| 404 | Project not linked | `vercel link` |
| Build failed | Code error | Check build logs, fix, redeploy |
| Timeout | Slow build | Optimize dependencies, retry |
| Env missing | Var not set | `vercel env add` |

## Vercel-Specific Patterns

- **Preview deploys** are automatic on push to non-main branches
- **Serverless functions** are in `api/` or `app/api/` (Next.js)
- **Edge functions** use `export const config = { runtime: 'edge' }`
- **Static exports** use `output: 'export'` in `next.config.js`
- **Rewrites/redirects** go in `vercel.json` or `next.config.js`

## Integration with Orchestrator

The orchestrator calls this skill after each sub-task:

1. `vercel deploy --yes` → get preview URL
2. `curl` health check → verify 200
3. Store URL in TODO.md as evidence
4. If health check fails → retry deploy (max 3 times)
5. After all tasks pass → optionally `vercel deploy --prod`
