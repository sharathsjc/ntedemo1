# Step 8: Security Review - SmartHospital

## 1. Authentication & Authorization
- **MFA (Multi-Factor Authentication):** Mandatory for all staff (Doctors, Admins, Receptionists) via TOTP or SMS. Optional but recommended for Patients.
- **Session Management:** Secure, HTTP-only, SameSite=Strict cookies for JWT storage to prevent XSS.
- **RBAC & ABAC:**
    - *RBAC:* Admin can manage doctors; Doctor can create prescriptions.
    - *ABAC:* A doctor can ONLY access a patient's record IF there is an active appointment or a recent follow-up (Dynamic check).

## 2. Data Encryption
- **At Rest:**
    - Databases (Postgres/Mongo) encrypted using AES-256.
    - S3 buckets use SSE-KMS (Server-Side Encryption with Key Management Service).
- **In Transit:**
    - Forced TLS 1.3 for all API and web traffic.
    - mTLS (Mutual TLS) for communication between microservices within the internal network.

## 3. Infrastructure Security
- **API Gateway:** Acts as the first line of defense. Handles:
    - Rate limiting (DoS protection).
    - IP Whitelisting (for internal hospital staff access).
    - WAF (Web Application Firewall) integration to block SQLi and XSS.
- **Secrets Management:** Use AWS Secrets Manager or HashiCorp Vault. Never commit keys to Git.
- **VPC Isolation:** Database and internal services reside in private subnets with no direct internet access.

## 4. Compliance (HIPAA / GDPR Alignment)
- **Audit Logging:** Every Read, Write, or Delete operation on patient data is logged with: `timestamp`, `user_id`, `action`, `resource_id`, and `ip_address`. Logs are immutable and retained for 7 years.
- **Data Minimization:** Only collect and store necessary medical information.
- **Right to Erasure:** Automated workflows to handle GDPR "Right to be Forgotten" requests, while respecting medical record retention laws.
- **BAA (Business Associate Agreement):** Ensure all third-party vendors (Cloud providers, Email services) have signed BAAs for HIPAA compliance.

## 5. Defense against Common Attacks
- **SQL Injection:** Always use Parameterized Queries / ORMs (Prisma/TypeORM).
- **XSS:** Content Security Policy (CSP) headers, sanitizing HTML inputs, and React's built-in escaping.
- **CSRF:** Use anti-CSRF tokens for sensitive operations and `SameSite` cookie attributes.
- **Broken Object Level Authorization (BOLA):** Always verify that the `patientId` in the URL matches the `userId` in the JWT token.
