# Campus Laboratory Equipment Booking System

An initial full-stack foundation for a college laboratory equipment booking project. The current version provides a React landing page and a Spring Boot health endpoint to verify local connectivity.

## Problem statement

Laboratory equipment is often shared across classes and projects. Manual coordination can make availability difficult to track and lead to scheduling conflicts.

## Objectives

- Establish a maintainable frontend and backend foundation for a four-member team.
- Verify that the local applications can communicate.
- Prepare a structure for future equipment and booking workflows.

## Technology stack

| Area | Technology |
| --- | --- |
| Frontend | React, Vite, JavaScript, HTML, CSS |
| Backend | Java 21, Spring Boot, Maven, Spring Web, Spring Data JPA |
| Database driver | PostgreSQL |
| Development | Spring Boot DevTools, Git, GitHub |

## Project structure

~~~text
campus-lab-booking-system/
├── backend/
│   ├── pom.xml
│   └── src/
│       ├── main/
│       │   ├── java/com/campuslab/booking/
│       │   │   ├── CampusLabBookingApplication.java
│       │   │   ├── config/
│       │   │   ├── controller/HealthController.java
│       │   │   ├── service/
│       │   │   ├── repository/
│       │   │   ├── model/
│       │   │   ├── dto/
│       │   │   └── exception/
│       │   └── resources/application.properties
│       └── test/java/com/campuslab/booking/controller/
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── components/
│       ├── pages/LandingPage.jsx
│       ├── services/api.js
│       ├── assets/
│       └── styles/main.css
├── .gitignore
└── README.md
~~~

Empty package and asset directories contain a .gitkeep file so Git preserves them.

## Prerequisites

- JDK 21
- Maven 3.9 or compatible
- Node.js 20.19+ or 22.12+ and npm
- Git

## Backend setup

From the repository root, run the following in a terminal.

~~~powershell
cd backend
mvn spring-boot:run
~~~

The backend listens on port 8081. Visit http://localhost:8081/api/health to see the JSON health response. PostgreSQL is not required for this initial phase. Data source auto-configuration is deferred until database integration is introduced.

To run tests and package the application:

~~~powershell
mvn clean package
~~~

## Frontend setup

From the repository root, open a second terminal and run

~~~powershell
cd frontend
npm ci
npm run dev
~~~

Open http://localhost:5173. The page reports the health of the backend. The Vite development server forwards /api requests to http://localhost:8081, so the browser can use a same-origin API path. If the backend is unavailable, the page still loads and shows the connection status. Refresh after starting the backend.

To build the frontend:

~~~powershell
npm run build
~~~

## Run locally

Start the backend and frontend in separate terminals using the commands above. Both applications can start independently. The health endpoint returns a response with status UP and message Backend is running.

## Current development status

Initial setup only. The landing page, health endpoint, local API forwarding and basic backend test are implemented. Booking, authentication, equipment management and database persistence are planned for later phases. No database credentials are needed for this setup.

## Planned development phases

1. Define requirements, data model and PostgreSQL integration.
2. Implement equipment management and availability.
3. Implement booking workflows and conflict handling.
4. Add user access and role-based workflows.
5. Expand tests, refine the interface and prepare project documentation.
