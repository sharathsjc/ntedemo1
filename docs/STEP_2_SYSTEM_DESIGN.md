# Step 2: System Design - SmartHospital

## 1. High-Level Architecture

We will adopt a **Microservices Architecture** to ensure scalability, fault tolerance, and independent deployability of core hospital functions.

```mermaid
graph TD
    User((Users: Patient, Doctor, Staff)) -->|HTTPS/WSS| CF[CloudFront CDN]
    CF --> LB[Load Balancer]
    LB --> AGW[API Gateway / Ingress]

    subgraph "Service Layer"
        AGW --> AuthS[Auth Service]
        AGW --> PatientS[Patient Service]
        AGW --> ApptS[Appointment Service]
        AGW --> EHRS[EHR Service]
        AGW --> BillS[Billing Service]
        AGW --> AIS[AI Analytics Service]
    end

    subgraph "Data Layer"
        AuthS --> AuthDB[(PostgreSQL)]
        PatientS --> PatDB[(PostgreSQL)]
        ApptS --> ApptDB[(PostgreSQL + Redis)]
        EHRS --> EHRDB[(MongoDB - Document Store)]
        BillS --> BillDB[(PostgreSQL)]
        AIS --> AIDB[(Vector DB / S3)]
    end

    subgraph "Async Layer"
        EHRS -.-> EB[Event Bus: Kafka/RabbitMQ]
        ApptS -.-> EB
        EB -.-> NotifS[Notification Service]
        EB -.-> AuditS[Audit Log Service]
    end

    NotifS --> Mailer[SendGrid/Twilio]
    EHRS --> S3[AWS S3 - Medical Images]
```

## 2. Monolith vs. Microservices
**Choice: Microservices**
- **Pros:**
    - **Scalability:** Scale the Appointment service during peak hours without scaling the Billing service.
    - **Reliability:** A failure in the AI module doesn't prevent Doctors from accessing existing records.
    - **Security:** EHR data can be isolated in a highly restricted network segment.
    - **Tech Stack Flexibility:** Use Python for AI/ML and Node.js/Go for high-throughput services.
- **Cons:**
    - **Complexity:** Higher operational overhead (Kubernetes, Service Mesh).
    - **Data Consistency:** Requires eventual consistency patterns (Saga/Outbox).

## 3. Event-Driven Workflows
Hospital workflows are inherently asynchronous. We will use an **Event Bus (Kafka or RabbitMQ)**:
- **Event:** `Appointment_Booked` -> Triggers `Notification_Service` (SMS to patient) and `Calendar_Update` for Doctor.
- **Event:** `Diagnosis_Finalized` -> Triggers `Billing_Service` to generate invoice and `Insurance_Service` for claim processing.

## 4. Authentication & Authorization
- **Protocol:** OIDC / OAuth2 with JWT.
- **Identity Provider:** Keycloak or AWS Cognito (for HIPAA-compliant managed identity).
- **Authorization:** Granular **RBAC (Role-Based Access Control)** and **ABAC (Attribute-Based Access Control)**.
    - *Example:* A doctor can only view EHRs of patients they have an active appointment with (ABAC).

## 5. Data Flow (Request Lifecycle)
1. **Request:** Patient books an appointment via Frontend.
2. **Gateway:** API Gateway validates JWT and rate-limits the request.
3. **Service:** Appointment Service checks doctor availability (Redis Cache).
4. **Transaction:** Appointment Service writes to DB and emits `ApptCreated` event.
5. **Async:** Notification service picks up the event and sends an email.
6. **Response:** 201 Created returned to Patient.

## 6. Storage Strategy
- **Relational (PostgreSQL):** For structured data like Users, Schedules, and Billing.
- **Document (MongoDB):** For unstructured EHR data, clinical notes, and complex medical histories.
- **Object Storage (S3):** For X-rays, MRIs, and PDF reports (Encrypted at rest).
- **Cache (Redis):** For session data and real-time doctor availability.

## 7. Disaster Recovery & Monitoring
- **Backup:** Daily encrypted backups to a different cloud region.
- **Monitoring:** Prometheus & Grafana for metrics; ELK Stack (Elasticsearch, Logstash, Kibana) for centralized logging.
- **Audit Logs:** Immutable logs of every access to patient data (required for compliance).
