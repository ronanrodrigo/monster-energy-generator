---
name: api-route
description: Create a Next.js API route with handler functions, validation, and tests. Use when adding API endpoints to a project.
---

# Task: API Route

Create a Next.js API route with proper structure, validation, and tests.

## Input

```yaml
api:
  name: "users"
  methods:
    - GET
    - POST
  validation: true
  auth: false
  database: false
```

## Steps

### 1. Create Route Directory

```bash
mkdir -p src/app/api/{name}
```

### 2. Create Route Handler

Create `src/app/api/{name}/route.ts`:

```typescript
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    // TODO: Implement logic
    
    return NextResponse.json({ data: [] });
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // TODO: Validate body
    // TODO: Implement logic
    
    return NextResponse.json({ data: body }, { status: 201 });
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: 'Invalid JSON' },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
```

### 3. Create Validation (if enabled)

Create `src/app/api/{name}/schema.ts`:

```typescript
import { z } from 'zod';

export const createUserSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
});

export type CreateUserInput = z.infer<typeof createUserSchema>;
```

### 4. Create Tests

Create `src/app/api/{name}/route.test.ts`:

```typescript
import { describe, it, expect } from 'vitest';
import { GET, POST } from './route';

describe('API: /api/{name}', () => {
  describe('GET', () => {
    it('returns 200 with data', async () => {
      const request = new Request('http://localhost/api/{name}');
      const response = await GET(request as any);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data).toHaveProperty('data');
    });
  });

  describe('POST', () => {
    it('returns 201 with created data', async () => {
      const body = { name: 'Test', email: 'test@example.com' };
      const request = new Request('http://localhost/api/{name}', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const response = await POST(request as any);
      const data = await response.json();

      expect(response.status).toBe(201);
      expect(data).toHaveProperty('data');
    });

    it('returns 400 for invalid JSON', async () => {
      const request = new Request('http://localhost/api/{name}', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: 'not json',
      });
      const response = await POST(request as any);

      expect(response.status).toBe(400);
    });
  });
});
```

### 5. Run Tests

```bash
pnpm test src/app/api/{name}/route.test.ts
```

## Acceptance Criteria

- [ ] `src/app/api/{name}/route.ts` exists
- [ ] GET handler returns 200
- [ ] POST handler returns 201
- [ ] Error handling for invalid JSON
- [ ] Tests pass
- [ ] TypeScript compiles

## Evidence

```yaml
evidence:
  files_created:
    - "src/app/api/{name}/route.ts"
    - "src/app/api/{name}/route.test.ts"
  tests: "all passing"
  typecheck: "success"
```
