---
name: shifaa-frontend
description: Conventions for building or editing SHIFAA UI. Use for any page, component, styling, form, translation, RTL or folder-structure change.
---
# Structure
- `app/.../page.tsx` only renders a feature component.
- Feature code lives in `features/<name>/`; a component used by 2+ features moves to `components/`.
- Components: PascalCase files. Hooks: `useX.ts`. (Some old files differ; do not rename unasked.)
- Split a component before it passes about 200 lines. One JSX element per line where readable; no minified one-liners.

# Styling
- Colors come from CSS variables in `app/[locale]/globals.css`. Add a token instead of a new hex value.
- Reuse `components/ui` and shadcn before writing new primitives.
- Icons: `react-icons/fi`. Font: Cairo.

# RTL and i18n
- Text via `useTranslations`; add keys to `ar.json` and `en.json`.
- Use logical classes: `ms- me- ps- pe- start- end- border-s border-e`.
- `Link`, `useRouter`, `redirect` from `@/i18n/navigation`.

# States
Every data view has loading, empty, error and 403 states. Mock data must be visibly labelled.

# Next.js
Read the guide in `node_modules/next/dist/docs/` before using a Next API (see the top of AGENTS.md).
