<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# SHIFAA web frontend

Healthcare patient-journey platform (also called "SmartCare AI"). Graduation project.
This repo is the **web frontend only**. Backend: NestJS + Prisma (separate repo). Patient mobile app: Flutter.

## Read only what the task needs
| Task involves | Read |
|---|---|
| Entities, roles, business rules | `docs/context/domain.md` |
| Calling the backend | `docs/context/api.md` + skill `shifaa-api` |
| UI, components, pages | skill `shifaa-frontend` |
| What to do next | `docs/context/progress.md` |

This file is the map. Always open the source files you are about to change.

## Stack
Next.js 16 (App Router), React 19, TypeScript, Tailwind 4, next-intl (`ar` default, `en`),
TanStack Query, Zustand, Axios, Zod, shadcn / Base UI, Recharts, Firebase (Google sign-in).

## Layout
- `app/[locale]/(auth|dashboard)/...` thin pages that render a feature component
- `app/api/**/route.ts` server proxy to the backend
- `features/<name>/{components,hooks,api,types,utils,store}`
- `components/{ui,layout,providers}` shared only
- `lib/api/{client,server-client}.ts`, `messages/{ar,en}.json`, `i18n/`

## Env
`AUTH_API_BASE_URL` (server only), `NEXT_PUBLIC_FIREBASE_{API_KEY,AUTH_DOMAIN,PROJECT_ID,APP_ID}`.
Never commit `.env*` or print secrets.

## Rules
- One small task at a time. Say which files you will touch before editing.
- Every UI string goes in both `messages/ar.json` and `messages/en.json`.
- Do not add dependencies or refactor unrelated code without asking.
- Finish with `npm run lint` and `npm run build`, then update `docs/context/progress.md`.
- AI output in the product is assistive, never a diagnosis.
- The user writes Egyptian Arabic: reply in Arabic, keep code and identifiers in English.
