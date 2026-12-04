# Gabira Portal — Comprehensive Backend Architecture & Implementation Analysis

> **Purpose of this document:** Provide a complete, self-contained technical blueprint for building the **Gabira Giving Portal** Spring Boot + PostgreSQL backend and integrating it with the existing ReactJS frontend. It is written so any developer or LLM can pick up and implement the backend cleanly while satisfying every requirement of the **Individual Full-Stack Web Application Project** rubric (40 marks).

---

## 1. Project Goal & Problem Statement

### 1.1 Project Title & Purpose
**Gabira Giving Portal** (*"Gabira"* — Kinyarwanda for *give/share*) is a full-stack charitable giving web application connecting individual **Donors** in Rwanda with verified **Charity Organizations**.

### 1.2 Problem Addressed
Local charitable giving often lacks a centralized, transparent way for donors to discover vetted Rwandan organizations, pledge one-time or recurring contributions in RWF, and track whether their pledges have been completed—while charities lack a lightweight portal to monitor incoming pledges, donor engagement, and fulfillment status.

### 1.3 Intended Users
1. **Public Visitors:** Browse featured causes, view live platform impact statistics (total RWF pledged/donated, active donors, registered charities), learn about Gabira, and submit contact inquiries.
2. **Donors:** Register/log in, view personal giving statistics, create new donation pledges (one-time or monthly), **edit/update** pending pledges, **delete/cancel** pledges, and track pledge status (`PENDING` / `COMPLETED`).
3. **Charities (NGOs):** Register/log in with their NGO registration number and category, view donations received, see top donors ranked by total contribution, and **mark pending pledges as completed** (fulfillment update).
4. **Administrators (Admins):** Access the portal via the dedicated **Admin** button in the navigation bar, log in as an Admin, oversee all users (Donors, Charities, and other Admins), inspect all Donations and Contact Messages, view platform-wide analytical summaries, generate reports, and export datasets as CSV.

---

## 2. Current Workspace Audit

| Area | Path | Current State | Gaps / Required Work |
| :--- | :--- | :--- | :--- |
| **Frontend** | `Gabira-portal_React/gabira-portal` | React 19 + Vite + `react-router-dom`. Has `Home`, `About`, `Contact`, `Login`, `Register`, `DonorDashboard`, `CharityDashboard`. | Currently reads static `public/data/users.json` & `donations.json` and writes to `localStorage`/`sessionStorage`. Lacks **Update** and **Delete** UI actions for full CRUD, and lacks the **Admin** button, `AdminLogin`, and `AdminDashboard` pages. Needs `dataService.js` & `AuthContext.jsx` migrated to REST API calls. |
| **Backend** | `gabira-portal-Backend` | Spring Initializr scaffold: Spring Boot `4.2.0`, Java `21`, `spring-boot-starter-data-jpa`, `spring-boot-starter-webmvc`, `postgresql` runtime driver. Only `GabiraPortalApplication.java` exists. | Missing database config (`application.properties`), `model/`, `repository/`, `service/`, `controller/`, `dto/`, `exception/`, `config/` (CORS), and SQL setup/seed scripts. |

---

## 3. Technology Stack & Architecture

| Layer | Technology | Responsibility |
| :--- | :--- | :--- |
| **Frontend** | React 19 (JSX, functional components, hooks, `react-router-dom`, CSS) | UI rendering, client-side routing, forms, validation, state management, user feedback. |
| **Communication** | HTTP / REST (`fetch` API in `dataService.js`) | JSON request/response exchange with Spring Boot endpoints; CORS enabled for Vite dev server (`http://localhost:5173`). |
| **Backend** | Java 21 + Spring Boot 4.2.0 (`spring-boot-starter-webmvc`) | REST controllers, request/response DTOs, Jakarta Bean Validation (`@Valid`), global exception handling. |
| **Persistence** | Spring Data JPA / Hibernate (`spring-boot-starter-data-jpa`) | ORM entity mapping (`@Entity`), relationships (`@ManyToOne`, `@OneToMany`), repository interfaces (`JpaRepository`). |
| **Database** | PostgreSQL | Relational storage with foreign keys, unique constraints, and SQL initialization/seed scripts. |

