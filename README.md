# Ledgerly — Banking Customer Analytics

<p align="center">
  <strong>A full-stack banking customer analytics workspace for exploring customer profiles, transaction behaviour, spending patterns and portfolio-level insights.</strong>
</p>

<p align="center">
  <a href="https://ledgerly-pi-kohl.vercel.app/">Live application</a> ·
  <a href="https://ledgerly-api-7k4w.onrender.com/api/health">API health</a> ·
  <a href="https://github.com/sujaldesign/LEDGERLY">Source code</a>
</p>

---

## Overview

**Ledgerly** is a multi-user analytics application built to help analysts manage customer and transaction datasets, understand financial activity, identify behavioural segments and review unusual transaction patterns.

Each account has an isolated workspace. Users can register and sign in, manage customer records, record or import transactions, inspect analytics and export data.

> **Project scope:** Ledgerly is an analytics and data-management application. It does not connect to real bank accounts, payment networks, payment rails or core banking systems. Anomaly flags and churn indicators are heuristic decision-support signals, not confirmed fraud findings or calibrated risk predictions.

## Screenshots

Add your own screenshots to `docs/screenshots/` using the filenames below. The slots are intentionally reserved so the README can be completed as the UI evolves.

| Screen | Screenshot slot |
|---|---|
| Application overview / dashboard | **Add screenshot:** `docs/screenshots/dashboard.png` |
| Sign in / registration | **Add screenshot:** `docs/screenshots/authentication.png` |
| Customer directory / Customer 360 | **Add screenshot:** `docs/screenshots/customers.png` |
| Transactions | **Add screenshot:** `docs/screenshots/transactions.png` |
| Customer segmentation | **Add screenshot:** `docs/screenshots/segments.png` |
| Insights / anomaly review | **Add screenshot:** `docs/screenshots/insights.png` |
| CSV data import | **Add screenshot:** `docs/screenshots/imports.png` |
| Profile / security settings | **Add screenshot:** `docs/screenshots/profile-security.png` |

To display a screenshot after adding it, use this Markdown pattern:

```md
![Ledgerly dashboard](docs/screenshots/dashboard.png)
```

---

## Features

### Workspace and authentication
- User registration, login and logout.
- Password hashing with bcrypt.
- Signed JWT access tokens with an eight-hour expiry.
- Authenticated profile retrieval and profile updates.
- Password change and password-reset token workflow.
- Optional email delivery for password reset using SMTP.
- Multi-factor authentication setup and verification using authenticator-based TOTP.

### Customer and transaction management
- Create, search, view and update customer records.
- Customer 360 view with associated transactions and summary metrics.
- Record and browse credit and debit transactions.
- Search transaction references, categories, types and channels.
- Enforce account ownership when accessing customer and transaction records.

### Analytics and data operations
- Dashboard KPIs for customers, transactions, credits and debits.
- Monthly cash-flow and spending-category visualisations.
- RFM-style customer segmentation using recency, frequency and monetary activity.
- Recency-based churn-risk indicators.
- High-value debit anomaly candidates using an interquartile-range (IQR) heuristic.
- CSV transaction import with row-level validation and import summaries.
- CSV export for customer and transaction datasets.
- Google Gemini-powered generative AI assistant with conversational context and secure function calling over account-scoped analytics.

---

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 18, Vite 6, JavaScript |
| Routing | React Router |
| Charts and visualisation | Recharts |
| Backend | Node.js, Express 4 |
| Database | PostgreSQL |
| ORM and schema | Prisma 6 |
| Validation | Zod |
| Authentication | JSON Web Tokens, bcrypt |
| Security middleware | Helmet, CORS, express-rate-limit |
| Multi-factor authentication | otplib, QRCode |
| Email | Nodemailer (optional SMTP configuration) |
| Frontend hosting | Vercel |
| Backend hosting | Render |
| Source control | Git and GitHub |

---

## Application Architecture

Ledgerly follows a client–server architecture. The React single-page application communicates with the Express REST API over HTTPS. The API validates requests, authenticates users, applies account ownership filters and accesses PostgreSQL through Prisma.

