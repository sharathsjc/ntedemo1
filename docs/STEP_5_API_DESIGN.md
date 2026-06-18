# Step 5: API Design - SmartHospital

## 1. Design Principles
- **RESTful Architecture:** Clear resource-based endpoints.
- **Versioning:** Prefixed with `/api/v1/`.
- **JSON Standard:** Use `camelCase` for keys.
- **Authentication:** Bearer JWT in `Authorization` header.
- **Rate Limiting:** 100 requests per minute per IP for general endpoints; stricter for Auth.

## 2. Core Endpoints

### Auth Service
| Method | URL | Purpose | Auth |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/register` | User registration | None |
| `POST` | `/auth/login` | Obtain JWT tokens | None |
| `POST` | `/auth/refresh` | Refresh expired token | Refresh Token |
| `POST` | `/auth/logout` | Invalidate session | JWT |

### Patient Service
| Method | URL | Purpose | Auth |
| :--- | :--- | :--- | :--- |
| `GET` | `/patients/profile` | Get logged-in patient info | Patient |
| `PATCH` | `/patients/profile` | Update profile info | Patient |
| `GET` | `/patients/records` | View personal medical history | Patient |
| `GET` | `/patients/appointments` | List own appointments | Patient |

### Appointment Service
| Method | URL | Purpose | Auth |
| :--- | :--- | :--- | :--- |
| `GET` | `/appointments` | Filterable list of appts | Doctor/Admin/Staff |
| `POST` | `/appointments` | Book a new appointment | Patient/Receptionist |
| `GET` | `/appointments/:id` | Get specific appt details | Involved parties |
| `PATCH` | `/appointments/:id` | Update status (Cancel/Complete) | Involved parties |
| `GET` | `/appointments/slots` | Get available slots for a doctor | None/Patient |

### EHR (Doctor) Service
| Method | URL | Purpose | Auth |
| :--- | :--- | :--- | :--- |
| `POST` | `/ehr/records` | Create diagnosis & prescription | Doctor |
| `GET` | `/ehr/patients/:id` | View patient medical history | Doctor |
| `PUT` | `/ehr/records/:id` | Update clinical notes | Doctor |

### AI Service
| Method | URL | Purpose | Auth |
| :--- | :--- | :--- | :--- |
| `POST` | `/ai/symptom-checker` | Get potential disease prediction | Patient/Doctor |
| `POST` | `/ai/optimize-schedule` | Suggest optimal appt slots | Admin |

## 3. Request/Response Examples

### `POST /api/v1/appointments`
**Request Body:**
```json
{
  "doctorId": "uuid-123",
  "scheduledTime": "2023-12-01T10:30:00Z",
  "reason": "General checkup",
  "type": "CONSULTATION"
}
```
**Response (201 Created):**
```json
{
  "id": "appt-uuid-456",
  "queueNumber": 5,
  "status": "PENDING",
  "scheduledTime": "2023-12-01T10:30:00Z"
}
```

## 4. Error Handling
Standardized error response format:
```json
{
  "success": false,
  "error": {
    "code": "INSUFFICIENT_PERMISSIONS",
    "message": "You do not have access to view this medical record.",
    "details": []
  }
}
```
**Status Codes:**
- `400 Bad Request`: Validation errors.
- `401 Unauthorized`: Missing or invalid token.
- `403 Forbidden`: Authenticated but lacks role permissions.
- `404 Not Found`: Resource doesn't exist.
- `429 Too Many Requests`: Rate limit exceeded.
- `500 Internal Server Error`: Unexpected server failure.

## 5. Pagination & Filtering
For list endpoints:
- `GET /api/v1/appointments?page=1&limit=20&status=PENDING&doctorId=xyz`
- Headers: `X-Total-Count: 150`