### Layered Backend Architecture
```
React Frontend (localhost:5173)
        │  HTTP/JSON (REST)
        ▼
Controller Layer  (@RestController, @RequestMapping("/api/..."), @Valid)
        │  DTOs
        ▼
Service Layer     (@Service, @Transactional, business rules & DTO mapping)
        │  JPA Entities
        ▼
Repository Layer  (JpaRepository<Entity, ID>, derived/custom queries)
        │  JDBC / Hibernate
        ▼
PostgreSQL DB     (donors, charities, donations, contact_messages)
```

---

## 4. Use Cases & Functional Requirements

### 4.1 Use Case Diagram

```mermaid
flowchart LR
    Visitor([Public Visitor])
    Donor([Donor])
    Charity([Charity])
    Admin([Admin])

    subgraph Gabira Portal System
        UC1["View Platform Stats & Causes"]
        UC2["Submit Contact Message"]
        UC3["Register / Login"]
        UC4["Create Donation Pledge"]
        UC5["View Personal Donation History"]
        UC6["Update / Edit Pending Pledge"]
        UC7["Delete / Cancel Pledge"]
        UC8["View Received Donations & Top Donors"]
        UC9["Update Pledge Status (Complete/Pending)"]
        UC10["Admin Login (via Admin Button)"]
        UC11["View All Donors, Charities & Admins"]
        UC12["View All Donations & Contact Messages"]
        UC13["View Dashboard Analytics & Generate Reports"]
        UC14["Export Data as CSV"]
    end

    Visitor --> UC1
    Visitor --> UC2
    Visitor --> UC3
    Donor --> UC3
    Donor --> UC4
    Donor --> UC5
    Donor --> UC6
    Donor --> UC7
    Charity --> UC3
    Charity --> UC8
    Charity --> UC9
    Admin --> UC10
    Admin --> UC11
    Admin --> UC12
    Admin --> UC13
    Admin --> UC14
```

### 4.2 Functional Requirements (Mapped to Assessment Rubric)

| ID | Requirement | Primary Actor | API / Layer Coverage |
| :--- | :--- | :--- | :--- |
| **FR-1** | **Account Registration & Login** for both Donors and Charities (role-based). | Donor, Charity | `POST /api/auth/register`, `POST /api/auth/login` |
| **FR-2** | **Public Platform Summary & Charity Directory** (list charities for dropdown & home stats). | Visitor, Donor | `GET /api/charities`, `GET /api/stats` |
| **FR-3** | **Create Donation Pledge (C in CRUD)** with charity selection, amount (1,000–10,000,000 RWF), frequency (`ONCE`/`MONTHLY`), and optional note. | Donor | `POST /api/donations` |
| **FR-4** | **Read Donations (R in CRUD)** filtered by donor ID, charity ID, or all donations. | Donor, Charity | `GET /api/donations`, `GET /api/donations/donor/{donorId}`, `GET /api/donations/charity/{charityId}` |
| **FR-5** | **Update Donation (U in CRUD)**: Donor can edit amount/frequency/note of a `PENDING` pledge; Charity can update status (`PENDING` ↔ `COMPLETED`). | Donor, Charity | `PUT /api/donations/{id}`, `PATCH /api/donations/{id}/status` |
| **FR-6** | **Delete Donation (D in CRUD)**: Donor can delete/cancel a pledge. | Donor | `DELETE /api/donations/{id}` |
| **FR-7** | **Charity Top Donors Summary**: Aggregate total amount & gift count per donor for a charity. | Charity | `GET /api/charities/{charityId}/top-donors` (or computed from `GET /api/donations/charity/{charityId}`) |
| **FR-8** | **Contact Form Persistence**: Store contact inquiries in PostgreSQL. | Visitor | `POST /api/contact`, `GET /api/contact` |
| **FR-9** | **Input Validation & Error Handling**: Return structured `400 Bad Request`, `401 Unauthorized`, `404 Not Found`, and `409 Conflict` JSON responses. | All | `@Valid` + `@RestControllerAdvice` |
| **FR-10** | **Admin Authentication**: Dedicated **Admin** button leading to Admin login; verifies `Admin` credentials and creates an `admin` session. | Admin | `POST /api/auth/login` (`role: "admin"`) |
| **FR-11** | **Admin Full-Platform Visibility**: View all Donors, Charities, other Admins, Donations, and Contact Messages (plus create new Admins or manage records). | Admin | `GET /api/admin/users`, `GET /api/admin/admins`, `POST /api/admin/admins`, `GET /api/donations`, `GET /api/contact` |
| **FR-12** | **Admin Dashboard Analytics & Report Generation**: View aggregated KPIs (total/completed/pending RWF, counts by role, category breakdown, top charities/donors) and generate filtered/printable summary reports (by date range, status, or category). | Admin | `GET /api/admin/dashboard`, `GET /api/admin/reports` |
| **FR-13** | **CSV Data Export**: Export Donors, Charities, Admins, Donations, or Contact Messages as downloadable `.csv` files. | Admin | `GET /api/admin/export/{resource}` (`text/csv`) |