```mermaid
flowchart TB
    U[User / Analyst]
    subgraph Frontend["Frontend — Vercel"]
      UI[React + Vite SPA]
      ROUTER[React Router]
      CHARTS[Recharts visualisations]
      UI --> ROUTER
      UI --> CHARTS
    end
    subgraph Backend["Backend — Render"]
      API[Express REST API]
      SEC[Helmet · CORS · Rate limiting]
      AUTH[JWT authentication · bcrypt · TOTP]
      VALID[Zod request validation]
      ORM[Prisma ORM]
      API --> SEC
      API --> AUTH
      API --> VALID
      SEC --> ORM
      AUTH --> ORM
      VALID --> ORM
    end
    DB[(PostgreSQL)]
    MAIL[SMTP email provider — optional]
    U --> UI
    UI <-->|HTTPS / JSON| API
    ORM <-->|SQL| DB
    API -. password reset email .-> MAIL
```

### Main application modules

| Module | Responsibility |
|---|---|
| Authentication | Registration, login, JWT verification, profile and password flows, MFA |
| Dashboard | Account-level KPIs, cash flow, spending categories and recent activity |
| Customers | Customer directory, search, profile details and customer metrics |
| Transactions | Transaction creation, listing, filtering and customer association |
| Imports | CSV parsing, validation, transaction ingestion and import history |
| Segments | RFM-style scoring and recency-based risk grouping |
| Insights | Spending summaries and IQR-based anomaly candidates |
| Assistant | Google Gemini GenerateContent API, function calling and authenticated workspace analytics |
| Exports | Customer and transaction CSV downloads |

### Request lifecycle

1. The user interacts with the React application.
2. The frontend sends an HTTPS request to the backend API. Authenticated requests include a bearer token.
3. Express middleware applies security headers, CORS and rate limiting where configured.
4. Protected routes verify the JWT and obtain the authenticated user's ID.
5. Zod validates request payloads and query inputs.
6. Prisma performs database operations. User-owned records are queried using the authenticated owner ID.
7. The API returns JSON or CSV data to the frontend.
8. React updates the page and visualisations.

---

## Data Flow Diagrams (DFD)

### DFD — Level 0 (Context Diagram)

This diagram treats Ledgerly as one system and shows its interaction with the analyst, database and optional email service.

```mermaid
flowchart LR
    A[Analyst / User]
    S((Ledgerly Banking Customer Analytics))
    D[(PostgreSQL Database)]
    E[SMTP Email Service]
    A -->|Credentials, customer data, transactions, CSV, queries| S
    S -->|Dashboard, reports, records, exports, responses| A
    S <-->|Read / write account and analytics data| D
    S -->|Password reset email request| E
    E -->|Delivery result| S
```

### DFD — Level 1 (Process Decomposition)

The system is decomposed into its major processing activities and persistent data stores.

```mermaid
flowchart TB
    U[Analyst]
    P1((1.0 Authenticate User))
    P2((2.0 Manage Customers))
    P3((3.0 Manage Transactions))
    P4((4.0 Import CSV Data))
    P5((5.0 Generate Analytics))
    P6((6.0 Export Reports / Assistant))
    D1[(Users)]
    D2[(Customers)]
    D3[(Transactions)]
    D4[(Import Batches / Reset Tokens)]
    U -->|Sign up / sign in| P1
    P1 <-->|Account lookup / credentials| D1
    P1 -->|Authenticated session| U
    U -->|Customer details| P2
    P2 <-->|Customer records| D2
    U -->|Transaction details| P3
    P3 <-->|Transaction records| D3
    U -->|CSV file data| P4
    P4 -->|Validated customer records| D2
    P4 -->|Validated transaction records| D3
    P4 -->|Import summary| D4
    U -->|Analytics request| P5
    P5 -->|Read customer data| D2
    P5 -->|Read transaction data| D3
    P5 -->|Segments, KPIs, anomaly candidates| U
    U -->|Export / natural-language question| P6
    P6 -->|Read account-scoped records| D2
    P6 -->|Read account-scoped records| D3
    P6 -->|CSV download / summary response| U
```

