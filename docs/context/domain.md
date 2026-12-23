# Domain

Journey: triage → booking → visit → prescription → dose reminders → vitals → alert → emergency.

## Roles
| Role | Surface | Does |
|---|---|---|
| PATIENT | Flutter (web has a mock dashboard) | records, triage, booking, vitals, meds, SOS, chat |
| DOCTOR | Web | appointments, visits, diagnoses, prescriptions, alerts |
| CAREGIVER | Family portal (platform not confirmed) | follow a linked patient; joins only by patient invitation |
| ADMIN | Web | hospitals, departments, suspend doctors, analytics, first-aid content |
| HOSPITAL_ADMIN | deferred | hospital dashboard moved to GP2; do not build it |

## Data
- `User` = account (email, role, status, phone, age). Names live on role profiles; user payloads carry `fullName`.
- Appointment → Visit → Diagnosis / Assessment / MedicalTest / MedicalImage.
- TreatmentPlan → Prescription → PrescriptionItem → MedicineTracking (one row per dose).
- VitalSign, Device → DeviceReading, Alert, EmergencyEvent, Chat → Message, Consent, AuditLog.

## Business rules
- Every visit needs an appointment (`appointmentId` required).
- Every prescription needs an ACTIVE treatment plan (`treatmentPlanId`).
- A doctor reaches a patient's data only through an active care relationship; the patient can revoke it. Expect 403.
- Max 2 active caregivers per patient.
- Hospital and department are optional for a doctor.

## Statuses
- Appointment: PENDING, CONFIRMED, COMPLETED, CANCELLED, NO_SHOW
- Visit: OPEN, CLOSED, FOLLOW_UP_REQUIRED
- Alert: NEW, ACKNOWLEDGED, RESOLVED, DISMISSED
- Emergency: ACTIVE, ACKNOWLEDGED, RESOLVED, FALSE_ALARM
- Dose: SCHEDULED, TAKEN, SKIPPED, MISSED
- Online visit: SCHEDULED, ACTIVE, COMPLETED, CANCELLED
- Risk: LOW, MODERATE, HIGH, CRITICAL
