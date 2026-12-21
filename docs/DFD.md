# Ledgerly data-flow diagrams

## Context DFD
```mermaid
flowchart TD
  A[Analyst] -->|credentials and queries| L[Ledgerly Analytics System]
  A -->|CSV transaction file| L
  L -->|dashboard, segments and insights| A
  L -->|reset email when SMTP configured| E[Email provider]
  E -->|reset link| A
```

## Level 1 DFD
```mermaid
flowchart TD
  A[Analyst] --> P1[1. Authentication and profile]
  P1 <--> D1[(User and reset-token store)]
  A --> P2[2. Customer and transaction management]
  P2 <--> D2[(Customer and transaction store)]
  A --> P3[3. CSV import and validation]
  P3 --> D2
  P3 --> D3[(Import history)]
  D2 --> P4[4. Analytics and segmentation]
  P4 --> D4[Dashboard and insight outputs]
  D2 --> P5[5. Export and assistant]
  P5 --> A
```
