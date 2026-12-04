# 05. Relational Database Schema & Data Models — SaumaMizan

## 1. Entity-Relationship Diagram (ERD)

```mermaid
erDiagram
    users ||--o{ family_profiles : has
    family_profiles ||--o{ family_members : has
    family_profiles ||--o{ incomes : has
    family_profiles ||--o{ expenses : has
    family_profiles ||--o{ assets : has
    family_profiles ||--o{ liabilities : has
    family_profiles ||--o{ financial_goals : has
    family_profiles ||--o{ health_check_results : has
    family_profiles ||--o| investment_profiles : has
    family_profiles ||--o{ zakat_records : has
    family_profiles ||--o{ calculation_history : has
    family_profiles ||--o{ retirement_plans : has
    family_profiles ||--o{ education_plans : has
    family_members ||--o{ education_plans : referenced_by
    users ||--|| app_settings : has

    users {
        uuid id PK
        varchar email UK
        varchar password_hash
        varchar full_name
        varchar provider
        boolean email_verified
        timestamptz created_at
    }

    family_profiles {
        uuid id PK
        uuid user_id FK
        varchar family_name
        varchar city
        varchar province
        boolean is_primary
    }

    family_members {
        uuid id PK
        uuid family_profile_id FK
        varchar name
        enum relationship
        date birth_date
        varchar occupation
        decimal monthly_income
    }

    incomes {
        uuid id PK
        uuid family_profile_id FK
        enum source
        decimal amount
        boolean is_recurring
        enum frequency
    }

    expenses {
        uuid id PK
        uuid family_profile_id FK
        enum category
        decimal amount
        boolean is_recurring
        date date
    }

    assets {
        uuid id PK
        uuid family_profile_id FK
        enum category
        varchar name
        decimal current_value
        boolean is_zakatable
    }

    liabilities {
        uuid id PK
        uuid family_profile_id FK
        enum type
        decimal remaining_amount
        decimal monthly_installment
        decimal margin_rate
    }

    financial_goals {
        uuid id PK
        uuid family_profile_id FK
        enum type
        decimal target_amount
        decimal current_amount
        date target_date
        enum priority
        enum status
    }

    health_check_results {
        uuid id PK
        uuid family_profile_id FK
        decimal total_score
        enum category
        jsonb recommendations
    }

    zakat_records {
        uuid id PK
        uuid family_profile_id FK
        enum zakat_type
        decimal zakat_amount
        boolean is_paid
        jsonb calculation_detail
    }
```

---

## 2. SQL Schema Definition (PostgreSQL 15+)

