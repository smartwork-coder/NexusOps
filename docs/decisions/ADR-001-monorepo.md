# ADR 001: Monorepo Architecture

## Context
NexusOps is an enterprise SaaS platform containing a frontend web application and multiple backend microservices (Auth, Projects, CRM, Notifications, Analytics, Realtime). Managing these in separate repositories would lead to massive friction when sharing types, DTOs, and internal packages (like a design system or shared linting rules).

## Decision
We will use a **Turborepo + pnpm workspace** monorepo structure.

- `apps/web`: The Next.js frontend application.
- `services/*`: Backend NestJS microservices.
- `packages/*`: Shared utilities, types, Zod schemas, and UI components.

## Consequences
- Single source of truth for types (e.g. `packages/types` used by `apps/web` and `services/api`).
- Simplified dependency management using pnpm.
- Faster CI/CD pipelines via Turborepo caching.
