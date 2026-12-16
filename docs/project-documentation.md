# Gabira Giving Portal — Project Documentation

## 1. Project overview

Gabira Giving Portal is a full-stack web application that connects donors with local charities and community causes in Rwanda. It is intended for three user groups:

- **Donors**, who explore causes, make and manage pledges, and review their giving history.
- **Charities**, who review donations received and monitor donor contributions.
- **Administrators**, who oversee platform activity, manage records, and generate reports.

The portal aims to make charitable giving easier to follow by presenting cause information, donation records, and summary totals in one place. The project uses a React front end and a Spring Boot back end with REST APIs and Spring Data JPA persistence. See the [README](../README.md) for technology details, database configuration, and instructions to run the applications.

## 2. Main functions

The screenshots document these user-facing functions:

1. **Explore causes:** Browse featured causes, view platform impact figures, and open a cause detail page.
2. **Create an account and sign in:** Choose donor or charity registration and use the corresponding login flow.
3. **Manage donor pledges:** Review donation history, start a new one-time or monthly pledge, and see pledge status.
4. **Review charity donations:** View received donations, pending pledges, and top donor summaries.
5. **Oversee the platform:** Review platform-wide donation totals, category breakdowns, charity summaries, and donation records.
6. **Generate reports:** Filter donation records by date, status, or category, review the summary, and use the print option.

## 3. Interface screenshots

These captures show the application's interface and representative data. Amounts and record counts shown are the sample values visible when the screenshots were taken.

### Public pages

![Home page showing the featured causes and navigation](screenshots/01-home-featured-causes.png)

**Figure 1. Home page and featured causes.** The home page introduces the portal and presents featured charitable causes with category navigation.

![Cause exploration page showing impact totals and giving options](screenshots/02-cause-exploration-and-impact.png)

**Figure 2. Cause discovery and impact.** Visitors can explore cause categories and see a summary of donations, registered donors, and partner charities.

![Cause detail page for the Rwanda Flood Relief Fund](screenshots/03-cause-detail.png)

**Figure 3. Cause detail.** A cause page provides background information and supporting context for the Rwanda Flood Relief Fund.

![Contact page with contact details and message form](screenshots/04-contact-form.png)

**Figure 4. Contact page.** The page presents portal contact information and a form for visitors to compose a message.

### Account access

![Donor registration form](screenshots/05-donor-registration.png)

**Figure 5. Donor registration.** The form collects account details, a phone number, password confirmation, and agreement to the terms.

![Donor login form](screenshots/06-donor-login.png)

**Figure 6. Donor login.** Donors sign in through the donor login tab.

![Charity login form](screenshots/07-charity-login.png)

**Figure 7. Charity login.** Charities use the separate charity login tab.

### Donor and charity dashboards

![Donor dashboard with donation history and new pledge form](screenshots/08-donor-dashboard.png)

**Figure 8. Donor dashboard.** The dashboard summarizes donated amounts, donation count, and supported charities. It also displays donation history and a form for starting a one-time or monthly pledge.

![Charity dashboard with received donations and top donors](screenshots/09-charity-dashboard.png)

**Figure 9. Charity dashboard.** The charity view summarizes received funds, unique donors, and pending pledges, followed by donation records and top donor totals.

### Administration and reporting

![Admin dashboard with platform totals, category breakdown, and donation records](screenshots/10-admin-dashboard.png)

**Figure 10. Admin dashboard.** Administrators can review total pledged, completed, and pending donations, compare category and charity totals, and inspect donation records. The interface also provides CSV export links.

![Admin donations table and summary breakdowns](screenshots/11-admin-donations-and-breakdowns.png)

**Figure 11. Donation records and breakdowns.** The admin view lists donation dates, donors, charities, categories, amounts, frequencies, statuses, and notes, alongside category and top-charity summaries.

![Report generator with filters and report summary](screenshots/12-filtered-report.png)

**Figure 12. Filtered report.** Administrators can select a date range and optionally filter by status or category, review donation totals and statuses, and use the print option.

### Database persistence

![PostgreSQL donor records displayed in pgAdmin with sensitive cells redacted](screenshots/13-postgresql-donor-records-redacted.png)

**Figure 13. PostgreSQL donor records.** A pgAdmin query result shows two donor records stored in the `public.donors` table. Password and phone-number values are redacted in this documentation copy.

## 4. Demonstration and evidence notes

For a live demonstration, start PostgreSQL, the Spring Boot backend, and the React frontend using the setup steps in the [README](../README.md). Sign in with an appropriate demo account, then demonstrate the relevant workflow in the running application.

The pgAdmin screenshot provides a database snapshot of donor records. Screenshots alone do not prove that a particular form submission reached the REST API and was persisted in the database; demonstrate and verify those operations in the running application as part of the individual assessment.