---

## 5. Entities, Attributes & Relationships

### 5.1 Entity-Relationship Diagram

```mermaid
erDiagram
    DONOR ||--o{ DONATION : "makes"
    CHARITY ||--o{ DONATION : "receives"

    DONOR {
        Long id PK
        String name
        String email UK
        String password
        String phone
        LocalDate joinedDate
    }

    CHARITY {
        Long id PK
        String name
        String regNumber UK
        String email UK
        String password
        String category
        LocalDate joinedDate
    }

    DONATION {
        Long id PK
        Long donorId FK
        Long charityId FK
        BigDecimal amount
        LocalDate donationDate
        DonationStatus status
        DonationFrequency frequency
        String note
    }

    CONTACT_MESSAGE {
        Long id PK
        String name
        String email
        String subject
        String message
        LocalDateTime createdAt
    }

    ADMIN {
        Long id PK
        String name
        String email UK
        String password
        String roleTitle
        LocalDate joinedDate
    }
```

> **Design Note on IDs:** The existing mock JSON used string IDs (`"d1"`, `"c1"`). Using auto-generated `Long` primary keys (`@GeneratedValue(strategy = GenerationType.IDENTITY)`) is standard in Spring Data JPA + PostgreSQL and cleanly satisfies the JPA `@Entity` + `@Id` rubric criteria. The React frontend only compares IDs dynamically from API responses, so migrating to numeric `Long` IDs requires zero hardcoded ID assumptions once `users.json` / `donations.json` are replaced by API calls.

### 5.2 Detailed Entity Specifications

#### 1. `Donor` (`donors` table)
| Field | Java Type | DB Column | Constraints / Annotations |
| :--- | :--- | :--- | :--- |
| `id` | `Long` | `id` | `@Id`, `@GeneratedValue(strategy = GenerationType.IDENTITY)` |
| `name` | `String` | `name` | `@Column(nullable = false, length = 100)` |
| `email` | `String` | `email` | `@Column(nullable = false, unique = true, length = 150)` |
| `password` | `String` | `password` | `@Column(nullable = false)` *(stored hashed or plain for demo; BCrypt or SHA-256 recommended—never return in JSON responses)* |
| `phone` | `String` | `phone` | `@Column(nullable = false, length = 20)` (matches `07XXXXXXXX`) |
| `joinedDate` | `LocalDate` | `joined_date` | `@Column(nullable = false)` (default `LocalDate.now()` on create) |
| `donations` | `List<Donation>` | — | `@OneToMany(mappedBy = "donor", cascade = CascadeType.ALL, orphanRemoval = true)` `@JsonIgnore` |

#### 2. `Charity` (`charities` table)
| Field | Java Type | DB Column | Constraints / Annotations |
| :--- | :--- | :--- | :--- |
| `id` | `Long` | `id` | `@Id`, `@GeneratedValue(strategy = GenerationType.IDENTITY)` |
| `name` | `String` | `name` | `@Column(nullable = false, length = 150)` |
| `regNumber` | `String` | `reg_number` | `@Column(name = "reg_number", nullable = false, unique = true, length = 50)` |
| `email` | `String` | `email` | `@Column(nullable = false, unique = true, length = 150)` |
| `password` | `String` | `password` | `@Column(nullable = false)` *(excluded from response DTOs)* |
| `category` | `String` | `category` | `@Column(nullable = false, length = 80)` (e.g., `Child Welfare`, `Environment`) |
| `joinedDate` | `LocalDate` | `joined_date` | `@Column(nullable = false)` |
| `donations` | `List<Donation>` | — | `@OneToMany(mappedBy = "charity", cascade = CascadeType.ALL, orphanRemoval = true)` `@JsonIgnore` |

