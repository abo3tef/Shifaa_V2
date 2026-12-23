# Progress

## Done
- Landing page
- Auth UI + API (register, login, Google, verify email, forgot/reset password)
- ar/en with next-intl
- Doctor and patient dashboards: UI only, static data
- Refresh token in httpOnly cookie (route handlers), no tokens in localStorage, session bootstrap + status
- Dashboard routes protected by session and role (proxy optimistic check + AuthGuard)

## Next, in order
1. Add logout to the dashboards (`useLogout` exists, unused)
2. Remove the patient tab from the doctor dashboard
3. Shared dashboard layout (sidebar, header) and cards; replace hardcoded colors with tokens
4. Split `RegisterForm.tsx`
5. Connect the doctor dashboard: patients, appointments, alerts

## Open questions
- Is the family portal web or mobile?
- A network or 500 error on refresh currently logs the user out as a guest.
