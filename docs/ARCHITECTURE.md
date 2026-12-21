# Ledgerly architecture

```mermaid
flowchart LR
  U[Analyst] --> UI[React + Vite UI]
  UI --> API[Express REST API]
  API --> AUTH[JWT + bcrypt + TOTP]
  API --> DB[(Prisma database)]
  API --> ETL[CSV validation and ETL]
  ETL --> DB
  DB --> RFM[RFM and risk analytics]
  DB --> ANOM[IQR anomaly candidates]
  DB --> C360[Customer 360 aggregates]
  RFM --> UI
  ANOM --> UI
  C360 --> UI
  API --> CSV[Tableau-ready CSV exports]
  API --> COPILOT[Built-in analytics assistant]
```

## Data isolation
Every customer, transaction and import record has an `ownerId`. Authenticated API handlers use the JWT subject as `ownerId` in all data reads and writes. Customer detail and transaction association checks also verify ownership. This is application-level isolation; add database-native row-level security when moving to PostgreSQL and conduct cross-tenant security tests before production.

## Authentication lifecycle
Registration hashes passwords with bcrypt. Login verifies the hash and issues an eight-hour JWT. When TOTP MFA is enabled, login requires a second authenticator code. Password-reset tokens are random, stored only as SHA-256 hashes, expire after 30 minutes, and can be used once. SMTP is optional for local development.