#### 3. `Donation` (`donations` table) — *Core CRUD Entity*
| Field | Java Type | DB Column | Constraints / Annotations |
| :--- | :--- | :--- | :--- |
| `id` | `Long` | `id` | `@Id`, `@GeneratedValue(strategy = GenerationType.IDENTITY)` |
| `donor` | `Donor` | `donor_id` | `@ManyToOne(fetch = FetchType.LAZY, optional = false)` `@JoinColumn(name = "donor_id", nullable = false)` |
| `charity` | `Charity` | `charity_id` | `@ManyToOne(fetch = FetchType.LAZY, optional = false)` `@JoinColumn(name = "charity_id", nullable = false)` |
| `amount` | `BigDecimal` | `amount` | `@Column(nullable = false, precision = 12, scale = 2)` (validated `1000` to `10000000`) |
| `donationDate` | `LocalDate` | `donation_date` | `@Column(name = "donation_date", nullable = false)` |
| `status` | `DonationStatus` | `status` | `@Enumerated(EnumType.STRING)` `@Column(nullable = false, length = 20)` (`PENDING`, `COMPLETED`) |
| `frequency` | `DonationFrequency` | `frequency` | `@Enumerated(EnumType.STRING)` `@Column(nullable = false, length = 20)` (`ONCE`, `MONTHLY`) |
| `note` | `String` | `note` | `@Column(length = 500)` |

#### 4. `ContactMessage` (`contact_messages` table) — *Supporting Entity*
| Field | Java Type | DB Column | Constraints / Annotations |
| :--- | :--- | :--- | :--- |
| `id` | `Long` | `id` | `@Id`, `@GeneratedValue(strategy = GenerationType.IDENTITY)` |
| `name` | `String` | `name` | `@Column(nullable = false, length = 60)` |
| `email` | `String` | `email` | `@Column(nullable = false, length = 150)` |
| `subject` | `String` | `subject` | `@Column(nullable = false, length = 80)` |
| `message` | `String` | `message` | `@Column(nullable = false, length = 800)` |
| `createdAt` | `LocalDateTime` | `created_at` | `@Column(name = "created_at", nullable = false)` |

#### 5. `Admin` (`admins` table) — *Platform Administration Entity*
| Field | Java Type | DB Column | Constraints / Annotations |
| :--- | :--- | :--- | :--- |
| `id` | `Long` | `id` | `@Id`, `@GeneratedValue(strategy = GenerationType.IDENTITY)` |
| `name` | `String` | `name` | `@Column(nullable = false, length = 100)` |
| `email` | `String` | `email` | `@Column(nullable = false, unique = true, length = 150)` |
| `password` | `String` | `password` | `@Column(nullable = false)` *(excluded from all response DTOs)* |
| `roleTitle` | `String` | `role_title` | `@Column(name = "role_title", nullable = false, length = 80)` (e.g., `"Super Admin"`, `"Operations Admin"`) |
| `joinedDate` | `LocalDate` | `joined_date` | `@Column(name = "joined_date", nullable = false)` |

---

## 6. Backend Package & Class Plan (`com.auca.gabira_portal`)

```text
src/main/java/com/auca/gabira_portal/
├── GabiraPortalApplication.java
├── config/
│   └── CorsConfig.java                  # Allow React dev origin (http://localhost:5173)
├── model/
│   ├── Donor.java
│   ├── Charity.java
│   ├── Admin.java
│   ├── Donation.java
│   ├── DonationStatus.java              # Enum: PENDING, COMPLETED
│   ├── DonationFrequency.java           # Enum: ONCE, MONTHLY
│   └── ContactMessage.java
├── dto/
│   ├── AuthLoginRequest.java            # role ("donor" | "charity" | "admin"), email, password
│   ├── AuthRegisterRequest.java         # role, name, email, password, phone, regNumber, category
│   ├── AuthResponse.java                # role, id, name, email
│   ├── DonorSummaryDto.java             # id, name, email, phone, joinedDate
│   ├── CharitySummaryDto.java           # id, name, regNumber, email, category, joinedDate
│   ├── AdminSummaryDto.java             # id, name, email, roleTitle, joinedDate
│   ├── CreateAdminRequest.java          # name, email, password, roleTitle
│   ├── AdminUsersDto.java               # donors, charities, admins
│   ├── AdminDashboardDto.java           # KPIs: total/completed/pending RWF, counts, category & top charity/donor breakdowns
│   ├── AdminReportDto.java              # generatedAt, filters, totals, filteredDonations
│   ├── DonationRequest.java             # donorId, charityId, amount, frequency, note
│   ├── DonationUpdateRequest.java       # amount, frequency, note, status (optional)
│   ├── DonationResponse.java            # id, donorId, donorName, charityId, charityName, amount, date, status, frequency, note
│   ├── PlatformStatsDto.java            # totalAmount, donorCount, charityCount
│   ├── ContactMessageRequest.java       # name, email, subject, message
│   └── ApiErrorResponse.java            # timestamp, status, error, message, fieldErrors
├── repository/
│   ├── DonorRepository.java
│   ├── CharityRepository.java
│   ├── AdminRepository.java
│   ├── DonationRepository.java
│   └── ContactMessageRepository.java
├── service/
│   ├── AuthService.java
│   ├── CharityService.java
│   ├── DonationService.java
│   ├── ContactService.java
│   └── AdminService.java
├── controller/
│   ├── AuthController.java
│   ├── CharityController.java
│   ├── DonationController.java
│   ├── ContactController.java
│   └── AdminController.java
└── exception/
    ├── ResourceNotFoundException.java
    ├── DuplicateResourceException.java
    ├── InvalidCredentialsException.java
    ├── BadRequestException.java
    └── GlobalExceptionHandler.java
```

