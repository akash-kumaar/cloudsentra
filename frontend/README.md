# CloudSentra frontend

Phase 1 interactive FinOps prototype. **All AWS accounts, findings, metrics, billing values, execution history, and estimated savings are illustrative.** There is no AWS connection, credential storage, backend, real discovery, or remediation execution.

## Run locally

Requires Node.js 22.12+ (developed with Node 24) and npm.

```powershell
cd C:\Users\akash\Desktop\cloudsentra\cloudsentra\frontend
npm ci
npm run dev
```

Open the Local URL printed by Vite, normally http://127.0.0.1:5173.

```powershell
npm run typecheck
npm test
npm run build
npm run preview
```

The build emits `dist/`. A future static host must fall back to `index.html` for React Router paths. No deployment configuration or infrastructure has been added.

## Pages and behavior

- **Overview:** spend metrics, Recharts expenditure and service charts, utilization, discovery activity, recommendation links, simulated refresh, downloadable CSV demo report.
- **Resource Inventory:** search by ID/name/tag, type and status filters, global region filter, cost sorting, resource detail dialog.
- **Cost Analytics:** daily date-range selection, labeled tooltips and legends, full-month service and regional comparisons. Charts are account-wide; the selected range affects the daily chart only.
- **Recommendations:** search, severity/type/status/region filters, savings sort, deep-linked evidence detail dialogs.
- **Remediation Center:** pending/approved/rejected/completed/failed tabs, dry-run previews, impact review, explicit checkbox and confirmation before approval or rejection.
- **Audit History:** session decisions and dry runs, search, action/region filters, timestamp sorting, before/after states.
- **System Health:** simulated service health, discovery history, queues, failed jobs, recent events.
- **Settings:** session-local region/schedule/tag preferences, notification preferences, compact table toggle. Preferences do not invoke real services; fixed production protection remains enforced.

Shared shell includes desktop collapse, mobile drawer, Ctrl/Cmd+K global search, region selection, notifications, profile menu, and help. Accessible Radix dialogs provide focus trapping, keyboard dismissal, titles, and descriptions. No external fonts or media requests are required.

## Architecture

`src/types/` defines resource, recommendation, audit, and preference contracts. `src/data/mock/` holds fixtures. `src/services/mockApi.ts` provides the async loading boundary and a pure decision transition. `src/hooks/useDemo.tsx` owns session state. `src/components/` contains layout, charts, reusable presentation, and locally owned shadcn-style Button/Dialog primitives (Radix, CVA, clsx, tailwind-merge). `components.json` records the UI configuration. Pages are routed through `src/App.tsx`; `src/index.css` supplies the shared dark design system and responsive layouts with Tailwind v4 available.

The default dataset has eight resources and five findings across three regions. Global region filtering scopes resource-based lists, findings, remediation, audit, and overview opportunity counts. Billing charts and platform health remain account-wide; they are labeled as such. Date selectors filter chart points, while monthly summary figures remain the full November fixture. Daily charts are sampled daily values, not a complete billing ledger.

## Safety and future integration

**Detect first. Recommend second. Remediate only after explicit approval.** Approval changes status from Pending to Approved and adds a simulated audit event; it never marks an operation Completed or calls AWS. Protected production resources cannot be approved. Rejection is also confirmed. Completed/Failed tabs intentionally begin empty because this prototype has no executor. State resets on reload. Tests exercise protected-resource enforcement, valid transitions, audit generation, immutable inputs, and fixture isolation.

To integrate the Python/Boto3 backend, replace the adapter with typed REST calls and explicit loading/error handling. The backend must independently authenticate users, enforce resource protection, validate evidence freshness and permissions, store immutable audit events, and implement separately authorized execution. UI approval is not sufficient authorization for a cloud operation. No API endpoints have been invented in this phase.

React, TypeScript, Vite, Tailwind CSS, Radix/shadcn-style UI primitives, Lucide React, Recharts, and React Router are the runtime stack. Exact installed versions are captured in `package-lock.json`.
