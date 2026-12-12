# MedConnect — React Frontend

A responsive semester-project frontend based on the MedConnect SRS. It includes Patient, Doctor, and Administrator workspaces; doctor discovery; worldwide place search with selectable location results; medical record upload UI; appointments; consent controls; online consultation UI; and an AI health assistant integration point.

## Requirements
- Node.js 18+ (20+ recommended)
- npm
- Internet access for OpenStreetMap geocoding/tiles and Google Fonts

## Run locally
```bash
npm install
cp .env.example .env
npm run dev
```
Open the local URL printed by Vite (normally http://localhost:5173).

## Build
```bash
npm run build
npm run preview
```

## What's new in v1.2

### 1. Account creation with name, CNIC and email
- The **Create account** form now asks for **Full name, CNIC number, Email, Password** (plus phone, city and an optional WhatsApp number).
- The CNIC auto-formats while typing (`37301-1234567-1`), must be exactly 13 digits, and must be unique (a second account with the same CNIC is rejected).
- The CNIC is **masked** (`*****-*******-1`) on lists. Only the patient themselves and Administrators can reveal it inside a patient file. Doctors never see the full number.
- Your own CNIC is shown read-only on **My Profile**.

### 2. Online consultation
- Patients: **Online Consultation → New consultation** (or the *Consult online* button on any doctor card). Choose the doctor, the type (**Chat / Video call / WhatsApp checkup**), a preferred time and describe the problem.
- Each consultation has its own chat, status (Requested → Active → Completed / Cancelled) and details panel.
- Doctors: **Consultations** shows every request. They can **Accept / Decline**, chat, and **Mark as completed**.
- Chat messages are saved in the browser (localStorage). Real-time delivery between two different users, file attachments and live video need a backend (WebSocket/WebRTC), as before.

### 3. Patient data hub
- **Patient** → **My Health Data**: profile, CNIC (masked, with a show/hide eye), all medical records, appointments and consultations in one page, plus **Download data** (JSON).
- **Doctor / Administrator** → **Patient Data**: every registered patient with record, visit and consultation counts. **Open file** shows the complete patient file. Administrators can also search by CNIC.
- Patients now only see **their own** records and appointments (records and appointments are linked to the patient who created them).
- Exports never include passwords.

### 4. WhatsApp online checkup
- **WhatsApp** buttons appear on doctor cards, in *Find a Doctor*, in every consultation, and in patient files. They open `https://wa.me/<number>` with a pre-filled message.
- Choosing the **WhatsApp checkup** type when requesting a consultation opens WhatsApp right away.
- Booking an appointment also offers a *WhatsApp online checkup* type.
- The pre-filled message never contains the CNIC.
- **Important:** the demo doctors use the placeholder number `+92 300 0000000`. Replace `DEMO_WHATSAPP` / the `whatsapp` values in `src/App.jsx` with real numbers, or sign up a doctor account with a real WhatsApp number. Numbers like `0300 1234567`, `+92 300 1234567` and `3001234567` are all accepted.
- WhatsApp is a third-party app: those messages are **not** stored in MedConnect and are not covered by its privacy controls.

### Other changes
- `npm run build` now runs `vite build` (it previously ran the dev server). Use `npm run dev:host` to expose the dev server on your network.
- The demo buttons always open the built-in demo accounts, doctor initials ignore the "Dr." prefix, and the top bar no longer overflows on small phones.
- New demo patients (Amina Raza, Usman Khan) were added. Demo CNICs are fake (`37301-0000001-1` etc.).

### Security note (still a frontend demo)
Accounts, passwords, CNICs and records are stored in the browser's localStorage in plain text. This is fine for a semester demo, **not** for real patient data. A real system needs a backend with hashed passwords, encrypted CNIC storage, server-side consent checks and audit logs.

## Important project scope
This deliverable is the **frontend only**. It includes demo data so the screens can be explored before a backend exists. Authentication, persistence, actual file storage/downloads, live appointment availability, doctor credential review, real-time chat, and video calls require your FastAPI backend and supporting services. The role switch in the sidebar is a presentation/demo switch, not secure authorization.

## ChatGPT API integration (secure)
The AI chat UI calls:

`POST http://localhost:8000/api/ai/chat`

Request:
```json
{
  "messages": [
    { "role": "user", "content": "What does a CBC test measure?" }
  ]
}
```

Expected response:
```json
{ "reply": "A complete blood count ..." }
```

Implement that endpoint in FastAPI and call the OpenAI API **from the backend** using an environment variable such as `OPENAI_API_KEY`. Never expose the key in React, source files, browser storage, or a `VITE_` variable. Add authentication, rate limits, logging controls, and medical safety instructions server-side. AI output is informational and must not be represented as a diagnosis.

Set `VITE_API_BASE_URL` in `.env` to your backend URL. The frontend currently handles a missing AI endpoint gracefully and explains what needs configuring.

## Doctor directory API (optional connection)
`src/api.js` also contains a `searchDoctors()` helper for `GET /api/doctors?city=&specialization=&name=`. The current UI uses local sample doctors so the demo works without a backend. Connect the helper to your API when the backend is ready.

## Location search
- Place search uses OpenStreetMap Nominatim geocoding (public service; follow its usage policy and do not send rapid/high-volume requests).
- Choose a result to fill the location field and filter the doctor list by its city or area.
- The current-location button requires user permission and a secure context (HTTPS or localhost).

## Color themes
- Use the six circular palette controls in the top bar to switch the interface accent theme.

## SRS coverage represented in the frontend
- Patient: registration entry point/profile, medical report upload/list, health history view, doctor search/filter by specialty and city, appointment booking, record access/revocation, online consultation.
- Doctor: doctor workspace, patient list, consent reminder, patient records UI, diagnosis/consultation workflow entry points, schedule management.
- Administrator: doctor verification queue, account management, master data for cities/specializations/hospitals, activity overview.
- Non-functional UI considerations: responsive layouts, clear navigation, privacy messaging, role separation in presentation, and accessible form labels.

## Suggested next backend steps
1. Implement JWT/OAuth2 authentication and role-based authorization in FastAPI.
2. Implement doctors, appointments, users, medical records, consent grants, and audit-log endpoints.
3. Store uploaded files in controlled storage; validate MIME type/size and scan uploads.
4. Add WebSocket chat and WebRTC/approved video provider for consultations.
5. Add tests and verify that every patient record endpoint enforces consent server-side.
