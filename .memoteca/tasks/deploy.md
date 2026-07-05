---
name: deploy
description: Deploy a project to Vercel with preview URL, health check, and optional production promotion. Use after code is ready and tests pass.
---

# Task: Deploy

Deploy the project to Vercel, verify the deployment, and optionally promote to production.

## Input

```yaml
deploy:
  project_path: "."  # path to project root
  promote_to_prod: false
  env_vars: []  # list of env vars to set
  custom_domain: null
```

## Steps

### 1. Pre-Deploy Checks

```bash
# Verify build succeeds
pnpm build

# Verify tests pass
pnpm test:coverage

# Verify no secrets in code
grep -r "sk-" src/ || echo "No secrets found"
```

### 2. Link to Vercel (if not linked)

```bash
# Check if already linked
if [ ! -f ".vercel/project.json" ]; then
  vercel link --yes
fi
```

### 3. Set Environment Variables

```bash
# Read from .env.example and set in Vercel
if [ -f ".env.example" ]; then
  while IFS='=' read -r key value; do
    [[ "$key" =~ ^#.*$ || -z "$key" ]] && continue
    # Only set if not already set
    vercel env ls | grep -q "$key" || echo "$value" | vercel env add "$key" preview
  done < .env.example
fi

# Set any additional env vars
for env_var in "${env_vars[@]}"; do
  echo "$env_var" | vercel env add "$env_var" preview
done
```

### 4. Deploy Preview

```bash
# Deploy and capture URL
DEPLOY_OUTPUT=$(vercel deploy --yes 2>&1)
echo "$DEPLOY_OUTPUT"

# Extract URL (format varies, check output)
PREVIEW_URL=$(echo "$DEPLOY_OUTPUT" | grep -oP 'https://[^\s]+\.vercel\.app')
echo "Preview URL: $PREVIEW_URL"
```

### 5. Health Check

```bash
# Wait for deployment to be ready
sleep 10

# Check HTTP status
HTTP_STATUS=$(curl -s --max-time 30 -o /dev/null -w "%{http_code}" "$PREVIEW_URL")
echo "HTTP Status: $HTTP_STATUS"

if [ "$HTTP_STATUS" != "200" ]; then
  echo "ERROR: Health check failed with status $HTTP_STATUS"
  exit 1
fi

# Verify content
CONTENT=$(curl -s --max-time 30 "$PREVIEW_URL" | head -c 500)
echo "Content preview: $CONTENT"
```

### 6. Custom Domain (if requested)

```bash
if [ -n "$custom_domain" ]; then
  vercel domains add "$custom_domain"
  echo "Domain $custom_domain added. DNS propagation may take a few minutes."
fi
```

### 7. Production Promotion (if requested)

```bash
if [ "$promote_to_prod" = "true" ]; then
  echo "Promoting to production..."
  vercel deploy --prod --yes
  
  # Verify production
  PROD_URL=$(vercel ls | grep "Production" | head -1 | awk '{print $NF}')
  PROD_STATUS=$(curl -s --max-time 30 -o /dev/null -w "%{http_code}" "$PROD_URL")
  echo "Production URL: $PROD_URL"
  echo "Production Status: $PROD_STATUS"
fi
```

### 8. Record Deployment

Update TODO.md with deployment evidence:

```markdown
## Deployment Evidence

- **Preview URL:** https://{project}-{hash}.vercel.app
- **Deployed at:** 2026-07-04 10:30 UTC
- **HTTP Status:** 200
- **Production:** No (preview only)
```

## Acceptance Criteria

- [ ] Build succeeds before deploy
- [ ] Tests pass before deploy
- [ ] No secrets in code
- [ ] Preview URL returned
- [ ] Health check returns 200
- [ ] Content is served correctly
- [ ] Deployment recorded in TODO.md

## Error Handling

| Error | Action |
|-------|--------|
| Build fails | Fix build errors, retry |
| Tests fail | Fix tests, retry |
| Deploy fails | Check Vercel logs, fix, retry |
| Health check fails | Wait 30s, retry once, then escalate |
| Env var missing | Set via `vercel env add`, retry |

## Evidence

```yaml
evidence:
  preview_url: "https://project-hash.vercel.app"
  http_status: 200
  build: "success"
  tests: "all passing"
  deployed_at: "2026-07-04T10:30:00Z"
  production: false
```
