# BrainTrain LLP — Full Stack Platform (Java + Spring Boot)

[![Java](https://img.shields.io/badge/Java-21-ED8B00?style=flat-square)](https://openjdk.org)
[![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.2.5-6DB33F?style=flat-square)](https://spring.io)
[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square)](https://nextjs.org)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-316192?style=flat-square)](https://postgresql.org)

## Quick Start

```bash
cp env.example .env
docker-compose up --build
```

| Service | URL |
|---|---|
| Frontend | http://localhost:3000 |
| Corporate API | http://localhost:8080 |
| MVP Factory API | http://localhost:8081 |
| Corporate Docs | http://localhost:8080/swagger-ui.html |
| MVP Docs | http://localhost:8081/swagger-ui.html |

## Default Admin Login

| Platform | Email | Password |
|---|---|---|
| Corporate | admin@braintrainllp.in | Admin@1234 |
| MVP Factory | admin@brainztalks.com | Admin@1234 |

## Structure

```
braintrainllp-java/
├── backend-corporate/    Spring Boot — Corporate API (port 8080)
├── backend-mvp/          Spring Boot — MVP Factory API (port 8081)
├── frontend/             Next.js 14 — All pages (port 3000)
├── database/init.sql     PostgreSQL schema + seed data
├── docker/nginx.conf     Reverse proxy
├── docker-compose.yml    All 4 services
└── .github/workflows/    CI/CD pipeline
```

## Corporate API Endpoints (:8080)

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/v1/auth/login | Login |
| GET | /api/v1/jobs/public | Open jobs |
| POST | /api/v1/jobs/public/{id}/apply | Apply for job |
| GET | /api/v1/news/public | Published articles |
| POST | /api/v1/contact | Contact form |
| GET | /api/v1/team | Team members |
| GET | /api/v1/products | Products |
| GET | /api/v1/services | Services |
| GET | /api/company-info | BrainzTalks integration |

## MVP Factory API Endpoints (:8081)

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/v1/auth/register | Register |
| POST | /api/v1/auth/login | Login |
| GET | /api/v1/projects | List projects |
| POST | /api/v1/projects | Create MVP project |
| GET | /api/v1/modules/public | Module library |
| POST | /api/v1/modules/{id}/use | Track module reuse |
| GET | /api/v1/hackathons/public | Active hackathons |
| POST | /api/v1/hackathons/{id}/submit | Submit deliverables |
| GET | /api/v1/dashboard/stats | Platform stats |
| GET | /api/v1/scenarios | 5 MVP scenarios |
| GET | /api/v1/module-categories | 10 module categories |

## MVP Factory Phases (from document)

- Phase 1 (Weeks 1-6): Auth, API Gateway, DB, CI/CD, Admin Dashboard
- Phase 2 (Weeks 7-12): Payments (Razorpay), Analytics, Multi-tenant
- Phase 3 (Weeks 13-20): OpenAI LLM integration, AI Workflows

## Team Structure

- Platform Architect
- Backend Engineers x2
- Frontend Engineers x1-2
- DevOps Engineer
- AI Engineer
- QA Engineer

## Deployment

- Frontend → Vercel
- Backend → Render / DigitalOcean
- Database → Neon / Supabase

(C) 2024 BrainTrain LLP
