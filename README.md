<div align="center">
  <img src="https://raw.githubusercontent.com/haroondhanyal/Leave-Planner-PRO/main/web/public/leaveplanner-logo.svg" alt="Leave Planner Pro — leave and people operations" width="560" />
  <p><strong>Leave, people, and team availability — together in one workspace.</strong></p>
  <p><a href="https://github.com/haroondhanyal/Leave-Planner-PRO/tree/main">Main</a> · <a href="https://github.com/haroondhanyal/Leave-Planner-PRO/tree/web">Web</a> · <a href="https://github.com/haroondhanyal/Leave-Planner-PRO/tree/mobile">Mobile</a> · <a href="https://github.com/haroondhanyal/Leave-Planner-PRO/tree/backend">Backend</a></p>
</div>

[Project repository](https://github.com/haroondhanyal/Leave-Planner-PRO) · [Local web app](http://localhost:5173) · **Live deployment:** _URL pending deployment._

Leave Planner Pro is being delivered in three phases. This repository keeps one shared API/backend and independent web and mobile clients. The project is designed around the supplied leave calendar and request screen references, with a clean enterprise workspace, readable leave status colors, and a simple path through employee leave requests.

## Project phases

| Phase | Scope | Status |
| --- | --- | --- |
| **1 — Backend foundation** | Shared API, persistent local data store, validation, leave request and approval routes, and separate module folders for each screen area. | Implemented |
| **2 — Web application** | Dedicated responsive module screens, professional brand artwork, startup splash, dashboard, leave workflows, calendar, admin screens, reports, and shared API integration with offline cache fallback. | Implemented |
| **3 — Mobile application** | Independent Expo app with leave dashboard, request form, team calendar, request history, profile, offline cache, and shared API connection. | Implemented |

## Repository layout

```text
Leave-Planner-PRO/
├── backend/                 # Shared API used by both clients
│   └── src/
│       ├── modules/          # One folder per app screen/domain
│       └── shared/           # Store, common CRUD routes, shared types
├── web/                     # React + TypeScript web application
├── mobile/                  # Expo + React Native mobile application
├── package.json             # Root workspace commands
└── README.md                # Single project README (kept at root)
```

### Git branch plan

The repository has four branches:

- [`main`](https://github.com/haroondhanyal/Leave-Planner-PRO/tree/main) keeps the integrated workspace with all three folders.
- [`backend`](https://github.com/haroondhanyal/Leave-Planner-PRO/tree/backend) keeps the backend project folder.
- [`web`](https://github.com/haroondhanyal/Leave-Planner-PRO/tree/web) keeps the web project folder.
- [`mobile`](https://github.com/haroondhanyal/Leave-Planner-PRO/tree/mobile) keeps the mobile project folder.

Each branch keeps this same root README. The three app branches contain only their app folder, so their changes stay separate while `main` remains the integrated project view.

## Phase 2: web application screens

The web workspace now has dedicated navigation screens for:

- Overview dashboard, My leave, Apply for leave, My calendar, Leave requests, and Approvals.
- Employee directory, Employee profile, Team availability, Leave balances, Public holidays, and Leave policies.
- Reports, Notifications, Audit logs, User management, Organization settings, Backup & restore, and Help & documentation.

The left navigation follows the supplied enterprise calendar reference. The custom `web/public/leaveplanner-logo.svg` is used in the sidebar, sign-in screens, splash, and organization screen; a separate high-contrast square `web/public/leaveplanner-icon.svg` keeps the browser tab and Apple touch icon readable at small sizes; the startup splash displays the same large logo with an animated loading indicator. The sidebar logo links to the project repository. Run the web app locally at `http://localhost:5173`.

### Web screen tour

#### Product screenshots

![Leave Planner Pro sign-in page](web/public/screenshots/sign-in.png)

*Branded access page captured from the running web app.*

| Workspace overview | Employee self-service |
| --- | --- |
| ![Overview dashboard](web/public/screenshots/overview.png) | ![Employee leave panel](web/public/screenshots/employee.png) |

| People directory | Reports and insights |
| --- | --- |
| ![People module](web/public/screenshots/people.png) | ![Insights module](web/public/screenshots/insights.png) |

| Administration and access |
| --- |
| ![Administration module](web/public/screenshots/admin.png) |

These are screenshots of the running desktop web app. The pages share the same leave records and employee demo data described below. The interface also has responsive layouts for tablet and mobile widths; screenshot captures above use a desktop viewport.

| Area | Screens and main content |
| --- | --- |
| Access | Branded sign-in with HR/employee access choice, account request, forgot-password guidance, show/hide password, demo account tips, and validation feedback. |
| Workspace | Overview metrics, approved leave charts, category breakdown, recent requests, and a navigable monthly availability calendar. |
| Employee self-service | My leave balance and history, request form with working-day preview, personal calendar, and employee profile. |
| People | Employee directory and editor, team availability filters, organization holidays, and leave balances with HR adjustments. |
| Insights | Leave reports and export, request notifications, and audit activity. |
| Administration | Role assignment, workspace settings, leave policy editor, and complete workspace backup/restore. |
| Preferences | Account profile, password controls, 10 interface color modes, 6 visual models, and 20 accent colors. |

Layouts adapt the sidebar, cards, forms, tables, calendars, and dialogs for narrow screens. Wide data tables scroll horizontally on small viewports; card-based modules stack into one column. Open `http://localhost:5173` after starting the web dev server to inspect screens at desktop and mobile widths.

When the API is running, the web client loads and saves employees, leave requests, approvals, holidays, leave policies, balances, roles, organization settings, notifications, and audit events through that shared service. If the API is unavailable, the demo opens with its local browser cache and labels that mode in the header.

### Demo workspace data

The local demo starts with nine employees across Design, Engineering, Finance, People & Culture, Marketing, Operations, and Sales. It includes 13 leave records with approved, pending, and rejected decisions spread through the current year, plus example holidays for New Year's Day and Pakistan Day. The six starting leave policies are Annual, Sick, Unpaid, Special, Parental, and Compensatory Off.

The module screens use that same dataset: the overview charts summarize approved leave days, request lists show their real statuses, team availability and calendars use the leave dates, leave balances subtract approved days, reports group activity by department, and notification/audit views use the request history as demo activity. Employee profiles, role assignment, and account login are linked to the same employee records. New local demo records were added without replacing existing request decisions.

The dashboard month arrows navigate the calendar, chart controls switch between year and quarter, and the category control switches between approved day totals and request counts. Leave request forms preview working days using the configured work week and public holidays. HR can add/remove custom holidays, update policy allowances, manage balances, and assign user roles. The workspace backup now exports and restores employees, leave history, roles, holidays, policies, and organization preferences together; account passwords are left out of backup files.

Use `sofia.chen@northstar.studio` with password `leavepro` for the HR demo, or `arjun@company.com` with `leavepro` for the employee demo. HR can assign another role from **User management**. Newly added employee accounts start with the demo password `leavepro`; each account can update it from **Account & preferences → Security**.

## Phase 3: mobile application

The Expo app is a separate client for the same API and has five mobile-first tabs:

- **Home:** leave balance, pending requests, current team absences, and quick navigation.
- **Calendar:** month navigation, date selection, and leave events.
- **Apply:** leave category, date range, working-day preview, full/half day, first/second half, emergency flag, reason, and away contact.
- **Requests:** search and status filters with request details.
- **Profile:** employee details, leave totals, connection state, and help.

The mobile startup screen shows the Leave Planner Pro brand while employee and leave data load. The client caches its last synced employee and leave data with AsyncStorage and uses that cache when the API is offline. A physical phone must use a computer/LAN address for the API instead of `localhost`.

## Phase 1: shared backend

The backend is one API service for both clients. Each screen area has a dedicated module directory with its own route file. Shared persistence and common CRUD handling live in `backend/src/shared/` to keep the module code small and consistent.

| Screen/module | API base path | Purpose |
| --- | --- | --- |
| Dashboard | `/api/dashboard` | Employee, request, approval, and approved-day totals. |
| Employee directory | `/api/employees` | Create, list, edit, and delete employee records. |
| Leave requests | `/api/leave-requests` | Request CRUD, date validation, weekday/holiday day count, and overlap prevention. |
| Approvals | `/api/approvals` | List pending requests and approve, reject, or request changes with a comment. |
| Calendar | `/api/calendar` | Combined leave and holiday events with optional `from` and `to` query dates. |
| Leave balances | `/api/balances` | Balance records and per-employee balance lookup. |
| Leave types/policies | `/api/leave-types` | Configurable leave category records. |
| Public holidays | `/api/holidays` | Holiday records used by leave day calculation. |
| Reports | `/api/reports` | Organization and department summary data. |
| Notifications | `/api/notifications` | Notification record CRUD. |
| Audit logs | `/api/audit` | List activity records generated by changes. |
| User management | `/api/users` | Demo user and role records. |
| Organization settings | `/api/settings` | Organization configuration records. |
| Health | `/api/health` | Simple service health response. |

### API examples

Create a pending leave request. The service checks the date range, rejects overlap with a non-rejected request for the same employee, excludes weekends and configured holidays, and stores the calculated working day count.

```http
POST /api/leave-requests/submit
Content-Type: application/json

{
  "employeeId": "EMP-001",
  "type": "Annual leave",
  "start": "2027-01-11",
  "end": "2027-01-13",
  "reason": "Family trip"
}
```

Review a request:

```http
POST /api/approvals/REQUEST_ID/action
Content-Type: application/json

{ "action": "Approved", "comment": "Coverage confirmed" }
```

Common collection endpoints use `GET /`, `GET /:id`, `POST /`, `PATCH /:id`, and `DELETE /:id` under their module base path. Create, update, and delete operations append an audit record.

## Local development

Requirements: Node.js 20+ and npm.

Install workspace dependencies once:

```sh
npm install
```

Run the shared backend:

```sh
npm run dev:backend
```

Run the web app in another terminal:

```sh
npm run dev
```

The API listens on `http://localhost:4000`; the web app listens on `http://localhost:5173`. Check the API at `http://localhost:4000/api/health`.

On an isolated app branch, install dependencies with `npm install` and run `npm run dev` from the repository root. That branch's root script starts its one app: the API on `backend`, Vite on `web`, or Expo on `mobile`.

Run the separate mobile client:

```sh
npm run dev:mobile
```

Start `npm run dev:backend` in another terminal first for shared API sync. Expo displays a QR code for opening the app in Expo Go, and its terminal shortcuts start iOS or Android simulators. Use `npm run android --workspace mobile` or `npm run ios --workspace mobile` when the matching simulator is installed.

For a physical phone, set `EXPO_PUBLIC_API_URL` to an API host reachable from that phone. `localhost` on a phone points to the phone itself.

## Environment files

Copy the matching `.env.example` file to a local env file when setting up a deployment. Never commit production secrets.

| File | Variables |
| --- | --- |
| `backend/.env.example` | `PORT`, optional `DATA_FILE` for the JSON store location. |
| `web/.env.example` | `VITE_API_URL`, the shared backend URL (defaults to `http://localhost:4000`). |
| `mobile/.env.example` | `EXPO_PUBLIC_API_URL`, for the shared API host. |

## Web branding and app URL

The web header should use the Leave Planner Pro identity and a professional logo mark. The logo can link to the [project repository](https://github.com/haroondhanyal/Leave-Planner-PRO). Once the web app is deployed, replace the live app line at the top of this README with the real public deployment URL. No live URL is claimed before deployment.

## Data and security notes

Phase 1 stores API data in `backend/data/leave-planner.json` by default and creates the file when the API first saves a record. This lightweight store is intended for local development and the initial workflow phase. Before a multi-user production launch, replace it with a database such as PostgreSQL/Supabase, add authentication, enforce role permissions on the server, configure backups, and set an explicit allowed-origin list. The current role and actor fields are demonstration values, not production security.

The web app caches its last workspace snapshot in browser `localStorage` for offline access. With the backend running, API records are the shared source for leave, employee, policy, holiday, user-role, settings, notification, and audit changes. Backup and restore currently operate on the browser snapshot. The mobile app caches employee and leave data with AsyncStorage and syncs request submissions through the same API when online.

## Deployment outline

- Deploy `web/` as a Vite single-page app on Vercel or Netlify after Phase 2 API integration. Add a rewrite to serve `index.html` for app routes.
- Deploy `backend/` as a Node service and configure `PORT`, `DATA_FILE`, and CORS for the deployed clients. Use a managed database for production rather than a local JSON file.
- Build `mobile/` through Expo/EAS after Phase 3 and point `EXPO_PUBLIC_API_URL` to the deployed backend.

## Current limitations

- Phase 1 focuses on the backend module structure and core endpoints.
- The backend currently has no real login, role enforcement, email delivery, attachment upload, or multi-level approval configuration.
- The current mobile folder is a separate starter client; its live API connection is Phase 3.
- The live web app URL will be added after deployment.
