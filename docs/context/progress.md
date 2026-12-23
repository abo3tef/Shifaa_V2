# Progress

## Done
- Landing page
- Auth UI + API (register, login, Google, verify email, forgot/reset password)
- ar/en with next-intl
- Doctor and patient dashboards: UI only, static data
- Refresh token in httpOnly cookie (route handlers), no tokens in localStorage, session bootstrap + status
- Dashboard routes protected by session and role (proxy optimistic check + AuthGuard)
- Shared dashboard shell (sidebar, header), working logout button, cross-role toggle removed, hardcoded dashboard colors replaced with tokens
- Doctor dashboard: real appointments (list, details, confirm/cancel) + notifications (unread count, mark read/all) + alert-status mutation via Swagger-confirmed endpoints; unschema'd sections marked pending

## Next, in order
1. Split `RegisterForm.tsx`
2. Finish wiring the doctor dashboard (`/doctors/me/patients`, `/alerts/my-patients`, `/visits/my`, `/online-visits/my`) once real JSON response samples are available

## Open questions
- Is the family portal web or mobile?
- A network or 500 error on refresh currently logs the user out as a guest.
