# 04. Technical Architecture, Tech Stack & API Design — SaumaMizan

## 1. System Topology & Architecture Diagrams

### 1.1 High-Level Distributed Architecture

```mermaid
graph TB
    subgraph "Client Layer"
        WEB["Web App<br/>(Next.js 14+)"]
        PWA["PWA<br/>(Service Worker)"]
    end

    subgraph "API Gateway"
        GW["Nginx / Cloudflare<br/>Rate Limiting, SSL, Load Balancing"]
    end

    subgraph "Application Layer"
        API["Backend API (NestJS)"]
        AUTH["Auth Module"]
        USER["User Module"]
        CALC["Calculator Module"]
        RPT["Report Module"]
        EXT["External API Integration"]
    end

    subgraph "Data Layer"
        PG["PostgreSQL 15+"]
        REDIS["Redis 7.x"]
        S3["Supabase Storage"]
    end

    WEB --> GW
    PWA --> GW
    GW --> API
    API --> AUTH
    API --> USER
    API --> CALC
    API --> RPT
    API --> EXT
    AUTH --> PG
    USER --> PG
    CALC --> PG
    RPT --> S3
    API --> REDIS
    EXT -->|"Gold Price, Inflation"| REDIS
```

### 1.2 Calculator Engine Architecture

```mermaid
graph TB
    subgraph "Calculator Engine"
        CORE["CalculatorService (Core)"]
        
        CORE --> ZE["ZakatEngine<br/>zakatMal, zakatProfesi, zakatFitrah, nisab"]
        CORE --> IE["InvestEngine<br/>compound, dca, portfolio, risk"]
        CORE --> PE["PensionEngine<br/>needed, gap, monthly, scenario"]
        CORE --> HE["HealthEngine<br/>score, analysis, recommend"]
        CORE --> INF["InflasiEngine<br/>futureVal, realReturn, purchasePower"]
        CORE --> WE["WarisEngine<br/>calculate, simulate, validate"]
        CORE --> CE["CashflowEngine<br/>budget, forecast, categorize"]
        CORE --> WLE["WealthEngine<br/>netWorth, growth, project"]
        CORE --> CIE["CicilanEngine<br/>murabahah, mmq, compare"]
    end

    subgraph "Shared Library"
        FL["FormulaLibrary<br/>compoundGrowth, presentValue, futureValue,<br/>realReturn, loanPayment"]
    end

    ZE --> FL
    IE --> FL
    PE --> FL
    HE --> FL
    INF --> FL
    CIE --> FL
```

### 1.3 Frontend Component Architecture

```
App
├── Layout
│   ├── Navbar
│   ├── Sidebar
│   ├── MainContent
│   └── Footer
│
├── Pages
│   ├── LandingPage
│   ├── AuthPage (Login/Register)
│   ├── OnboardingPage (Step Wizard)
│   ├── DashboardPage
│   │   ├── HealthScoreWidget
│   │   ├── NetWorthWidget
│   │   ├── CashFlowWidget
│   │   ├── GoalsProgressWidget
│   │   └── QuickAccessGrid
│   │
│   ├── CalculatorPages
│   │   ├── FinancialPlanningPage
│   │   ├── InvestmentPlanningPage
│   │   ├── FinancialAnalysisPage
│   │   ├── HealthCheckPage
│   │   ├── FamilyWealthPage
│   │   ├── CashFlowPage
│   │   ├── InflationCalcPage
│   │   ├── InvestmentNeedsPage
│   │   ├── RetirementFundPage
│   │   ├── InvestmentReturnsPage
│   │   ├── ZakatCalcPage
│   │   ├── EmergencyFundPage
│   │   ├── EducationFundPage
│   │   ├── ShariaInstallmentPage
│   │   ├── InheritancePage (Faraid)
│   │   └── HajjUmrahPage
│   │
│   ├── ReportsPage
│   ├── SettingsPage
│   └── ProfilePage
│
└── Shared Components
    ├── UI (Button, Card, Input, Select, Slider, Modal, Toast, Badge)
    ├── Charts (LineChart, BarChart, PieChart, DonutChart, GaugeChart)
    ├── Calculator (CalculatorLayout, InputSection, ResultSection, ScenarioComparison)
    └── Forms (StepWizard, FormField, ValidationMessage)
```

---

## 2. Tech Stack

### 2.1 Frontend

