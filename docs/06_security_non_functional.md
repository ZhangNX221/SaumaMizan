# 06. Non-Functional Requirements, Security, Testing & Design System — SaumaMizan

## 1. Non-Functional Requirements (NFR)

### 1.1 Performance

| ID | Requirement | Target | Priority |
|----|------------|--------|----------|
| NFR-01 | Page load time (First Contentful Paint) | < 1.5 detik | P0 |
| NFR-02 | Time to Interactive (TTI) | < 3 detik | P0 |
| NFR-03 | Kalkulasi real-time response | < 200ms | P0 |
| NFR-04 | API response time (p95) | < 500ms | P0 |
| NFR-05 | Lighthouse Performance Score | > 90 | P1 |
| NFR-06 | Bundle size (gzipped) | < 300KB initial | P1 |

### 1.2 Scalability

| ID | Requirement | Target | Priority |
|----|------------|--------|----------|
| NFR-07 | Concurrent users | 10,000 | P0 |
| NFR-08 | Database read throughput | 5,000 queries/sec | P1 |
| NFR-09 | Horizontal scaling capability | Auto-scale pods | P1 |

### 1.3 Availability & Reliability

| ID | Requirement | Target | Priority |
|----|------------|--------|----------|
| NFR-10 | Uptime SLA | 99.9% | P0 |
| NFR-11 | Disaster recovery (RPO) | < 1 jam | P1 |
| NFR-12 | Disaster recovery (RTO) | < 4 jam | P1 |
| NFR-13 | Data backup frequency | Daily automated | P0 |

### 1.4 Security

| ID | Requirement | Target | Priority |
|----|------------|--------|----------|
| NFR-14 | HTTPS/TLS 1.3 | Mandatory | P0 |
| NFR-15 | Data encryption at rest | AES-256 | P0 |
| NFR-16 | Authentication | JWT + refresh token | P0 |
| NFR-17 | OWASP Top 10 compliance | Full compliance | P0 |
| NFR-18 | Rate limiting | 100 req/min per user | P0 |
| NFR-19 | Input validation & sanitization | All endpoints | P0 |

### 1.5 Usability & Accessibility

| ID | Requirement | Target | Priority |
|----|------------|--------|----------|
| NFR-20 | Mobile responsive | 320px - 2560px | P0 |
| NFR-21 | WCAG 2.1 Level AA | Compliance | P1 |
| NFR-22 | Bahasa Indonesia primary | Full i18n support | P0 |
| NFR-23 | Dark mode support | Toggle-able | P1 |
| NFR-24 | Offline basic calculation | Service Worker | P2 |
| NFR-25 | Lighthouse Accessibility Score | > 90 | P1 |

### 1.6 Maintainability

| ID | Requirement | Target | Priority |
|----|------------|--------|----------|
| NFR-26 | Code coverage (unit tests) | > 80% | P1 |
| NFR-27 | API documentation | OpenAPI 3.0 Swagger | P0 |
| NFR-28 | Component documentation | Storybook | P2 |
| NFR-29 | CI/CD pipeline | Automated | P0 |

---

## 2. Security & Compliance Architecture

### 2.1 Authentication Flow

```mermaid
sequenceDiagram
    participant C as Client
    participant S as Server
    participant DB as Database

    C->>S: POST /auth/login (email, password)
    S->>DB: Validate credentials
    DB-->>S: User found
    S->>S: Generate JWT Access Token (15min)
    S->>S: Generate Refresh Token (7 days)
    S-->>C: { accessToken, refreshToken }
    
    C->>S: GET /api/... + Bearer Token
    S->>S: Validate JWT
    S-->>C: Protected resource
    
    C->>S: POST /auth/refresh + refreshToken
    S->>S: Validate refresh token
    S-->>C: New { accessToken, refreshToken }
```

### 2.2 Security Implementation Measures

| Area | Implementation |
|------|---------------|
| **Password Hashing** | bcrypt (10 salt rounds) |
| **Data at Rest** | AES-256 encryption |
| **Data in Transit** | TLS 1.3 |
| **PII Protection** | Encrypted financial data fields |
| **SQL Injection** | Prisma parameterized queries |
| **XSS Prevention** | React auto-escaping + CSP headers |
| **CSRF Protection** | SameSite cookies |
| **Rate Limiting** | Auth: 5/min, Calculator: 30/min, General: 100/min |
| **Data Portability** | User can export all data |
| **Right to Delete** | User can delete account + all data |

