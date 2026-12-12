# Employee Management System

A starter three-tier application for learning the DevOps delivery lifecycle.

## Technology
- Java 17
- Spring Boot 3.4.5
- Maven
- Spring Web / REST
- Spring Data JPA
- PostgreSQL
- Spring Boot Actuator
- Micrometer Prometheus registry
- HTML, CSS and JavaScript frontend

## Architecture
Browser UI (served by Spring Boot) -> REST API -> PostgreSQL database.

This starter keeps the frontend in the Spring Boot static resources directory so the UI and API can be served from one application origin. PostgreSQL remains a separate data tier. In a later deployment exercise, the frontend can be split into its own container/service if desired.

## Prerequisites
- Java 17+
- Maven 3.9+
- PostgreSQL 14+

## Create the local database

Open PostgreSQL and run:

```sql
CREATE USER appuser WITH PASSWORD 'apppassword';
CREATE DATABASE employeedb OWNER appuser;
```

For local learning only, these default credentials are convenient. Do not use them in a shared or production environment.

## Run the application

From this project directory:

```bash
mvn clean test
mvn spring-boot:run
```

Open:

- UI: http://localhost:8080
- Health: http://localhost:8080/actuator/health
- Prometheus metrics: http://localhost:8080/actuator/prometheus

## REST API

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/employees` | List employees |
| GET | `/api/employees/{id}` | Get one employee |
| POST | `/api/employees` | Create employee |
| PUT | `/api/employees/{id}` | Update employee |
| DELETE | `/api/employees/{id}` | Delete employee |
| GET | `/actuator/health` | Application health |
| GET | `/actuator/prometheus` | Prometheus metrics |

Example POST body:

```json
{
  "name": "Priya Sharma",
  "email": "priya@example.com",
  "department": "Engineering"
}
```

Example curl:

```bash
curl -X POST http://localhost:8080/api/employees \
  -H "Content-Type: application/json" \
  -d '{"name":"Priya Sharma","email":"priya@example.com","department":"Engineering"}'
```

## Configuration through environment variables

| Variable | Default |
|---|---|
| `SERVER_PORT` | `8080` |
| `DB_URL` | `jdbc:postgresql://localhost:5432/employeedb` |
| `DB_USERNAME` | `appuser` |
| `DB_PASSWORD` | `apppassword` |

## Important learning notes

- Hibernate `ddl-auto: update` is suitable only for this local learning starter. For production, use database migrations such as Flyway or Liquibase.
- Keep database credentials in a secret manager in cloud environments.
- The Prometheus endpoint is exposed for the monitoring phase. Restrict its network access in a real deployment.
- Add automated integration tests and stronger security before treating this as production software.