### Core data entities

The Prisma schema defines the following main entities and relationships:

- **User** — account identity, password hash, role and MFA configuration.
- **BankCustomer** — customer profile owned by a user.
- **BankTransaction** — credit/debit activity owned by a user and optionally linked to a customer.
- **ImportBatch** — CSV import totals, status and validation-error summary.
- **PasswordResetToken** — hashed, time-limited password-reset token linked to a user.

A user can own multiple customers, transactions and import batches. A customer can have multiple transactions. A user can have multiple password-reset tokens.

---

## Repository Structure

```text
LEDGERLY/
├── client/
│   ├── src/
│   │   ├── App.jsx              # React routes, screens and API integration
│   │   ├── main.jsx             # Frontend entry point
│   │   └── styles.css           # Application styling
│   ├── index.html
│   ├── vite.config.js
│   └── vercel.json              # SPA route rewrite for Vercel
├── server/
│   ├── prisma/
│   │   ├── schema.prisma        # PostgreSQL data model
│   │   ├── migrations/          # Prisma migrations
│   │   └── seed.js               # Demo data
│   ├── src/
│   │   └── index.js             # Express API and middleware
│   └── package.json
├── docs/
│   ├── ARCHITECTURE.md
│   ├── DFD.md
│   └── screenshots/             # Add application screenshots here
├── tests/
│   └── analytics.test.js
├── .github/workflows/ci.yml
├── .env.example
├── package.json
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js 20 LTS or newer
- npm 10 or newer
- PostgreSQL database (local or hosted)
- Git

### 1. Clone the repository

```bash
git clone https://github.com/sujaldesign/LEDGERLY.git
cd LEDGERLY
npm install
```

### 2. Configure environment variables

Copy the example file into the backend workspace.

**Windows PowerShell**
```powershell
Copy-Item .env.example server/.env
```

**macOS / Linux**
```bash
cp .env.example server/.env
```

Edit `server/.env` and configure the values:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?schema=public"
JWT_SECRET="replace-with-a-cryptographically-random-secret-of-at-least-32-characters"
CLIENT_ORIGIN="http://localhost:5173"
PORT=4000

# Optional: configure these for real password-reset email delivery
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
SMTP_FROM="Ledgerly <no-reply@example.com>"
```

Generate a secure JWT secret locally; do not share it or commit it:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Replace the example `DATABASE_URL` with your PostgreSQL connection string. Keep all real credentials in environment variables and never commit `server/.env`.

### 3. Generate Prisma Client and prepare the database

```bash
npm run db:generate
npm run db:migrate
```

### 4. (Optional) Seed demo data

```bash
npm run db:seed
```

### 5. Start the application

```bash
npm run dev
```

