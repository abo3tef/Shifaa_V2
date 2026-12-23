# Progress

## Done
- Landing page
- Auth UI + API (register, login, Google, verify email, forgot/reset password)
- ar/en with next-intl
- Doctor and patient dashboards: UI only, static data
- Refresh token in httpOnly cookie (route handlers), no tokens in localStorage, session bootstrap + status
- Dashboard routes protected by session and role (proxy optimistic check + AuthGuard)
- Shared dashboard shell (sidebar, header), working logout button, cross-role toggle removed, hardcoded dashboard colors replaced with tokens

## Next, in order
1. Split `RegisterForm.tsx`
2. Connect the doctor dashboard: patients, appointments, alerts

## Open questions
- Is the family portal web or mobile?
- A network or 500 error on refresh currently logs the user out as a guest.
