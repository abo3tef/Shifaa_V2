# Progress

## Done
- Landing page
- Auth UI + API (register, login, Google, verify email, forgot/reset password)
- ar/en with next-intl
- Doctor and patient dashboards: UI only, static data
- Refresh token in httpOnly cookie (route handlers), no tokens in localStorage, session bootstrap + status

## Next, in order
1. Protect dashboard routes by session and role
2. Add logout to the dashboards (`useLogout` exists, unused)
3. Remove the patient tab from the doctor dashboard
4. Shared dashboard layout (sidebar, header) and cards; replace hardcoded colors with tokens
5. Split `RegisterForm.tsx`
6. Connect the doctor dashboard: patients, appointments, alerts

## Open questions
- Is the family portal web or mobile?
