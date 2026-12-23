---
name: shifaa-api
description: How SHIFAA talks to its backend. Use for any API call, data fetching, auth, session, token, role or permission work.
---
# Flow
Component → `features/x/hooks` (TanStack Query) → `features/x/api` → `apiClient` (`/api`) →
`app/api/**/route.ts` → `serverApiClient` → backend.

The browser never calls the backend directly. A new endpoint needs a route handler.

# Steps for a new endpoint
1. Confirm the shape in Swagger. If unreachable, ask the user; never invent fields.
2. Types in `features/x/types`.
3. Route handler: forward the `Authorization` header and query string, keep the backend status and body.
4. API function, then a query or mutation hook with a stable query key.
5. Handle 401 (the client refreshes once), 403 (no access), 409 and validation errors.

# Auth
- Session state: `features/auth/store/auth.store.ts`. `progress.md` plans moving tokens to httpOnly cookies; follow the current code until that task is done.
- UI role checks are convenience only; the backend enforces access.
- Never log tokens or patient data.
