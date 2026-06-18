# Step 4: Database Design - SmartHospital

## 1. ER Diagram Overview (Conceptual)

The system uses a hybrid approach:
- **Relational (PostgreSQL):** Core identity, scheduling, and financial data.
- **Document (MongoDB):** Clinical notes and EHR data.

### Core Tables (PostgreSQL)

#### `Users`
- `id` (UUID, PK)
- `email` (String, Unique)
- `password_hash` (String)
- `role` (Enum: PATIENT, DOCTOR, RECEPTIONIST, ADMIN)
- `created_at` (Timestamp)

#### `Patients`
- `id` (UUID, PK)
- `user_id` (FK -> Users.id)
- `first_name` (String)
- `last_name` (String)
- `dob` (Date)
- `gender` (String)
- `blood_group` (String)
- `insurance_id` (String)
- `emergency_contact` (String)

#### `Doctors`
- `id` (UUID, PK)
- `user_id` (FK -> Users.id)
- `specialization` (String)
- `experience_years` (Int)
- `consultation_fee` (Decimal)
- `department_id` (FK -> Departments.id)
- `availability_status` (Boolean)

#### `Appointments`
- `id` (UUID, PK)
- `patient_id` (FK -> Patients.id)
- `doctor_id` (FK -> Doctors.id)
- `scheduled_time` (Timestamp)
- `status` (Enum: PENDING, CONFIRMED, COMPLETED, CANCELLED)
- `queue_number` (Int)
- `type` (Enum: CONSULTATION, FOLLOW_UP, EMERGENCY)

#### `Billing`
- `id` (UUID, PK)
- `appointment_id` (FK -> Appointments.id)
- `total_amount` (Decimal)
- `payment_status` (Enum: UNPAID, PAID, PARTIAL)
- `insurance_claim_status` (Enum: NOT_APPLICABLE, PENDING, APPROVED, REJECTED)

### Document Collections (MongoDB)

#### `MedicalRecords (EHR)`
```json
{
  "appointment_id": "UUID",
  "patient_id": "UUID",
  "doctor_id": "UUID",
  "diagnosis": [
    { "code": "ICD-10", "description": "Type 2 Diabetes" }
  ],
  "symptoms": ["Frequent thirst", "Fatigue"],
  "clinical_notes": "Patient shows signs of...",
  "vitals": { "bp": "120/80", "weight": 70, "temp": 98.6 },
  "prescriptions": [
    { "medicine": "Metformin", "dosage": "500mg", "frequency": "2x daily" }
  ],
  "attachments": ["s3://bucket/image1.jpg"]
}
```

## 2. Relationships
- **1:1:** User to Patient/Doctor.
- **1:M:** Doctor to Appointments, Patient to Appointments.
- **1:M:** Department to Doctors.
- **1:1:** Appointment to Billing.

## 3. Scalability & Optimization
- **Indexing:**
    - B-Tree indexes on `Appointments(scheduled_time)`, `Patients(last_name)`, `Users(email)`.
    - Partial index on `Appointments` where `status = 'PENDING'` for queue management.
- **Partitioning:**
    - Partition `Appointments` table by month/year to handle millions of records.
    - Partition `Billing` table by year.
- **Sharding (MongoDB):**
    - Shard `MedicalRecords` by `patient_id` to ensure fast retrieval of a patient's full history.

## 4. Migration & Backup
- **Migrations:** Use **Prisma** or **TypeORM** migrations for SQL; **Mongoose** or **Liquibase** for NoSQL.
- **Backup Strategy:**
    - Point-in-time recovery (PITR) for PostgreSQL.
    - Automated snapshots for MongoDB.
    - Multi-AZ deployment for high availability.

## 5. Security Constraints
- **Data Masking:** Sensitive IDs masked in logs.
- **Row-Level Security (RLS):** In PostgreSQL, ensure a patient can only query their own records if using a shared DB approach.
- **Audit Table:** `AuditLogs` table tracking `user_id`, `action`, `table_name`, `timestamp`, `ip_address`.
