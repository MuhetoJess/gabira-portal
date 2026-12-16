# Gabira Portal — Web Technology Final Project

- Author: Muheto Rutayisire Jess
- Student ID: 26481
- Course: Web Technology and the Internet
- Date: December 16th, 2026
- GitHub repo link : [MuhetoJess/gabira-portal](https://github.com/MuhetoJess/gabira-portal)

Gabira Portal is a full-stack web application designed to connect donors with verified local charities across Rwanda. Donors can explore featured humanitarian causes, make one-time or monthly pledges, and track their giving history. Charities and administrators can monitor incoming donations, manage user accounts, view live platform statistics, and export detailed reporting.

---

## Table of Contents

- [Gabira Portal — Web Technology Final Project](#gabira-portal--web-technology-final-project)
  - [Table of Contents](#table-of-contents)
  - [Project Overview](#project-overview)
  - [Architecture \& Technologies](#architecture--technologies)
    - [Frontend](#frontend)
    - [Backend](#backend)
  - [Project Structure](#project-structure)
  - [Prerequisites](#prerequisites)
  - [Database Configuration](#database-configuration)
  - [Running the Backend Application](#running-the-backend-application)
  - [Running the Frontend Application](#running-the-frontend-application)
  - [Features \& CRUD Operations](#features--crud-operations)
  - [Project Documentation and Screenshots](#project-documentation-and-screenshots)
  - [License \& Credits](#license--credits)

---

## Project Overview

- **Platform Title**: Gabira Portal
- **Target Audience**: Generous donors, non-profit charity organizations, and platform administrators.
- **Core Purpose**: Facilitate transparent, accountable giving for climate resilience, child nutrition, clean water, STEM education, and community health initiatives in Rwanda.

---

## Architecture & Technologies

### Frontend

- **Framework**: React 19 (via Vite)
- **Routing**: React Router (`react-router-dom` v7)
- **HTTP Client**: Axios
- **Styling**: Vanilla CSS (Custom design system with responsive layouts & cards)

### Backend

- **Framework**: Java 21 & Spring Boot 3.x / 4.x (`spring-boot-starter-webmvc`)
- **Data Access**: Spring Data JPA (`spring-boot-starter-data-jpa`, Hibernate ORM)
- **Database**: PostgreSQL

---

## Project Structure

```text
gabira-portal/
├── Gabira-portal_React/         # React Frontend Application
│   ├── public/                  # Static assets and cause images
│   ├── src/
│   │   ├── components/          # Header, Footer, Layout, ProtectedRoute
│   │   ├── context/             # AuthContext (Role & session handling)
│   │   ├── pages/               # Home, CauseArticle, Login, Register, Dashboards
│   │   ├── services/            # dataService.js (Axios REST API calls)
│   │   ├── App.jsx              # Application router setup
│   │   └── index.css            # Global styling
│   └── package.json
│
└── gabira-portal-Backend/       # Spring Boot Backend Application
    ├── src/
    │   ├── main/
    │   │   ├── java/com/auca/gabira_portal/
    │   │   │   ├── config/      # CorsConfig, DataSeeder
    │   │   │   ├── controller/  # REST API Controllers
    │   │   │   ├── dto/         # Request & Response DTOs
    │   │   │   ├── exception/   # GlobalExceptionHandler & custom exceptions
    │   │   │   ├── model/       # JPA Entities (Donor, Charity, Admin, Donation, ContactMessage)
    │   │   │   ├── repository/  # Spring Data JPA Repositories
    │   │   │   └── service/     # Business logic layer
    │   │   └── resources/
    │   │       └── application.properties
    └── pom.xml
```

---

## Prerequisites

Before starting, ensure you have the following installed on your environment:

1. **Java Development Kit (JDK 21)** or higher
2. **Node.js** (v18+ recommended) & **npm**
3. **PostgreSQL** relational database server
4. **Apache Maven** (or use the included Maven wrapper `./mvnw` / `mvnw.cmd`)

---

## Database Configuration

1. **Start PostgreSQL Server**: Make sure your local PostgreSQL service is running on default port `5432`.
2. **Create Database**:

   ```sql
   CREATE DATABASE "gabira-portal-db";
   ```

3. **Verify Settings**: Check `gabira-portal-Backend/src/main/resources/application.properties` matches your PostgreSQL credentials:

   ```properties
   spring.application.name=gabira-portal
   spring.datasource.url=jdbc:postgresql://localhost:5432/gabira-portal-db
   spring.datasource.username=postgres
   spring.datasource.password=postgresql
   spring.jpa.hibernate.ddl-auto=update
   spring.jpa.show-sql=true
   server.port=8081
   ```

---

## Running the Backend Application

1. Open a terminal and navigate to the backend folder:

   ```bash
   cd gabira-portal-Backend
   ```

2. Build and run the Spring Boot application using Maven:
   - **Windows (PowerShell/CMD)**:

     ```powershell
     .\mvnw.cmd spring-boot:run
     ```

   - **Linux / macOS**:

     ```bash
     ./mvnw spring-boot:run
     ```

3. The server will start at `http://localhost:8081`.
   > Note: On initial launch, `DataSeeder` automatically populates default sample records (donors, charities, admins, and initial donations).

---

## Running the Frontend Application

1. Open a new terminal and navigate to the frontend folder:

   ```bash
   cd Gabira-portal_React
   ```

2. Install node dependencies:

   ```bash
   npm install
   ```

3. Start the Vite development server:

   ```bash
   npm run dev
   ```

4. Access the application in your browser at `http://localhost:5173` (or the URL printed in the terminal).

---

## Features & CRUD Operations

The portal implements full **CRUD** (Create, Read, Update, Delete) functionality through RESTful endpoints:

- **Create**:
  - Register new Donor or Charity accounts (`POST /api/auth/register`)
  - Submit new donation pledges (`POST /api/donations`)
  - Send contact messages (`POST /api/contact`)
- **Read**:
  - View real-time platform impact stats (`GET /api/stats`)
  - Fetch user-specific donation histories (`GET /api/donations/donor/{id}`, `GET /api/donations/charity/{id}`)
  - Explore featured causes and humanitarian articles
- **Update**:
  - Edit existing donation details, amounts, or frequencies (`PUT /api/donations/{id}`)
  - Update pledge status (`PATCH /api/donations/{id}/status`)
- **Delete**:
  - Cancel or remove donation pledges (`DELETE /api/donations/{id}`)

---

## Project Documentation and Screenshots

The [project documentation](docs/project-documentation.md) describes the portal's user workflows and includes screenshots of its main interfaces and dashboards.

## License & Credits

Developed as a Web Technology Final Project at AUCA.