Open the Vite URL shown in the terminal (normally **http://localhost:5173**). The API normally runs on **http://localhost:4000**.

> If PowerShell blocks the npm script, use `npm.cmd` instead of `npm`.

---

## Environment Variables

| Variable | Required | Description |
|---|---:|---|
| `DATABASE_URL` | Yes | PostgreSQL connection string used by Prisma |
| `JWT_SECRET` | Yes | Random secret used to sign and verify JWTs; minimum 32 characters |\n| `GEMINI_API_KEY` | For AI assistant | Google Gemini API key; keep it server-side only |\n| `GEMINI_MODEL` | No | Gemini model ID; defaults to `gemini-3.8-flash` |
| `CLIENT_ORIGIN` | Yes for deployment | Allowed frontend origin for CORS |
| `PORT` | No | API port; defaults to 4000 locally |
| `SMTP_HOST` | No | SMTP server hostname for password-reset email |
| `SMTP_PORT` | No | SMTP server port; defaults to 587 |
| `SMTP_USER` | No | SMTP username |
| `SMTP_PASS` | No | SMTP password |
| `SMTP_FROM` | No | Sender identity for password-reset email |
| `VITE_API_URL` | Frontend deployment | Backend base URL injected into the Vite build |

---

## Deployment

The current hosted deployment uses:

| Component | Provider | Configuration |
|---|---|---|
| Frontend | Vercel | Project root: `client`; build output: `dist` |
| Backend API | Render | Node.js service running the server workspace |
| Database | Render PostgreSQL | Connection supplied through `DATABASE_URL` |

### Frontend — Vercel

Configure the project with:
- Root directory: `client`
- Framework preset: Vite
- Build command: `npm run build` (or the configured workspace-aware build command)
- Output directory: `dist`
- Environment variable: `VITE_API_URL=https://ledgerly-api-7k4w.onrender.com`

The `client/vercel.json` rewrite supports client-side routes such as `/login` and `/signup`.

### Backend — Render

Configure the Node service to install dependencies from the repository and start the backend with the server workspace start command. Set the following environment variables in Render:
- `DATABASE_URL` — Render PostgreSQL internal or external connection string, as appropriate for the service.
- `JWT_SECRET` — strong random secret generated locally.
- `CLIENT_ORIGIN` — the exact deployed frontend origin.
- `GEMINI_API_KEY` — Gemini API key from Google AI Studio; keep it server-side only.
- `GEMINI_MODEL` — optional Gemini model override (defaults to `gemini-3.8-flash`).
- `NODE_ENV=production` — production runtime mode.

## DASHBOARD

<img width="1898" height="910" alt="Screenshot 2026-12-23 154449" src="https://github.com/user-attachments/assets/f492a36e-9272-4d26-bd71-1afb6a34f511" />

## TRANSACTIONS

<img width="1895" height="925" alt="Screenshot 2026-12-23 154537" src="https://github.com/user-attachments/assets/cf1b9359-8363-4a2d-bdb9-f6bce4c2404e" />

## INSIGHT

<img width="1907" height="912" alt="Screenshot 2026-12-23 154549" src="https://github.com/user-attachments/assets/b32fd737-9b9c-4d51-b851-57dfd2fb99cd" />

### Health check

The backend exposes:

```http
GET /api/health
```

Expected response:

```json
{
  "ok": true,
  "service": "ledgerly-api"
}
```

---

## Testing

Run the backend test suite from the repository root:

```bash
npm test
```

Build the frontend:

```bash
npm run build
```

The repository also contains a GitHub Actions workflow under `.github/workflows/ci.yml`.

---

## Security and Data Handling

- Passwords are stored as bcrypt hashes, not plaintext.
- JWTs are required for protected API routes.
- The API uses Helmet, CORS configuration and rate limiting on authentication routes.
- Request payloads are validated with Zod.
- Database reads and writes for customer and transaction data are scoped to the authenticated user's ID.
- Password-reset tokens are stored as hashes and have an expiry.
- Do not commit environment files, database credentials, JWT secrets or SMTP credentials.
- Use HTTPS and managed database backups in hosted environments.
- Treat demo data as sample data. Do not upload real customer banking or personally identifiable information unless the deployment has been reviewed and approved for that use.

**Before production use with real financial or personal data:** complete an independent security review, verify account isolation with separate test accounts, configure backups and monitoring, review MFA recovery and session lifecycle, and establish applicable privacy and compliance controls. This project is not certified for regulated banking workloads.

---

## Known Scope and Limitations

- No live bank-account aggregation or payment execution.
- Segmentation and churn-risk labels are rule-based RFM/recency heuristics.
- Anomaly detection identifies records for review; it does not prove fraud.
- The assistant uses Gemini function calling with a bounded set of read-only analytics tools. It is not a foundation model trained specifically on banking data, and its responses still require validation before consequential decisions.
- Password-reset email delivery requires SMTP configuration.
- Production readiness depends on deployment configuration, security testing, monitoring and operational controls beyond a successful build.

---

## Useful Links

- **Live application:** https://ledgerly-pi-kohl.vercel.app/
- **Backend health:** https://ledgerly-api-7k4w.onrender.com/api/health
- **GitHub repository:** https://github.com/sujaldesign/LEDGERLY
- **Architecture notes:** [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- **DFD notes:** [docs/DFD.md](docs/DFD.md)

## License

No license has been specified yet. All rights are reserved unless a license is added to this repository.