> **Dependency Note (`pom.xml`):** Add `spring-boot-starter-validation` so `@Valid`, `@NotBlank`, `@Email`, `@Min`, `@Max`, `@Size`, and `@Pattern` work out of the box in Spring Boot 4.

---

### 6.1 Repository Layer Plan

1. **`DonorRepository extends JpaRepository<Donor, Long>`**
   - `Optional<Donor> findByEmailIgnoreCase(String email);`
   - `boolean existsByEmailIgnoreCase(String email);`

2. **`CharityRepository extends JpaRepository<Charity, Long>`**
   - `Optional<Charity> findByEmailIgnoreCase(String email);`
   - `boolean existsByEmailIgnoreCase(String email);`
   - `boolean existsByRegNumberIgnoreCase(String regNumber);`

3. **`DonationRepository extends JpaRepository<Donation, Long>`**
   - `List<Donation> findByDonorIdOrderByDonationDateDescIdDesc(Long donorId);`
   - `List<Donation> findByCharityIdOrderByDonationDateDescIdDesc(Long charityId);`
   - `List<Donation> findAllByOrderByDonationDateDescIdDesc();`
   - `@Query("SELECT COALESCE(SUM(d.amount), 0) FROM Donation d")` `BigDecimal sumTotalAmount();`

4. **`ContactMessageRepository extends JpaRepository<ContactMessage, Long>`**
   - `List<ContactMessage> findAllByOrderByCreatedAtDesc();`

5. **`AdminRepository extends JpaRepository<Admin, Long>`**
   - `Optional<Admin> findByEmailIgnoreCase(String email);`
   - `boolean existsByEmailIgnoreCase(String email);`

---

### 6.2 Service Layer Plan

1. **`AuthService`**
   - `login(AuthLoginRequest req)`: Checks `role` (`"donor"`, `"charity"`, or `"admin"`), looks up by email (case-insensitive) in the corresponding repository, verifies password, throws `InvalidCredentialsException` (401) if invalid, returns `AuthResponse`.
   - `register(AuthRegisterRequest req)`: Supports public registration for `"donor"` and `"charity"` (admin accounts are created via `AdminService` by an existing admin or seeded at startup). Validates role-specific fields (`phone` for donor; `regNumber` & `category` for charity), checks duplicate email/regNumber (throws `DuplicateResourceException` 409), saves entity with `joinedDate = LocalDate.now()`, returns `AuthResponse`.

2. **`CharityService`**
   - `getAllCharities()`: Returns `List<CharitySummaryDto>` (never exposes `password`).
   - `getCharityById(Long id)`: Returns `CharitySummaryDto` or throws `ResourceNotFoundException`.
   - `getPlatformStats()`: Aggregates `DonationRepository.sumTotalAmount()`, `DonorRepository.count()`, `CharityRepository.count()` into `PlatformStatsDto`.

