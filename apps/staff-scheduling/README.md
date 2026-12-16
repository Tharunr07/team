# Staff Scheduling & Workforce Management — Effelix Prototype

An **independent prototype** developed by Effelix AI Innovations. It is a
single-file web app (`index.html`) built with vanilla HTML, CSS and
JavaScript. All data is demo data stored in the browser's `localStorage`
(key: `effelix-staff-scheduling-v1`). There is no server, no accounts,
and no real employee data. **This is not a deployed or customer-used
product.**

## Run it

Open `index.html` in any modern browser, or serve the repository root
(e.g. `python -m http.server`) and visit `/apps/staff-scheduling/`.

## Implemented and verified in this prototype

- Weekly staff scheduling dashboard (manager grid, employees × Mon–Sun)
- Shift assignment per cell (Morning / Short / Afternoon / Night / Off)
  with automatic working-hours calculation per employee
- Availability management (manager toggles per employee/day; employee
  view edits their own). Assignments on unavailable days are flagged
- Shift cover requests: employees request cover from the employee view;
  managers pick a covering colleague and approve (shift is reassigned)
  or decline
- Shift trading: employees propose a trade with a colleague; managers
  approve (shifts are swapped) or decline
- Employee mobile dashboard (phone-width view: my shifts, hours,
  availability, cover/trade actions)
- Manager / employee role switching (demo view switch — no auth)
- Schedule publishing: Publish button flips status Draft → Published and
  writes to the notification log; later edits return it to Draft
- Notification log recorded in-page (no real push/SMS/email delivery)

## Not implemented

Tips management, authentication, accounts, a backend/database server,
real notifications, and multi-week rosters are **not** part of this
prototype. A production version would typically use a stack such as
React + TypeScript + Vite + Tailwind CSS on the front end and
Node.js/Express with SQLite (or similar) behind an API — that stack is
**proposed only** and is not what this prototype uses.

## State shape (localStorage)

```json
{
  "employees":    [{ "id": "...", "name": "...", "role": "Manager|Staff" }],
  "schedule":     { "<employeeId>": ["Morning", "..."] },
  "availability": { "<employeeId>": [1, 1, 0, 1, 1, 1, 1] },
  "requests":     [{ "id": "...", "type": "cover|trade", "fromId": "...",
                     "day": 0, "shift": "Morning", "coverId": "...",
                     "tradeWithId": "...", "tradeShift": "...",
                     "status": "pending|approved|declined" }],
  "published": false,
  "notifications": [{ "text": "...", "at": "ISO timestamp" }],
  "currentEmployeeId": "..."
}
```

Use "Reset demo data" in the app to reseed the demo workspace.
