# Step 9: Performance Engineering - SmartHospital

## 1. Latency Targets
- **API Response:** < 200ms (95th percentile).
- **EHR Retrieval:** < 500ms (given the complexity of medical history).
- **AI Prediction:** < 2s (handled asynchronously if longer).
- **Frontend TTI (Time to Interactive):** < 1.5s.

## 2. Caching Strategy
- **Client-side:** Browser caching for static assets; TanStack Query for API data caching (stale-while-revalidate).
- **Edge:** CloudFront CDN for global distribution of the frontend and medical images.
- **Server-side (Redis):**
    - **Session Store:** Fast auth checks.
    - **Doctor Availability:** Updated every time a booking occurs, cached for 1 minute to reduce DB load during search.
    - **Queue Stats:** Real-time patient counts per department.

## 3. Database Optimization
- **Read/Write Splitting:** Use PostgreSQL Read Replicas for heavy reporting/analytics tasks.
- **Connection Pooling:** Use `PgBouncer` to manage high volumes of concurrent DB connections.
- **Indexing:** Regular audit of slow queries using `EXPLAIN ANALYZE` and adding missing indexes.

## 4. Async & Background Processing
- **Offloading Heavy Tasks:** AI disease prediction and report generation are offloaded to background workers via a message queue (RabbitMQ).
- **Webhooks:** Used for long-running processes (e.g., insurance verification) to notify the frontend once complete.

## 5. Scaling
- **Horizontal Scaling:** Microservices deployed on Kubernetes with Horizontal Pod Autoscaler (HPA) based on CPU/Memory usage.
- **Auto-scaling DBs:** Utilize Amazon Aurora or MongoDB Atlas for automated storage and instance scaling.

## 6. Performance Metrics
- **Core Web Vitals:** LCP, FID, CLS monitored via Vercel Analytics or Google Search Console.
- **Application Performance Monitoring (APM):** Use Datadog or New Relic to trace transactions and identify slow microservice calls.
- **Load Testing:** Regular stress testing using `k6` to simulate 100k+ concurrent users.
