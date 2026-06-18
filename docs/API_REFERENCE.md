# API Reference - SmartHospital v1

## Base URL
`https://api.smarthospital.com/v1`

## Authentication
All protected endpoints require a Bearer JWT in the `Authorization` header.
`Authorization: Bearer <token>`

---

## 1. Appointments Service

### Book Appointment
- **URL:** `/appointments`
- **Method:** `POST`
- **Auth Required:** Yes (Patient/Receptionist)
- **Body:**
  ```json
  {
    "doctorId": "string",
    "scheduledTime": "ISO8601 String",
    "type": "CONSULTATION | FOLLOW_UP | EMERGENCY",
    "reason": "string"
  }
  ```
- **Success (201):**
  ```json
  {
    "id": "uuid",
    "queueNumber": 5,
    "status": "PENDING"
  }
  ```

### List My Appointments
- **URL:** `/appointments/me`
- **Method:** `GET`
- **Auth Required:** Yes (Patient)
- **Success (200):** `Array<Appointment>`

---

## 2. EHR Service (Doctor Only)

### Create Diagnosis
- **URL:** `/ehr/records`
- **Method:** `POST`
- **Auth Required:** Yes (Doctor)
- **Body:**
  ```json
  {
    "patientId": "string",
    "appointmentId": "string",
    "diagnosis": "string",
    "prescriptions": [
      { "med": "string", "dosage": "string" }
    ]
  }
  ```

---

## 3. Patient Service

### Get Profile
- **URL:** `/patients/profile`
- **Method:** `GET`
- **Auth Required:** Yes (Patient)