| Layer | Technology | Version | Justification |
|-------|-----------|---------|---------------|
| **Framework** | Next.js | 14+ (App Router) | SSR/SSG, great DX, SEO-friendly |
| **Language** | TypeScript | 5.x | Type safety, better DX |
| **Styling** | Tailwind CSS | 3.x | Utility-first, rapid development |
| **Component Library** | shadcn/ui | Latest | Beautiful, accessible, customizable |
| **State Management** | Zustand | 4.x | Lightweight, simple API |
| **Form Handling** | React Hook Form + Zod | Latest | Performant forms with schema validation |
| **Charts** | Recharts | 2.x | React-native chart library |
| **Icons** | Lucide React | Latest | Consistent icon set |
| **Animation** | Framer Motion | Latest | Smooth animations & transitions |
| **HTTP Client** | TanStack Query + Axios | Latest | Data fetching & caching |
| **Date Library** | date-fns | 3.x | Lightweight date manipulation |
| **Number Format** | react-number-format | Latest | Currency & number formatting |
| **PDF Generation** | @react-pdf/renderer | Latest | Client-side PDF generation |

### 2.2 Backend

| Layer | Technology | Version | Justification |
|-------|-----------|---------|---------------|
| **Framework** | NestJS | 10.x | Enterprise-grade, modular, TypeScript |
| **Language** | TypeScript | 5.x | Type safety across stack |
| **ORM** | Prisma | 5.x | Type-safe database access, migrations |
| **Validation** | class-validator | Latest | DTO validation |
| **Authentication** | Passport.js + JWT | Latest | Flexible auth strategies |
| **API Documentation** | Swagger/OpenAPI | 3.0 | Auto-generated API docs |
| **Email** | Nodemailer + Resend | Latest | Transactional emails |
| **Scheduling** | @nestjs/schedule | Latest | Cron jobs (gold price update) |
| **Logging** | Winston / Pino | Latest | Structured logging |
| **Testing** | Jest | 29.x | Unit & integration tests |

### 2.3 Database & Infrastructure

| Layer | Technology | Justification |
|-------|-----------|---------------|
| **Primary Database** | PostgreSQL 15+ | ACID, JSONB support, reliability |
| **Caching** | Redis 7.x | Session cache, rate limiting |
| **File Storage** | Supabase Storage / AWS S3 | PDF reports, user uploads |
| **Hosting (FE)** | Vercel | Easy deployment, auto-scaling |
| **Hosting (BE)** | Railway / Render | Easy deployment |
| **CDN** | Cloudflare | Performance, security |
| **Monitoring** | Sentry | Error tracking |
| **Analytics** | PostHog / Plausible | Privacy-friendly analytics |
| **CI/CD** | GitHub Actions | Automated testing & deployment |

### 2.4 Tech Stack Diagram

```mermaid
graph TB
    subgraph "Frontend"
        NJ["Next.js 14 + TypeScript"]
        UI["shadcn/ui + Tailwind CSS"]
        RC["Recharts + Framer Motion"]
        ZS["Zustand + TanStack Query"]
    end

    subgraph "Backend"
        NEST["NestJS 10 + TypeScript"]
        PRISMA["Prisma ORM"]
        PASS["Passport.js + JWT"]
        SWAG["Swagger OpenAPI"]
    end

    subgraph "Data"
        PG["PostgreSQL 15+"]
        RED["Redis 7.x"]
        S3["Supabase Storage"]
    end

    subgraph "Infrastructure"
        VER["Vercel (FE)"]
        RAIL["Railway (BE)"]
        CF["Cloudflare (CDN)"]
        GHA["GitHub Actions (CI/CD)"]
        SEN["Sentry (Monitoring)"]
    end

    NJ --> NEST
    NEST --> PG
    NEST --> RED
    NEST --> S3
    NJ --> VER
    NEST --> RAIL
    VER --> CF
    GHA --> VER
    GHA --> RAIL
```

---

## 3. API Design & Data Contracts

### 3.1 API Endpoints

#### Authentication
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/v1/auth/register` | Registrasi user baru | No |
| POST | `/api/v1/auth/login` | Login user | No |
| POST | `/api/v1/auth/google` | Login via Google OAuth | No |
| POST | `/api/v1/auth/refresh` | Refresh JWT token | Yes |
| POST | `/api/v1/auth/logout` | Logout & invalidate token | Yes |
| POST | `/api/v1/auth/forgot-password` | Kirim email reset password | No |
| POST | `/api/v1/auth/reset-password` | Reset password | No |
| GET | `/api/v1/auth/verify-email/:token` | Verifikasi email | No |

#### User & Profile
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/v1/users/me` | Get current user profile | Yes |
| PUT | `/api/v1/users/me` | Update user profile | Yes |
| PUT | `/api/v1/users/me/avatar` | Upload avatar | Yes |
| PUT | `/api/v1/users/me/password` | Change password | Yes |

