# Step 6: Frontend Design - SmartHospital

## 1. Folder Structure
We will follow the **Feature-Based Architecture** as defined in the `frontend-architecture-blueprint.md`.

```text
src/
├── features/
│   ├── patient/      # Dashboard, booking, records
│   ├── doctor/       # Schedule, EHR entry, patient list
│   ├── reception/    # Queue management, billing
│   ├── admin/        # Staff management, analytics
│   └── auth/         # Login, registration, MFA
```

## 2. Routing (Role-Based)
Using **Next.js Middleware** for server-side redirection and **ProtectedRoute** HOC for client-side safety.

- `/auth/*`: Public
- `/patient/*`: `Role: PATIENT`
- `/doctor/*`: `Role: DOCTOR`
- `/staff/*`: `Role: RECEPTIONIST`
- `/admin/*`: `Role: ADMIN`

## 3. State Management
- **TanStack Query:** Handles all server data.
    - *Advantage:* Automatic re-fetching when a doctor updates a record or a patient cancels an appointment.
- **Zustand:**
    - `useAuthStore`: Persists user session and role.
    - `useUIStore`: Manages sidebar state, themes, and global modals.

## 4. Theme & UI (Hospital-Friendly)
- **Primary Color:** `#0066cc` (Trustworthy Blue) or `#00a884` (Healing Green).
- **Typography:** Inter or Roboto (Clean, readable).
- **Accessibility (WCAG 2.1 AA):**
    - High contrast for visually impaired patients.
    - Large touch targets for mobile users.
    - Full keyboard navigation support for efficiency in administrative tasks.

## 5. Critical UX Patterns
- **Skeleton Screens:** Used while fetching large patient medical histories to reduce perceived load time.
- **Optimistic UI:** When a doctor saves a quick note, it appears saved immediately while the background sync occurs.
- **Multi-step Forms:** Used for patient registration and detailed diagnosis entry to prevent cognitive overload.
- **Real-time Queue Ticker:** A "Live" status bar showing current queue numbers using WebSockets (Socket.io).

## 6. Form Strategy
- **Library:** `React Hook Form` + `Zod`.
- **Validation:** Strict validation for medical data (e.g., date of birth cannot be in the future, dosage must be numeric).
- **Auto-save:** Clinical notes should auto-save every 30 seconds to prevent data loss.

## 7. Performance & SEO
- **Image Optimization:** Next.js `<Image />` component for hospital/doctor profiles.
- **Dynamic Imports:** Lazy loading the "Analytics Dashboard" and "AI Predictor" modules as they are heavy.
- **Caching:** SWR (Stale-While-Revalidate) pattern via TanStack Query.
