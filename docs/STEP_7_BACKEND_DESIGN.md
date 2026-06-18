# Step 7: Backend Design - SmartHospital

## 1. Architecture Pattern: Clean Architecture / Hexagonal
Each microservice will follow a **Clean Architecture** approach to decouple business logic from framework details.

```text
src/
├── domain/           # Entities, Value Objects, Domain Exceptions
├── application/      # Use Cases (Services), DTOs, Interface definitions
├── infrastructure/   # DB Repositories, External API clients, Config
└── interfaces/       # Controllers, Resolvers, Middleware
```

## 2. Key Components

### Controllers (Interfaces Layer)
- Responsibilities: Routing, input validation, status code management.
- Example: `AppointmentController` handles `POST /appointments`.

### Services (Application Layer)
- Responsibilities: Orchestrating business logic, cross-cutting concerns (logging, events).
- Example: `BookingService.execute(dto)` checks doctor availability, creates the record, and triggers a notification event.

### Repositories (Infrastructure Layer)
- Responsibilities: Data persistence and retrieval (SQL/NoSQL).
- Example: `TypeOrmAppointmentRepository` implements `IAppointmentRepository`.

## 3. Cross-Cutting Concerns

### Validation
- **Global Pipes:** Use `class-validator` and `class-transformer` in NestJS to validate all incoming DTOs.
- **Custom Validators:** For medical logic (e.g., cross-checking medicine allergies).

### Exception Handling
- **Global Exception Filter:** Catch all errors and map them to standard JSON error responses.
- **Domain Exceptions:** Throw specific errors like `DoctorUnavailableException` or `InsufficientPermissionsException`.

### Logging & Observability
- **Middleware:** Request/Response logging for audit trails.
- **Correlation IDs:** Pass `x-correlation-id` across microservice calls via headers to trace a single request through the system.

### Dependency Injection (DI)
- Use NestJS's built-in DI container to manage service lifecycles and facilitate unit testing by easily swapping real repositories with mocks.

## 4. Scalability Considerations
- **Stateless Services:** All services must be stateless to allow horizontal scaling behind a Load Balancer.
- **Circuit Breaker Pattern:** Implement circuit breakers (e.g., using `opossum`) when calling external services like Insurance or AI modules to prevent cascading failures.
- **Outbox Pattern:** Use the Transactional Outbox pattern to ensure that events are reliably emitted to the Message Queue only after a successful DB transaction.