#### Family Profile & Members
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/v1/families` | List family profiles | Yes |
| POST | `/api/v1/families` | Create family profile | Yes |
| GET | `/api/v1/families/:id` | Get family profile detail | Yes |
| PUT | `/api/v1/families/:id` | Update family profile | Yes |
| DELETE | `/api/v1/families/:id` | Delete family profile | Yes |
| GET | `/api/v1/families/:familyId/members` | List members | Yes |
| POST | `/api/v1/families/:familyId/members` | Add member | Yes |
| PUT | `/api/v1/families/:familyId/members/:id` | Update member | Yes |
| DELETE | `/api/v1/families/:familyId/members/:id` | Remove member | Yes |

#### Financial Data (Incomes, Expenses, Assets, Liabilities)
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/v1/families/:familyId/incomes` | List incomes | Yes |
| POST | `/api/v1/families/:familyId/incomes` | Add income | Yes |
| PUT | `/api/v1/families/:familyId/incomes/:id` | Update income | Yes |
| DELETE | `/api/v1/families/:familyId/incomes/:id` | Remove income | Yes |
| GET | `/api/v1/families/:familyId/incomes/summary` | Income summary | Yes |
| GET | `/api/v1/families/:familyId/expenses` | List expenses | Yes |
| POST | `/api/v1/families/:familyId/expenses` | Add expense | Yes |
| PUT | `/api/v1/families/:familyId/expenses/:id` | Update expense | Yes |
| DELETE | `/api/v1/families/:familyId/expenses/:id` | Remove expense | Yes |
| GET | `/api/v1/families/:familyId/expenses/summary` | Expense summary | Yes |
| GET | `/api/v1/families/:familyId/assets` | List assets | Yes |
| POST | `/api/v1/families/:familyId/assets` | Add asset | Yes |
| PUT | `/api/v1/families/:familyId/assets/:id` | Update asset | Yes |
| DELETE | `/api/v1/families/:familyId/assets/:id` | Remove asset | Yes |
| GET | `/api/v1/families/:familyId/liabilities` | List liabilities | Yes |
| POST | `/api/v1/families/:familyId/liabilities` | Add liability | Yes |
| PUT | `/api/v1/families/:familyId/liabilities/:id` | Update liability | Yes |
| DELETE | `/api/v1/families/:familyId/liabilities/:id` | Remove liability | Yes |
| GET | `/api/v1/families/:familyId/net-worth` | Calculate net worth | Yes |

#### Financial Goals
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/v1/families/:familyId/goals` | List goals | Yes |
| POST | `/api/v1/families/:familyId/goals` | Create goal | Yes |
| PUT | `/api/v1/families/:familyId/goals/:id` | Update goal | Yes |
| DELETE | `/api/v1/families/:familyId/goals/:id` | Delete goal | Yes |
| PUT | `/api/v1/families/:familyId/goals/:id/progress` | Update progress | Yes |

#### Calculators
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/v1/calculators/health-check` | Financial health check | Yes |
| POST | `/api/v1/calculators/zakat` | Calculate zakat | Yes |
| POST | `/api/v1/calculators/retirement` | Retirement planning | Yes |
| POST | `/api/v1/calculators/investment-return` | Investment return calc | Yes |
| POST | `/api/v1/calculators/investment-needs` | Investment needs calc | Yes |
| POST | `/api/v1/calculators/inflation` | Inflation impact calc | Yes |
| POST | `/api/v1/calculators/education` | Education fund calc | Yes |
| POST | `/api/v1/calculators/emergency-fund` | Emergency fund calc | Yes |
| POST | `/api/v1/calculators/installment` | Sharia installment calc | Yes |
| POST | `/api/v1/calculators/inheritance` | Inheritance (faraid) calc | Yes |
| POST | `/api/v1/calculators/hajj` | Hajj/umrah planning | Yes |
| POST | `/api/v1/calculators/cash-flow` | Cash flow analysis | Yes |
| POST | `/api/v1/calculators/financial-analysis` | Financial analysis | Yes |

#### History & Reports
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/v1/families/:familyId/calculations` | List calc history | Yes |
| GET | `/api/v1/families/:familyId/calculations/:id` | Get calc detail | Yes |
| DELETE | `/api/v1/families/:familyId/calculations/:id` | Delete calc | Yes |
| GET | `/api/v1/families/:familyId/health-history` | Health check history | Yes |
| GET | `/api/v1/families/:familyId/zakat-history` | Zakat records | Yes |
| POST | `/api/v1/reports/monthly` | Generate monthly report | Yes |
| POST | `/api/v1/reports/yearly` | Generate yearly report | Yes |
| GET | `/api/v1/reports/:id/download` | Download report (PDF) | Yes |

#### External Data
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/v1/data/gold-price` | Current gold price | Yes |
| GET | `/api/v1/data/inflation-rate` | Current inflation rate | Yes |
| GET | `/api/v1/data/hajj-cost` | Current hajj cost estimate | Yes |

