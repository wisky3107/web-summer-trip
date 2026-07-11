# Architecture Playbook — web app patterns

Goal: concrete patterns for keeping a vibe-coded web app modular and decoupled as it grows.
Apply these when adding new features, routes, or cross-module interactions.

## Layer model

```
pages        ← Route components, page layouts. Compose features.
features     ← Feature modules, custom hooks, feature-specific state.
services     ← Business logic, API clients, data-fetching, auth.
shared       ← Types, utilities, constants, design tokens. Zero runtime deps.
```

### Dependency rule
Dependencies flow down. `pages` imports from `features`; `features` from `services`;
`services` from `shared`. Upward imports (e.g. `shared` importing from `pages`) are forbidden.

A CI lint (e.g. `import-linter`, custom ESLint rule) enforces this once the project grows past ~25 files.

## Context providers (cross-cutting concerns)

For state that many components need (auth, theme, feature flags), use React Context:

```typescript
// src/providers/AuthProvider.tsx
'use client';
import { createContext, useContext, useState, type ReactNode } from 'react';

interface AuthContextValue {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  // ... login/logout implementation
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
```

- **Provider at the root layout** — `src/app/layout.tsx` wraps `<AuthProvider>`.
- **Hook for consumers** — `useAuth()` throws if used outside the provider, catching missing-wrapping bugs early.
- **Keep providers thin** — providers delegate real logic to services (e.g. `AuthProvider` calls `authService.login()`).

## Feature modules (self-contained units)

Each feature owns its hook, its components, its types. Pages compose features:

```
src/features/settings/
  useSettings.ts       # data fetching + state hook
  SettingsForm.tsx      # UI component
  types.ts              # feature-specific types
```

```typescript
// src/features/settings/useSettings.ts
'use client';
import { useState, useEffect, useCallback } from 'react';
import { fetchSettings, updateSettings } from '@/services/settings';
import type { UserSettings } from './types';

export function useSettings(userId: string) {
  const [settings, setSettings] = useState<UserSettings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSettings(userId).then(setSettings).finally(() => setLoading(false));
  }, [userId]);

  const save = useCallback(async (updates: Partial<UserSettings>) => {
    const updated = await updateSettings(userId, updates);
    setSettings(updated);
  }, [userId]);

  return { settings, loading, save };
}
```

- **Feature hooks don't know about pages** — they receive IDs/params as arguments, never read the URL.
- **One hook per feature** — if a hook does two unrelated things, split it.

## Service layer (API clients, auth, business logic)

Services are plain modules with no React dependency:

```typescript
// src/services/settings.ts
import { apiClient } from './apiClient';
import type { UserSettings } from '@/features/settings/types';

export async function fetchSettings(userId: string): Promise<UserSettings> {
  const res = await apiClient.get(`/api/users/${userId}/settings`);
  return res.data;
}

export async function updateSettings(userId: string, updates: Partial<UserSettings>): Promise<UserSettings> {
  const res = await apiClient.patch(`/api/users/${userId}/settings`, updates);
  return res.data;
}
```

- **Services are framework-agnostic** — they don't import React, Next.js, or component code.
- **Centralized API client** — one configured `fetch`/`axios` instance with base URL, auth headers, error handling.

## Anti-patterns

| Anti-pattern | Why it's bad | Fix |
|---|---|---|
| Page imports another page's internal component | Couples routes together | Extract shared UI to `components/` |
| `useEffect` for data fetching in a leaf component | Duplicate fetches, waterfall, no caching | Move to a server component or a feature hook |
| Global mutable state (`window.__appState`) | Race conditions, no reactivity, invisible coupling | Use React Context or a state library |
| Component reads `window.location` | Makes component untestable, breaks SSR | Use Next.js `usePathname`/`useRouter` |
| `any` type for props or state | Loses type safety, defeats TypeScript | Define the interface, use generics |
| Inline event strings (`emit('cart-updated')`) | Typo silent failure | Export event names as constants, or use typed callbacks |
| Storing the same state in two places | Divergent data, impossible to sync | Single source of truth, read-only derivations |
| Deeply nested inline ternaries in JSX | Unreadable, hard to refactor | Extract to a named variable or a small component |

## Before adding a new cross-module dependency

1. **Which layer does it belong to?** Features? Services? Shared?
2. **Is the dependency direction correct?** (down only: pages → features → services → shared)
3. **Does it introduce a cycle?** If yes, invert with an interface/context/callback.
4. **Update `ARCHITECTURE.md`** with the new module and its dependency arrows.

## Architecture linting (CI enforcement)

Once the project passes ~25 files, automated lints prevent architectural drift. The AI generates
code without a global mental model — lints are the mechanical guardrail.

### import-linter (recommended)

```yaml
# .importlinter
root_package: src
contracts:
  - name: layered-deps
    type: layers
    modules:
      - name: shared
      - name: services
      - name: features
      - name: pages
    layers: [shared, services, features, pages]
    ignore_imports:
      - "**/*.test.ts"
      - "**/*.spec.ts"
```

Run in CI: `npx import-linter` (fails if `pages` imports from `shared` skipping `features`/`services`).

### ESLint alternative

```javascript
// eslint-local-rules/no-layer-violation.js
module.exports = {
  meta: { type: 'problem' },
  create(context) {
    const filename = context.filename;
    if (filename.includes('/shared/')) {
      return { ImportDeclaration(node) {
        if (node.source.value.includes('@/pages')) {
          context.report(node, 'shared layer must not import from pages');
        }
      }};
    }
    return {};
  }
};
```

**Rule:** If the project hits 50 files without architecture lints, the agent must propose adding them
as a FOLLOWUPS entry. Once past 100 files, lints are mandatory — no new feature work until they are in place.
