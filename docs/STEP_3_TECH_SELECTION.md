# Step 3: Technology Selection - SmartHospital

## 1. Frontend
- **Framework:** **Next.js (React)**
    - *Why:* SSR for SEO (public hospital info), Static Site Generation for speed, and API routes for small utility functions.
    - *Tradeoff:* Higher learning curve than plain React.
- **State Management:** **TanStack Query (Server State)** + **Zustand (UI State)**
    - *Why:* Efficient caching of medical records and simple management of UI modals/themes.
- **Styling:** **Tailwind CSS + Shadcn UI**
    - *Why:* Rapid development of accessible, hospital-grade UI components.

## 2. Backend
- **Primary Language:** **TypeScript (Node.js)** for I/O intensive services (Patient, Appt).
- **Secondary Language:** **Python (FastAPI)** for AI/ML services (Disease prediction, optimization).
    - *Why:* Python has the best ecosystem for AI (Scikit-learn, PyTorch). Node.js is excellent for real-time APIs.
- **Framework:** **NestJS** (for Node.js services)
    - *Why:* Enforces modular architecture, great for enterprise-grade scalability.

## 3. Database & Storage
- **SQL:** **PostgreSQL**
    - *Why:* Acid compliance for billing and appointments.
- **NoSQL:** **MongoDB**
    - *Why:* Flexibility for varying EHR structures across different medical specialties.
- **Cache:** **Redis**
    - *Why:* Real-time queue management and session storage.
- **Object Storage:** **AWS S3 / Google Cloud Storage**
    - *Why:* Durable, encrypted storage for medical images (DICOM files).

## 4. Infrastructure & DevOps
- **Containerization:** **Docker + Kubernetes (EKS/GKE)**
    - *Why:* Standard for orchestrating microservices and handling auto-scaling.
- **CI/CD:** **GitHub Actions**
    - *Why:* Seamless integration with the codebase.
- **API Gateway:** **Kong** or **AWS API Gateway**
    - *Why:* Robust authentication, rate limiting, and request transformation.
- **Message Queue:** **RabbitMQ** (for MVP) or **Kafka** (for high-scale production)
    - *Why:* Decoupling services for async workflows like notifications.

## 5. Security & Compliance
- **Auth:** **Keycloak** (Self-hosted) or **Auth0/AWS Cognito** (Managed)
    - *Why:* Built-in support for OIDC, MFA, and social logins.
- **Encryption:** **AES-256** for data at rest, **TLS 1.3** for data in transit.
- **Vault:** **HashiCorp Vault** or **AWS Secrets Manager**
    - *Why:* Secure management of API keys and DB credentials.

## 6. Testing & Monitoring
- **Testing:** **Vitest** (Unit/Integration), **Playwright** (E2E).
- **Monitoring:** **Prometheus + Grafana**.
- **Logging:** **ELK Stack** (Elasticsearch, Logstash, Kibana).
- **Documentation:** **Swagger/OpenAPI** for APIs, **Storybook** for UI components.

## Summary Table

| Category | Technology | Reason |
| :--- | :--- | :--- |
| **Language** | TypeScript / Python | Type safety and AI ecosystem |
| **Frontend** | Next.js | Performance and DX |
| **API** | NestJS / FastAPI | Structure and Speed |
| **Database** | Postgres / Mongo | Relational + Document flexibility |
| **DevOps** | K8s / Docker | Scalability and Portability |
| **Compliance** | Keycloak / Vault | Security first |