3. **`DonationService`** *(Full CRUD)*
   - `getAllDonations()`, `getDonationsByDonor(Long donorId)`, `getDonationsByCharity(Long charityId)`, `getDonationById(Long id)`: Maps `Donation` entities to `DonationResponse` DTOs (including `donorName` and `charityName` so the React table renders directly without extra lookups).
   - `createDonation(DonationRequest req)`: Fetches `Donor` and `Charity` (404 if missing), validates `amount` (`1000 <= amount <= 10000000`), sets `donationDate = LocalDate.now()`, `status = DonationStatus.PENDING`, saves and returns `DonationResponse`.
   - `updateDonation(Long id, DonationUpdateRequest req)`: Fetches existing `Donation` (404 if missing). If `PENDING`, allows updating `amount`, `frequency`, `note` (and `charityId` if provided). Rejects editing amount/details if already `COMPLETED` (`BadRequestException` 400).
   - `updateDonationStatus(Long id, DonationStatus status)`: Allows charity to toggle/mark a pledge `COMPLETED` or `PENDING`.
   - `deleteDonation(Long id)`: Verifies existence (404 if missing) and deletes the record.

4. **`ContactService`**
   - `submitMessage(ContactMessageRequest req)`: Saves `ContactMessage` with `createdAt = LocalDateTime.now()`.
   - `getAllMessages()`: Lists submitted messages ordered newest-first.

5. **`AdminService`**
   - `getAllUsers()`: Returns `AdminUsersDto` containing all `DonorSummaryDto`, `CharitySummaryDto`, and `AdminSummaryDto` lists (passwords stripped).
   - `createAdmin(CreateAdminRequest req)`: Creates a new `Admin` account (checks duplicate email → 409 Conflict).
   - `getDashboardAnalytics()`: Computes and returns `AdminDashboardDto` with:
     - Counts: `totalDonors`, `totalCharities`, `totalAdmins`, `totalDonations`, `completedDonationsCount`, `pendingDonationsCount`, `totalContactMessages`.
     - Financial totals: `totalAmountRwf`, `completedAmountRwf`, `pendingAmountRwf`.
     - Breakdowns: donations by charity category, top charities by received amount, top donors by donated amount.
   - `generateReport(LocalDate startDate, LocalDate endDate, DonationStatus status, String category)`: Filters donations by optional date range, status, and charity category, returning `AdminReportDto` (summary totals + matching `DonationResponse` rows + `generatedAt` timestamp).
   - `exportCsv(String resource)`: Generates RFC-4180 CSV content (properly escaping quotes/commas) for `"donations"`, `"donors"`, `"charities"`, `"admins"`, or `"messages"`.

---

### 6.3 Controller Layer & REST API Endpoints

| Controller | Method | Endpoint | Request Body | Response (`Status`) | Purpose |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `AuthController` | `POST` | `/api/auth/login` | `AuthLoginRequest` | `AuthResponse` (`200`) | Donor or Charity login |
| `AuthController` | `POST` | `/api/auth/register` | `AuthRegisterRequest` | `AuthResponse` (`201`) | Donor or Charity registration |
| `CharityController` | `GET` | `/api/charities` | — | `List<CharitySummaryDto>` (`200`) | List all charities (for pledge dropdown) |
| `CharityController` | `GET` | `/api/stats` | — | `PlatformStatsDto` (`200`) | Home page total, donor & charity counts |
| `DonationController` | `GET` | `/api/donations` | — | `List<DonationResponse>` (`200`) | Read all donations |
| `DonationController` | `GET` | `/api/donations/{id}` | — | `DonationResponse` (`200`) | Read single donation |
| `DonationController` | `GET` | `/api/donations/donor/{donorId}` | — | `List<DonationResponse>` (`200`) | Read donor's donations |
| `DonationController` | `GET` | `/api/donations/charity/{charityId}` | — | `List<DonationResponse>` (`200`) | Read charity's received donations |
| `DonationController` | `POST` | `/api/donations` | `DonationRequest` | `DonationResponse` (`201`) | **Create** new pledge |
| `DonationController` | `PUT` | `/api/donations/{id}` | `DonationUpdateRequest` | `DonationResponse` (`200`) | **Update** pledge details |
| `DonationController` | `PATCH` | `/api/donations/{id}/status` | `{"status": "COMPLETED"}` | `DonationResponse` (`200`) | **Update** pledge status |
| `DonationController` | `DELETE` | `/api/donations/{id}` | — | `204 No Content` | **Delete** pledge |
| `ContactController` | `POST` | `/api/contact` | `ContactMessageRequest` | `ContactMessage` (`201`) | Save contact inquiry |
| `ContactController` | `GET` | `/api/contact` | — | `List<ContactMessage>` (`200`) | List all contact messages (for Admin) |
| `AdminController` | `GET` | `/api/admin/users` | — | `AdminUsersDto` (`200`) | View all Donors, Charities, and Admins |
| `AdminController` | `POST` | `/api/admin/admins` | `CreateAdminRequest` | `AdminSummaryDto` (`201`) | Create a new Admin user |
| `AdminController` | `GET` | `/api/admin/dashboard` | — | `AdminDashboardDto` (`200`) | Brief dashboard analytics & KPIs |
| `AdminController` | `GET` | `/api/admin/reports` | Query params: `startDate`, `endDate`, `status`, `category` | `AdminReportDto` (`200`) | Generate filtered summary report |
| `AdminController` | `GET` | `/api/admin/export/{resource}` | Path: `donations\|donors\|charities\|admins\|messages` | `text/csv` attachment (`200`) | Export selected dataset as CSV |