### 3.2 API Request/Response Examples

#### POST `/api/v1/calculators/zakat`

**Request:**
```json
{
  "familyProfileId": "uuid-xxx",
  "zakatType": "MAL",
  "assets": {
    "gold_grams": 50,
    "cash": 20000000,
    "savings": 80000000,
    "deposits": 0,
    "mutual_funds": 30000000,
    "stocks": 20000000,
    "sukuk": 0,
    "receivables": 0,
    "others": 0
  },
  "deductions": {
    "due_debts": 10000000,
    "basic_needs": 0
  },
  "saveRecord": true
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid-result",
    "zakatType": "MAL",
    "goldPricePerGram": 1100000,
    "nisabAmount": 93500000,
    "totalAssets": 205000000,
    "totalDeductions": 10000000,
    "zakatableAmount": 195000000,
    "isAboveNisab": true,
    "zakatAmount": 4875000,
    "zakatPercentage": 2.5,
    "breakdown": {
      "gold": { "value": 55000000, "zakat": 1375000 },
      "cash": { "value": 20000000, "zakat": 500000 },
      "savings": { "value": 80000000, "zakat": 2000000 },
      "mutual_funds": { "value": 30000000, "zakat": 750000 },
      "stocks": { "value": 20000000, "zakat": 500000 }
    },
    "calculatedAt": "2026-09-06T14:00:00Z"
  }
}
```

#### POST `/api/v1/calculators/retirement`

**Request:**
```json
{
  "familyProfileId": "uuid-xxx",
  "currentAge": 30,
  "retirementAge": 55,
  "lifeExpectancy": 75,
  "monthlyExpense": 8000000,
  "replacementRatio": 0.70,
  "currentSavings": 50000000,
  "inflationRate": 0.05,
  "expectedReturn": 0.08,
  "saveRecord": true
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid-result",
    "yearsToRetirement": 25,
    "retirementPeriod": 20,
    "monthlyExpenseAtRetirement": 18950814,
    "totalFundNeeded": 4548195425,
    "currentSavings": 50000000,
    "futureValueCurrentSavings": 342424260,
    "gapAmount": 4205771165,
    "monthlySavingNeeded": 4752340,
    "scenarios": {
      "pessimistic": { "expectedReturn": 0.06, "monthlySavingNeeded": 5823450 },
      "moderate": { "expectedReturn": 0.08, "monthlySavingNeeded": 4752340 },
      "optimistic": { "expectedReturn": 0.10, "monthlySavingNeeded": 3891200 }
    },
    "recommendedPortfolio": [
      { "instrument": "Reksadana Saham Syariah", "allocation": 40, "expectedReturn": 12 },
      { "instrument": "Sukuk Negara", "allocation": 30, "expectedReturn": 7 },
      { "instrument": "Reksadana Pendapatan Tetap Syariah", "allocation": 20, "expectedReturn": 6 },
      { "instrument": "Deposito Syariah", "allocation": 10, "expectedReturn": 4 }
    ],
    "calculatedAt": "2026-09-06T14:00:00Z"
  }
}
```

---

## 4. Deployment Strategy & CI/CD

### 4.1 CI/CD Pipeline

```mermaid
flowchart LR
    A[Git Push] --> B[Lint & Type Check]
    B --> C[Unit Tests]
    C --> D[Integration Tests]
    D --> E[Build]
    E --> F{Branch?}
    F -->|develop| G[Deploy to Staging]
    F -->|main| H[Deploy to Production]
    G --> I[E2E Tests]
    I --> J[Health Check]
    H --> K[Health Check]
    J --> L[Notify Team]
    K --> L
```

### 4.2 Environment Setup

| Environment | Purpose | Deploy Trigger |
|-------------|---------|---------------|
| **Development** | Local development, Docker | Manual |
| **Staging** | Preview, auto-deploy, PR preview | Push to `develop` |
| **QA** | Manual testing, UAT | Manual |
| **Production** | Live, blue/green, auto-scale | Push to `main` |

### 4.3 Estimated Monthly Infrastructure Costs

| Service | Tier | Est. Cost/Month |
|---------|------|----------------|
| Vercel (Frontend) | Pro | $20 |
| Railway (Backend) | Pro | $20 |
| PostgreSQL (Supabase) | Pro | $25 |
| Redis (Upstash) | Pay-as-you-go | $5-10 |
| Cloudflare | Free/Pro | $0-20 |
| Sentry | Developer | $0-26 |
| Domain & SSL | Annual | ~$15/year |
| **Total** | | **$70-120/month** |