```sql
-- ============================================
-- SAUMAMIZAN DATABASE SCHEMA
-- PostgreSQL 15+
-- ============================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. USERS
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255),
    full_name VARCHAR(255) NOT NULL,
    avatar_url TEXT,
    provider VARCHAR(50) DEFAULT 'email',
    provider_id VARCHAR(255),
    email_verified BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    last_login TIMESTAMPTZ
);
CREATE INDEX idx_users_email ON users(email);

-- 2. FAMILY PROFILES
CREATE TABLE family_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    family_name VARCHAR(255) NOT NULL,
    address TEXT,
    city VARCHAR(100),
    province VARCHAR(100),
    is_primary BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_family_profiles_user ON family_profiles(user_id);

-- 3. FAMILY MEMBERS
CREATE TYPE relationship_type AS ENUM ('HEAD', 'SPOUSE', 'CHILD', 'DEPENDENT');
CREATE TYPE education_level AS ENUM ('NONE','TK','SD','SMP','SMA','D3','S1','S2','S3');

CREATE TABLE family_members (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    family_profile_id UUID NOT NULL REFERENCES family_profiles(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    relationship relationship_type NOT NULL,
    birth_date DATE,
    occupation VARCHAR(255),
    education_level education_level,
    monthly_income DECIMAL(15, 2) DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. INCOMES
CREATE TYPE income_source AS ENUM ('SALARY','BUSINESS','INVESTMENT','RENTAL','FREELANCE','OTHER');
CREATE TYPE frequency_type AS ENUM ('MONTHLY','QUARTERLY','SEMI_ANNUALLY','YEARLY','ONE_TIME');

CREATE TABLE incomes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    family_profile_id UUID NOT NULL REFERENCES family_profiles(id) ON DELETE CASCADE,
    source income_source NOT NULL,
    description VARCHAR(500),
    amount DECIMAL(15, 2) NOT NULL,
    is_recurring BOOLEAN DEFAULT TRUE,
    frequency frequency_type DEFAULT 'MONTHLY',
    effective_date DATE,
    end_date DATE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. EXPENSES
CREATE TYPE expense_category AS ENUM (
    'NECESSITY','HOUSING','FOOD','TRANSPORTATION',
    'EDUCATION','HEALTHCARE','INSURANCE_SYARIAH',
    'WANTS','ENTERTAINMENT','LIFESTYLE',
    'SAVINGS','INVESTMENT_CONTRIBUTION',
    'CHARITY','ZAKAT','INFAQ','SEDEKAH','WAKAF',
    'DEBT_PAYMENT','OTHER'
);

CREATE TABLE expenses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    family_profile_id UUID NOT NULL REFERENCES family_profiles(id) ON DELETE CASCADE,
    category expense_category NOT NULL,
    description VARCHAR(500),
    amount DECIMAL(15, 2) NOT NULL,
    is_recurring BOOLEAN DEFAULT TRUE,
    frequency frequency_type DEFAULT 'MONTHLY',
    date DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. ASSETS
CREATE TYPE asset_category AS ENUM (
    'CASH','SAVINGS_ACCOUNT','DEPOSIT_SYARIAH',
    'GOLD','SILVER',
    'MUTUAL_FUND_SYARIAH','STOCK_SYARIAH','SUKUK',
    'PROPERTY','VEHICLE','BUSINESS_ASSET','RECEIVABLE','OTHER'
);

CREATE TABLE assets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    family_profile_id UUID NOT NULL REFERENCES family_profiles(id) ON DELETE CASCADE,
    category asset_category NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    purchase_value DECIMAL(15, 2),
    current_value DECIMAL(15, 2) NOT NULL,
    purchase_date DATE,
    quantity DECIMAL(10, 4) DEFAULT 1,
    is_zakatable BOOLEAN DEFAULT FALSE,
    is_liquid BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. LIABILITIES
CREATE TYPE liability_type AS ENUM ('MURABAHAH','MMQ','IJARAH','QARDH_HASAN','OTHER');

CREATE TABLE liabilities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    family_profile_id UUID NOT NULL REFERENCES family_profiles(id) ON DELETE CASCADE,
    type liability_type NOT NULL,
    creditor VARCHAR(255),
    description TEXT,
    principal_amount DECIMAL(15, 2) NOT NULL,
    remaining_amount DECIMAL(15, 2) NOT NULL,
    monthly_installment DECIMAL(15, 2),
    margin_rate DECIMAL(5, 4),
    tenor_months INTEGER,
    remaining_months INTEGER,
    start_date DATE,
    maturity_date DATE,
    is_current BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. FINANCIAL GOALS
CREATE TYPE goal_type AS ENUM (
    'HOUSE','HAJJ','UMRAH','EDUCATION',
    'RETIREMENT','EMERGENCY_FUND','VEHICLE',
    'WEDDING','BUSINESS','OTHER'
);
CREATE TYPE goal_status AS ENUM ('ACTIVE','ACHIEVED','CANCELLED','PAUSED');
CREATE TYPE goal_priority AS ENUM ('HIGH','MEDIUM','LOW');

CREATE TABLE financial_goals (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    family_profile_id UUID NOT NULL REFERENCES family_profiles(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    type goal_type NOT NULL,
    target_amount DECIMAL(15, 2) NOT NULL,
    current_amount DECIMAL(15, 2) DEFAULT 0,
    target_date DATE,
    priority goal_priority DEFAULT 'MEDIUM',
    status goal_status DEFAULT 'ACTIVE',
    monthly_allocation DECIMAL(15, 2) DEFAULT 0,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. HEALTH CHECK RESULTS
CREATE TYPE health_category AS ENUM ('CRITICAL','UNHEALTHY','FAIR','HEALTHY','VERY_HEALTHY');

CREATE TABLE health_check_results (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    family_profile_id UUID NOT NULL REFERENCES family_profiles(id) ON DELETE CASCADE,
    total_score DECIMAL(5, 2) NOT NULL,
    emergency_score DECIMAL(5, 2),
    debt_score DECIMAL(5, 2),
    savings_score DECIMAL(5, 2),
    investment_score DECIMAL(5, 2),
    zakat_score DECIMAL(5, 2),
    category health_category NOT NULL,
    recommendations JSONB,
    input_snapshot JSONB,
    check_date DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. INVESTMENT PROFILES
CREATE TYPE risk_profile AS ENUM ('CONSERVATIVE','MODERATE','AGGRESSIVE');

CREATE TABLE investment_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    family_profile_id UUID NOT NULL REFERENCES family_profiles(id) ON DELETE CASCADE,
    risk_profile risk_profile NOT NULL,
    risk_score INTEGER CHECK (risk_score >= 1 AND risk_score <= 10),
    investment_experience VARCHAR(50),
    preferred_instruments JSONB,
    monthly_investment_capacity DECIMAL(15, 2),
    questionnaire_answers JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(family_profile_id)
);

-- 11. ZAKAT RECORDS
CREATE TYPE zakat_type AS ENUM ('MAL','PROFESSION','STOCK','FITRAH','TRADE','AGRICULTURE');

CREATE TABLE zakat_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    family_profile_id UUID NOT NULL REFERENCES family_profiles(id) ON DELETE CASCADE,
    zakat_type zakat_type NOT NULL,
    calculation_year INTEGER NOT NULL,
    calculation_month INTEGER,
    total_assets DECIMAL(15, 2),
    deductions DECIMAL(15, 2) DEFAULT 0,
    zakatable_amount DECIMAL(15, 2) NOT NULL,
    nisab_amount DECIMAL(15, 2) NOT NULL,
    zakat_amount DECIMAL(15, 2) NOT NULL,
    gold_price_per_gram DECIMAL(15, 2),
    is_above_nisab BOOLEAN NOT NULL,
    is_paid BOOLEAN DEFAULT FALSE,
    paid_date DATE,
    paid_to VARCHAR(500),
    calculation_detail JSONB,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12. CALCULATION HISTORY
CREATE TYPE calculator_type AS ENUM (
    'FINANCIAL_PLAN','INVESTMENT_PLAN','FINANCIAL_ANALYSIS',
    'HEALTH_CHECK','FAMILY_WEALTH','CASH_FLOW',
    'INFLATION','INVESTMENT_NEEDS','RETIREMENT_FUND',
    'INVESTMENT_RETURNS','ZAKAT','EMERGENCY_FUND',
    'EDUCATION_FUND','SHARIA_INSTALLMENT','INHERITANCE','HAJJ_UMRAH'
);

CREATE TABLE calculation_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    family_profile_id UUID NOT NULL REFERENCES family_profiles(id) ON DELETE CASCADE,
    calculator_type calculator_type NOT NULL,
    title VARCHAR(255),
    input_data JSONB NOT NULL,
    result_data JSONB NOT NULL,
    notes TEXT,
    is_saved BOOLEAN DEFAULT FALSE,
    is_favorite BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 13. RETIREMENT PLANS
CREATE TABLE retirement_plans (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    family_profile_id UUID NOT NULL REFERENCES family_profiles(id) ON DELETE CASCADE,
    current_age INTEGER NOT NULL,
    retirement_age INTEGER NOT NULL,
    life_expectancy INTEGER NOT NULL,
    monthly_expense DECIMAL(15, 2) NOT NULL,
    replacement_ratio DECIMAL(5, 4) NOT NULL,
    current_savings DECIMAL(15, 2) DEFAULT 0,
    inflation_rate DECIMAL(5, 4) NOT NULL,
    expected_return DECIMAL(5, 4) NOT NULL,
    total_needed DECIMAL(15, 2),
    monthly_saving_needed DECIMAL(15, 2),
    gap_amount DECIMAL(15, 2),
    scenario VARCHAR(20) DEFAULT 'MODERATE',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 14. EDUCATION PLANS
CREATE TABLE education_plans (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    family_profile_id UUID NOT NULL REFERENCES family_profiles(id) ON DELETE CASCADE,
    family_member_id UUID REFERENCES family_members(id) ON DELETE SET NULL,
    child_name VARCHAR(255) NOT NULL,
    child_current_age INTEGER NOT NULL,
    education_level education_level NOT NULL,
    target_year INTEGER NOT NULL,
    estimated_cost_today DECIMAL(15, 2) NOT NULL,
    estimated_cost_future DECIMAL(15, 2),
    inflation_rate_education DECIMAL(5, 4) DEFAULT 0.10,
    current_savings DECIMAL(15, 2) DEFAULT 0,
    monthly_saving_needed DECIMAL(15, 2),
    gap_amount DECIMAL(15, 2),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 15. GOLD PRICES (CACHE)
CREATE TABLE gold_prices (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    price_per_gram DECIMAL(15, 2) NOT NULL,
    source VARCHAR(100) DEFAULT 'manual',
    currency VARCHAR(3) DEFAULT 'IDR',
    fetched_at TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 16. APP SETTINGS
CREATE TABLE app_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    theme VARCHAR(20) DEFAULT 'light',
    language VARCHAR(5) DEFAULT 'id',
    currency VARCHAR(3) DEFAULT 'IDR',
    notification_zakat BOOLEAN DEFAULT TRUE,
    notification_goals BOOLEAN DEFAULT TRUE,
    notification_tips BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id)
);

-- AUTO-UPDATE TRIGGER
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply to all tables with updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_family_profiles_updated_at BEFORE UPDATE ON family_profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_family_members_updated_at BEFORE UPDATE ON family_members
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_incomes_updated_at BEFORE UPDATE ON incomes
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_expenses_updated_at BEFORE UPDATE ON expenses
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_assets_updated_at BEFORE UPDATE ON assets
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_liabilities_updated_at BEFORE UPDATE ON liabilities
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_goals_updated_at BEFORE UPDATE ON financial_goals
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_investment_profiles_updated_at BEFORE UPDATE ON investment_profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_retirement_updated_at BEFORE UPDATE ON retirement_plans
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_education_updated_at BEFORE UPDATE ON education_plans
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_settings_updated_at BEFORE UPDATE ON app_settings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```
