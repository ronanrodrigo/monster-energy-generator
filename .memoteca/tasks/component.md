---
name: component
description: Create a React component with TypeScript, tests, and barrel file export. Use when adding new UI components to a project.
---

# Task: Component

Create a React component with TypeScript, proper testing, and barrel file export.

## Input

```yaml
component:
  name: "Hero"
  directory: "ui"  # ui | layout | features
  props:
    - name: "title"
      type: "string"
      required: true
    - name: "subtitle"
      type: "string"
      required: false
    - name: "cta"
      type: "{ label: string; href: string }"
      required: false
  has_tests: true
  has_stories: false
```

## Steps

### 1. Create Component Directory

```bash
mkdir -p src/components/{directory}/{name}
```

### 2. Create Component File

Create `src/components/{directory}/{name}/{Name}.tsx`:

```typescript
interface {Name}Props {
  title: string;
  subtitle?: string;
  cta?: {
    label: string;
    href: string;
  };
}

export function {Name}({ title, subtitle, cta }: {Name}Props) {
  return (
    <section className="flex flex-col items-center justify-center py-12">
      <h1 className="text-4xl font-bold tracking-tight">{title}</h1>
      {subtitle && (
        <p className="mt-4 text-lg text-muted-foreground">{subtitle}</p>
      )}
      {cta && (
        <a
          href={cta.href}
          className="mt-6 rounded-md bg-primary px-6 py-3 text-primary-foreground hover:bg-primary/90"
        >
          {cta.label}
        </a>
      )}
    </section>
  );
}
```

### 3. Create Test File

Create `src/components/{directory}/{name}/{Name}.test.tsx`:

```typescript
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { {Name} } from './{Name}';

describe('{Name}', () => {
  it('renders the title', () => {
    render(<{Name} title="Hello World" />);
    expect(screen.getByText('Hello World')).toBeInTheDocument();
  });

  it('renders subtitle when provided', () => {
    render(<{Name} title="Hello" subtitle="World" />);
    expect(screen.getByText('World')).toBeInTheDocument();
  });

  it('does not render subtitle when not provided', () => {
    render(<{Name} title="Hello" />);
    expect(screen.queryByText('World')).not.toBeInTheDocument();
  });

  it('renders CTA button when provided', () => {
    render(
      <{Name}
        title="Hello"
        cta={{ label: 'Get Started', href: '/start' }}
      />
    );
    const link = screen.getByRole('link', { name: 'Get Started' });
    expect(link).toHaveAttribute('href', '/start');
  });

  it('does not render CTA when not provided', () => {
    render(<{Name} title="Hello" />);
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('has correct accessibility structure', () => {
    render(<{Name} title="Hello" />);
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  });
});
```

### 4. Export from Barrel File

Add to `src/components/{directory}/index.ts`:

```typescript
export { {Name} } from './{Name}/{Name}';
```

### 5. Run Tests

```bash
pnpm test src/components/{directory}/{name}/{Name}.test.tsx
```

## Acceptance Criteria

- [ ] `src/components/{directory}/{name}/{Name}.tsx` exists
- [ ] `src/components/{directory}/{name}/{Name}.test.tsx` exists
- [ ] Component renders correctly
- [ ] All props handled (required + optional)
- [ ] Tests pass
- [ ] Exported from barrel file
- [ ] TypeScript compiles

## Evidence

```yaml
evidence:
  files_created:
    - "src/components/{directory}/{name}/{Name}.tsx"
    - "src/components/{directory}/{name}/{Name}.test.tsx"
  tests: "6 passing"
  typecheck: "success"
  barrel_export: "added to src/components/{directory}/index.ts"
```