---

### 6.4 Exception Handling (`GlobalExceptionHandler`)

Annotated with `@RestControllerAdvice` to return consistent JSON errors (`ApiErrorResponse`):
- `MethodArgumentNotValidException` → `400 Bad Request` with `fieldErrors` map (e.g., `{"amount": "Amount must be at least 1000 RWF"}`).
- `ResourceNotFoundException` → `404 Not Found`.
- `DuplicateResourceException` → `409 Conflict` (e.g., duplicate email or NGO registration number).
- `InvalidCredentialsException` → `401 Unauthorized`.
- `BadRequestException` → `400 Bad Request`.

---

## 7. Frontend-to-Backend Integration Plan (`Gabira-portal_React`)

To satisfy **Assessment Area 6 (Full-stack integration and CRUD)**, the React app must communicate with Spring Boot instead of `localStorage` / static JSON:

1. **`src/services/dataService.js`**:
   - Define `const API_BASE_URL = "http://localhost:8080/api";`
   - Replace `loadAllUsers()` / `saveExtraUser()` with `fetchCharities()`, `fetchPlatformStats()`, `loginUser()`, `registerUser()`.
   - Replace `loadDonations()` / `saveExtraDonation()` with:
     - `fetchDonorDonations(donorId)` (`GET /api/donations/donor/{donorId}`)
     - `fetchCharityDonations(charityId)` (`GET /api/donations/charity/{charityId}`)
     - `createDonation(payload)` (`POST /api/donations`)
     - `updateDonation(id, payload)` (`PUT /api/donations/{id}`)
     - `updateDonationStatus(id, status)` (`PATCH /api/donations/{id}/status`)
     - `deleteDonation(id)` (`DELETE /api/donations/{id}`)
     - `submitContactMessage(payload)` (`POST /api/contact`)
     - Admin API helpers: `fetchAdminUsers()`, `createAdminUser(payload)`, `fetchAdminDashboard()`, `fetchAdminReport(params)`, `getAdminExportUrl(resource)` (or `downloadAdminCsv(resource)`).
2. **`src/context/AuthContext.jsx`**:
   - Call `POST /api/auth/login` (supporting `donor`, `charity`, and `admin` roles) and `POST /api/auth/register`; store returned `{ role, id, name, email }` in `sessionStorage`.
3. **`src/components/Header.jsx` & `src/App.jsx`**:
   - Add an **Admin** button/link (`<NavLink to="/admin-login">Admin</NavLink>`) in `Header.jsx` so administrators first press **Admin** and then log in on `/admin-login`.
   - Update `dashboardPath` in `Header.jsx` to route `role === "admin"` to `/admin-dashboard`.
   - Add `<Route path="admin-login" element={<AdminLogin />} />` and `<Route path="admin-dashboard" element={<ProtectedRoute expectedRole="admin"><AdminDashboard /></ProtectedRoute>} />` in `App.jsx`.
