---
name: feature
description: Implement a feature end-to-end — plan, code, test, deploy. Use when the user wants to build a specific feature in an existing project.
---

# Task: Feature

Implement a feature through the full development cycle: plan → code → test → deploy.

## Input

```yaml
feature:
  name: "User Authentication"
  description: "Add login/logout with NextAuth.js"
  files:
    - "src/app/api/auth/[...nextauth]/route.ts"
    - "src/components/auth/LoginButton.tsx"
    - "src/lib/auth.ts"
  requirements:
    - "Support GitHub OAuth"
    - "Session persistence"
    - "Protected routes"
  deploy: true
```

## Steps

### 1. Plan

Analyze the feature and create a mini-plan:

```markdown
# Feature: User Authentication

## Files to Create/Modify
1. `src/lib/auth.ts` — Auth configuration
2. `src/app/api/auth/[...nextauth]/route.ts` — NextAuth handler
3. `src/components/auth/LoginButton.tsx` — Login/logout button
4. `src/app/layout.tsx` — Wrap with SessionProvider

## Dependencies
- `next-auth`

## Testing Strategy
- Unit: auth config
- Integration: API route
- Component: LoginButton

## Deployment
- Set AUTH_SECRET in Vercel env
```

### 2. Install Dependencies

```bash
pnpm add next-auth
```

### 3. Implement Code

Create files in dependency order:

1. **Auth config** (`src/lib/auth.ts`):
```typescript
import { NextAuthOptions } from 'next-auth';
import GitHubProvider from 'next-auth/providers/github';

export const authOptions: NextAuthOptions = {
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_ID!,
      clientSecret: process.env.GITHUB_SECRET!,
    }),
  ],
  callbacks: {
    async session({ session, token }) {
      return session;
    },
  },
};
```

2. **API route** (`src/app/api/auth/[...nextauth]/route.ts`):
```typescript
import NextAuth from 'next-auth';
import { authOptions } from '@/lib/auth';

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
```

3. **Component** (`src/components/auth/LoginButton.tsx`):
```typescript
'use client';

import { signIn, signOut, useSession } from 'next-auth/react';

export function LoginButton() {
  const { data: session, status } = useSession();

  if (status === 'loading') {
    return <button disabled>Loading...</button>;
  }

  if (session) {
    return (
      <button onClick={() => signOut()}>
        Sign Out ({session.user?.name})
      </button>
    );
  }

  return <button onClick={() => signIn()}>Sign In</button>;
}
```

### 4. Write Tests

Create test files for each new file:

```typescript
// src/components/auth/LoginButton.test.tsx
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { LoginButton } from './LoginButton';

// Mock next-auth/react
vi.mock('next-auth/react', () => ({
  signIn: vi.fn(),
  signOut: vi.fn(),
  useSession: vi.fn(),
}));

describe('LoginButton', () => {
  it('shows loading state', () => {
    const useSession = require('next-auth/react').useSession;
    useSession.mockReturnValue({ data: null, status: 'loading' });
    
    render(<LoginButton />);
    expect(screen.getByText('Loading...')).toBeDisabled();
  });

  it('shows sign in when not authenticated', () => {
    const useSession = require('next-auth/react').useSession;
    useSession.mockReturnValue({ data: null, status: 'unauthenticated' });
    
    render(<LoginButton />);
    expect(screen.getByText('Sign In')).toBeInTheDocument();
  });

  it('shows sign out when authenticated', () => {
    const useSession = require('next-auth/react').useSession;
    useSession.mockReturnValue({
      data: { user: { name: 'Test User' } },
      status: 'authenticated',
    });
    
    render(<LoginButton />);
    expect(screen.getByText(/Sign Out/)).toBeInTheDocument();
  });
});
```

### 5. Run Tests

```bash
pnpm test:coverage
```

### 6. Deploy (if requested)

```bash
# Set required env vars
echo "$AUTH_SECRET" | vercel env add AUTH_SECRET preview
echo "$GITHUB_ID" | vercel env add GITHUB_ID preview
echo "$GITHUB_SECRET" | vercel env add GITHUB_SECRET preview

# Deploy
vercel deploy --yes

# Health check
curl -s -o /dev/null -w "%{http_code}" "$PREVIEW_URL"
```

### 7. Verify

- [ ] All tests pass
- [ ] Build succeeds
- [ ] Deploy URL returns 200
- [ ] Auth flow works (manual check)

## Acceptance Criteria

- [ ] All planned files created
- [ ] Dependencies installed
- [ ] Code follows project conventions
- [ ] Tests cover happy path + edge cases
- [ ] Coverage thresholds met
- [ ] Build succeeds
- [ ] Deploy succeeds
- [ ] Feature works as described

## Evidence

```yaml
evidence:
  files_created:
    - "src/lib/auth.ts"
    - "src/app/api/auth/[...nextauth]/route.ts"
    - "src/components/auth/LoginButton.tsx"
  files_modified:
    - "src/app/layout.tsx"
  dependencies_added:
    - "next-auth"
  tests: "all passing"
  coverage: "80% lines"
  build: "success"
  deploy_url: "https://project-hash.vercel.app"
  http_status: 200
```
