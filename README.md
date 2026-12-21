<<<<<<< HEAD
# Ledgerly — Banking Customer Analytics (Phases 1–5)

A full-stack customer analytics workspace with a React/Vite frontend, Express API, Prisma database, account authentication, customer and transaction management, CSV ingestion, RFM segmentation, anomaly review, Customer 360, and an analytics assistant.

## Features by phase

- **Phase 1 — Foundation:** responsive dashboard, customer directory, transaction ledger, KPI cards, monthly cash-flow and category-spend charts.
- **Phase 2 — Data engineering:** CSV ingestion, row validation, duplicate detection, customer matching/creation, ETL import history, export endpoints.
- **Phase 3 — Behavioral/ML insights:** RFM quintile scoring, K-Means-style clustering was part of the earlier Base44 prototype; this standalone edition exposes RFM segments and recency-based risk, plus IQR high-value anomaly candidates. The churn score is a heuristic, not a trained probability. Anomaly candidates are not confirmed fraud.
- **Phase 4 — Advanced analytics:** Customer 360 detail API, customer-level aggregates, built-in conversational analytics assistant, predictive/behavioral insights, Tableau-ready customer and transaction CSV exports.
- **Phase 5 — Security:** registration, login, JWT sessions, profile editing, password change, one-time password reset links, TOTP authenticator MFA, protected API routes, per-user ownership filters and database relations.

=======
# Ledgerly — Banking Customer Analytics

A full-stack customer analytics workspace with a React/Vite frontend, Express API, Prisma database, account authentication, customer and transaction management, CSV ingestion, RFM segmentation, anomaly review, Customer 360, and an analytics assistant.

>>>>>>> 10ed9ed8f1fff66826835cd342d05483f69c0614
## Requirements

- Node.js 20 LTS or newer
- npm 10+
- Windows, macOS or Linux

## Quick start (Windows PowerShell)

```powershell
# From the project root
Copy-Item .env.example server/.env
npm install
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev
```

Open http://localhost:5173

If PowerShell blocks `npm.ps1`, use `npm.cmd` in place of `npm`:
```powershell
npm.cmd install
npm.cmd run db:generate
npm.cmd run db:migrate
npm.cmd run db:seed
npm.cmd run dev
```

## Demo account

- Email: `demo@ledgerly.app`
- Password: `Ledgerly@123`

You can also register a separate user. Each user sees only their own customers, transactions, imports, analytics and exports.

## CSV import format

Required headers: `transaction_ref`, `amount`, `type` (`CREDIT` or `DEBIT`), and `date` or `transaction_at`.

Optional headers: `customer_code`, `customer_name`, `category`, `channel`, `status`, `city`, `description`, `account_type`.

A valid example:
```csv
transaction_ref,customer_code,customer_name,amount,type,category,channel,date,city
TX-1001,CUS-2001,Neha Patil,2450,DEBIT,Groceries,UPI,2026-12-01,Pune
TX-1002,CUS-2001,Neha Patil,45000,CREDIT,Salary,NET_BANKING,2026-12-02,Pune
```

## Password recovery email

Without SMTP settings, the API prints a development reset URL in the server terminal. For real email delivery, fill in `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `SMTP_FROM` in `server/.env`. The forgot-password endpoint intentionally returns a generic message whether or not an email exists.

## MFA

Open **My profile → Multi-factor authentication**, scan the QR code using an authenticator app, and enter the current 6-digit code to enable MFA. The login form will request a code after password verification.

## Security notes before public deployment

- Replace `JWT_SECRET` with a long random secret and never commit `server/.env`.
- Use HTTPS, a managed PostgreSQL database, secure deployment secrets, database backups and monitoring.
- The included SQLite database is for quick local development. For PostgreSQL, change the Prisma datasource provider to `postgresql`, set `DATABASE_URL` to your PostgreSQL connection string, then run `npm run db:generate` and `npm run db:migrate`.
- Add CSRF-aware secure cookie sessions, audit logging, stronger MFA recovery flows, email verification, and a formal security review before production.
- This is an analytics project using seeded/supplied datasets. It does not connect to real bank accounts, payment rails or core banking systems.
- The built-in assistant uses deterministic database summaries. It is not an external LLM integration unless you add one.

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start API and frontend |
| `npm run build` | Build frontend |
| `npm run db:generate` | Generate Prisma client |
| `npm run db:migrate` | Create/update local database |
| `npm run db:seed` | Seed demo user, 36 customers and 150 transactions |
| `npm test` | Run API helper tests |

## Project structure

```text
client/                 React + Vite frontend
  src/App.jsx           Pages, routes, auth and UI
  src/styles.css        Responsive dark analytics UI
server/
  prisma/schema.prisma  Database schema
  prisma/seed.js        Demo dataset
  src/index.js          Express API, auth, analytics, imports and exports
docs/                   Architecture and DFD
.github/workflows/      CI workflow
```