4. **`src/pages/AdminLogin.jsx` & `src/pages/AdminDashboard.jsx`** *(New Pages)*:
   - `AdminLogin.jsx`: Dedicated Admin login form (`role = "admin"`) redirecting to `/admin-dashboard` on success.
   - `AdminDashboard.jsx`:
     - **Brief Dashboard Analysis**: Stat cards & breakdown tables/charts from `GET /api/admin/dashboard` (total RWF, completed vs. pending RWF, donor/charity/admin/message counts, top charities & category breakdown).
     - **Visibility Tabs**: Tabbed views for **Donors**, **Charities**, **Admins** (including a form to add a new Admin), **Donations**, and **Contact Messages**.
     - **Report Generator**: Filter controls (date range, status, category) calling `GET /api/admin/reports`, displaying a structured summary report with a print/download action.
     - **CSV Export Buttons**: One-click CSV export for Donations, Donors, Charities, Admins, and Contact Messages via `GET /api/admin/export/{resource}`.
5. **`src/pages/DonorDashboard.jsx`**:
   - Add **Edit** button on `PENDING` rows (populates the pledge form or inline edit state and calls `PUT /api/donations/{id}`).
   - Add **Delete** button on rows (with confirmation, calls `DELETE /api/donations/{id}`).
   - Show API success and error feedback messages.
6. **`src/pages/CharityDashboard.jsx`**:
   - Add **Mark Completed** action button on `PENDING` rows (calls `PATCH /api/donations/{id}/status`).
7. **`src/pages/Home.jsx` & `src/pages/Contact.jsx`**:
   - `Home.jsx` fetches `GET /api/stats` for live totals.
   - `Contact.jsx` posts form data to `POST /api/contact` and displays server validation/errors if any.

---

## 8. Database Setup & Configuration Plan

### 8.1 PostgreSQL Setup
Create the database in PostgreSQL:
```sql
CREATE DATABASE gabira_portal;
```

### 8.2 `application.properties`
```properties
spring.application.name=gabira-portal
server.port=8080

# PostgreSQL Connection
spring.datasource.url=jdbc:postgresql://localhost:5432/gabira_portal
spring.datasource.username=postgres
spring.datasource.password=${DB_PASSWORD:postgres}
spring.datasource.driver-class-name=org.postgresql.Driver

# JPA / Hibernate
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

# Seed script execution (optional if using data.sql after schema creation)
spring.jpa.defer-datasource-initialization=true
spring.sql.init.mode=always
```

### 8.3 SQL Seed Script (`schema.sql` / `data.sql` or `DataSeeder.java`)
Seed the initial demo accounts and donations matching the existing frontend hints (`alice@example.com` / `Alice123`, `jean@example.com` / `Jean123`, `hope@example.org` / `Hope123`, `water@example.org` / `Water123`, plus an initial Admin account e.g. `admin@gabiragiving.rw` / `Admin123`, and the 5 initial donations) using idempotent checks (e.g., a `CommandLineRunner` `DataSeeder` that inserts only if `donorRepository.count() == 0` / `adminRepository.count() == 0`), plus provide a standalone `database/setup.sql` script for the submission requirements.

---

## 9. Step-by-Step Implementation Checklist

1. **Dependencies & Config:** Add `spring-boot-starter-validation` to `pom.xml`; configure PostgreSQL in `application.properties`; add `CorsConfig.java`.
2. **Entities & Enums:** Implement `Donor`, `Charity`, `Admin`, `Donation`, `DonationStatus`, `DonationFrequency`, `ContactMessage`.
3. **Repositories:** Implement `DonorRepository`, `CharityRepository`, `AdminRepository`, `DonationRepository`, `ContactMessageRepository`.
4. **DTOs & Exceptions:** Implement request/response DTOs (including Admin dashboard, report, and user summary DTOs) and `GlobalExceptionHandler`.
5. **Services:** Implement `AuthService`, `CharityService`, `DonationService`, `ContactService`, `AdminService` (including analytics, report generation, and CSV export).
6. **Controllers:** Implement `AuthController`, `CharityController`, `DonationController`, `ContactController`, `AdminController`.
7. **Seed Data & SQL Script:** Add `DataSeeder` + `database/setup.sql`.
8. **Verify Backend:** Run `./mvnw spring-boot:run` and test all CRUD, Admin, report, CSV export, and validation endpoints.
9. **Integrate Frontend:** Update `dataService.js`, `AuthContext.jsx`, `Header.jsx`, `App.jsx`, `DonorDashboard.jsx`, `CharityDashboard.jsx`, `Home.jsx`, `Contact.jsx`, and create `AdminLogin.jsx` & `AdminDashboard.jsx`; test end-to-end in the browser.
10. **Documentation:** Update root `README.md` with setup/run instructions and capture screenshots for submission.
