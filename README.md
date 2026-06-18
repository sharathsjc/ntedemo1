# SmartHospital - Centralized Hospital Management Platform

SmartHospital is a production-grade healthcare application designed to digitize hospital operations, improve patient experience, and optimize resource scheduling through a microservices-based architecture and AI-driven insights.

## Project Structure

```text
├── backend/            # NestJS-based microservices (Clean Architecture)
├── frontend/           # Next.js-based frontend (Feature-based Architecture)
├── docs/               # Detailed system design and requirement analysis
├── k8s/                # Kubernetes deployment manifests
└── e2e/                # Playwright end-to-end tests
```

## Core Architecture

- **Microservices:** Decoupled services for Auth, Patients, Appointments, and Billing.
- **Clean Architecture:** Business logic is isolated from external frameworks.
- **Frontend Blueprint:** Modular, accessible, and high-performance UI using Tailwind CSS.
- **Database:** PostgreSQL for transactional data, MongoDB for unstructured EHR.
- **Security:** HIPAA-compliant practices, including RBAC, Audit Logging, and MFA.

## Quick Start

### Prerequisites
- Node.js 20+
- Docker & Kubernetes (optional for local dev)

### Development
1. **Backend:**
   ```bash
   cd backend
   npm install
   npm run dev
   ```
2. **Frontend:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

### Testing
- **Unit Tests:** `cd backend && npm test`
- **E2E Tests:** `npx playwright test`

## Documentation Index
- [Requirement Analysis](./docs/STEP_1_REQUIREMENT_ANALYSIS.md)
- [System Design](./docs/STEP_2_SYSTEM_DESIGN.md)
- [Technology Selection](./docs/STEP_3_TECH_SELECTION.md)
- [Database Design](./docs/STEP_4_DATABASE_DESIGN.md)
- [API Reference](./docs/API_REFERENCE.md)
- [Security Review](./docs/STEP_8_SECURITY.md)
- [Project Review](./docs/STEP_15_PROJECT_REVIEW.md)