---

## 3. Testing Strategy

### 3.1 Testing Pyramid

| Level | Coverage Target | Tools | Focus |
|-------|----------------|-------|-------|
| **Unit Tests** | 60% of tests, > 80% coverage | Jest | Calculator engines, utility functions |
| **Integration Tests** | 30% of tests, > 85% coverage | Jest + Supertest | API endpoints, database operations |
| **E2E Tests** | 10% of tests, 100% critical paths | Playwright | User flows, cross-browser |

### 3.2 Critical Test Scenarios

#### Calculator Accuracy Tests
- Zakat Mal calculation (various asset combinations)
- Zakat Profesi (monthly & yearly approaches)
- Retirement fund (with inflation & return variations)
- Investment compound return (lump sum & DCA)
- Inflation impact on purchasing power
- Inheritance distribution (various heir combinations)
- Murabahah installment calculation
- Health check scoring (boundary conditions)
- Education fund (with education-specific inflation)

#### E2E Critical Paths
- User registration → Onboarding → Dashboard
- Full health check flow → View results → Download PDF
- Zakat calculation → Save record → View history
- Retirement planning → Save → Track progress
- Goal creation → Monthly update → Achievement
- Report generation → Download → Share

---

## 4. Appendix: Design Tokens & System

### 4.1 Color Palette

| Token | Light Mode | Dark Mode | Usage |
|-------|-----------|-----------|-------|
| Primary | `#047857` (Emerald 700) | `#10B981` | Brand color |
| Primary Dark | `#065F46` (Emerald 800) | `#047857` | Hover states |
| Secondary | `#0D9488` (Teal 600) | `#14B8A6` | Secondary actions |
| Accent | `#D97706` (Amber 600) | `#F59E0B` | Gold accent, highlights |
| Background | `#FAFAFA` | `#111827` | Page background |
| Surface | `#FFFFFF` | `#1F2937` | Card background |
| Text Primary | `#111827` | `#F9FAFB` | Main text |
| Text Secondary | `#6B7280` | `#9CA3AF` | Labels, captions |
| Success | `#059669` | `#10B981` | Positive states |
| Warning | `#D97706` | `#F59E0B` | Warning states |
| Danger | `#DC2626` | `#EF4444` | Error states |
| Info | `#2563EB` | `#3B82F6` | Informational |

### 4.2 Typography

| Element | Font | Size | Weight |
|---------|------|------|--------|
| H1 | Plus Jakarta Sans | 36px (2.25rem) | Bold |
| H2 | Plus Jakarta Sans | 30px (1.875rem) | Semibold |
| H3 | Plus Jakarta Sans | 24px (1.5rem) | Semibold |
| H4 | Plus Jakarta Sans | 20px (1.25rem) | Medium |
| Body | Inter | 16px (1rem) | Regular |
| Small | Inter | 14px (0.875rem) | Regular |
| Numbers | JetBrains Mono | 16px (1rem) | Medium |
| Arabic | Amiri | 18px (1.125rem) | Regular |

### 4.3 Spacing System (8px base)

| Token | Value |
|-------|-------|
| xs | 4px |
| sm | 8px |
| md | 16px |
| lg | 24px |
| xl | 32px |
| 2xl | 40px |
| 3xl | 48px |
| 4xl | 64px |

---

## 5. Compliance & Governance

> [!NOTE]
> Dokumen PRD ini adalah *living document* yang akan terus diperbarui seiring perkembangan proyek. Setiap perubahan signifikan harus melalui review dan approval dari stakeholder terkait.

> [!IMPORTANT]
> **Referensi Syariah**: Seluruh formula dan perhitungan zakat, waris, dan produk keuangan syariah dalam aplikasi ini merujuk pada fatwa DSN-MUI (Dewan Syariah Nasional - Majelis Ulama Indonesia) dan pendapat mayoritas ulama (jumhur ulama).
