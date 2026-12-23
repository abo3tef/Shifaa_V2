# Backend API map

Base: `https://artsoraback.tech/api/v1`. Swagger: `https://artsoraback.tech/docs`.
This map comes from the backend docs (status 6 Oct 2026). **Swagger wins**: confirm request and
response shapes there before writing types. Ignore the old "Backend Master Plan" where it differs.

| Area | Endpoints |
|---|---|
| Auth | register (`accountType`, `doctor{}`), verify-email, resend-verification, login, social/firebase, refresh, logout, forgot-password, reset-password |
| Me | GET/PATCH /users/me, GET/PATCH /doctors/me |
| Doctor search | GET /doctors?specialty=&q=&type=&page=, /doctors/:id, /doctors/specializations |
| Appointments | POST /appointments, GET /appointments/my, /appointments/:id, confirm, cancel |
| Clinical | POST /visits, close, diagnoses, tests, images; /treatment-plans, /prescriptions, /medicines |
| Patients | GET /doctors/me/patients |
| Alerts | GET /alerts/my-patients, /alerts/patients/:id, PATCH status |
| Family | /caregivers/*, GET /invitations/my, /consents/* |
| Privacy | GET/DELETE /me/care-team, GET /me/access-history |
| Other | /online-visits, /chats (+ Socket.IO), /notifications, /medical-documents, /analytics/* |

Not built yet (backend Phase 4): doctor availability, free slots, appointment reminders.
Time fields: appointments use `startTime` / `endTime` / `date`. Stored in UTC.
