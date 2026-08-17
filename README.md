# NexusOps - Multi-Tenant Enterprise SaaS Platform

NexusOps is a flagship enterprise-grade, multi-tenant SaaS platform that unifies Jira, CRM, Slack-style communication, and real-time analytics into a single workspace.

## Core Modules

*   **Organizations & Teams:** Multi-tenancy, organization isolation, tenant-level settings, invitations, and RBAC.
*   **Project Management (Jira-style):** Kanban boards, tasks, milestones, dependencies, comments, attachments, and activity history.
*   **CRM:** Leads, customers, deals, and visual drag-and-drop sales pipelines.
*   **Automation:** Visual rule builder (e.g., WHEN Deal = Won -> Create Project -> Create Tasks -> Notify Team -> Send Email).
*   **Analytics:** Revenue (MRR/ARR), productivity, conversion funnels, project performance, and team analytics.
*   **Real-time (Slack-style):** Chat, in-app notifications, presence indicators, and live task updates.

## Technology Stack (Frontend)

*   **Framework:** Next.js 14+ (App Router, React Server Components)
*   **Language:** TypeScript (Strict Mode)
*   **Styling:** Tailwind CSS + Radix UI Primitives + Lucide React
*   **State Management:** Redux Toolkit (Global Tenant/Auth State) + TanStack Query v5 (Server State)
*   **Forms & Validation:** React Hook Form + Zod
*   **Visualizations:** Recharts
*   **Real-time:** Socket.IO Client
*   **Development Tools:** Mock Service Worker (MSW)

## Architecture Overview (Full Stack Context)

While this repository focuses on the Frontend, it is designed to interface with a microservices-based backend architecture:

*   **Backend:** Node.js (Express/NestJS), MongoDB, Redis, Socket.IO
*   **Advanced Architecture:** Kafka (Event-driven services), BullMQ (Background workers), API Gateway
*   **Infrastructure:** Docker, Nginx, AWS (S3, CloudFront), GitHub Actions (CI/CD)
*   **Monitoring:** Sentry, Prometheus, Grafana, Structured Logging

### Production Flow

```
Users -> CDN -> Nginx -> API Gateway
                             |
         +-------------------+-------------------+
         |                   |                   |
    Auth Service      Projects Service      CRM Service
         |                   |                   |
         +-------------------+-------------------+
                             |
                           Kafka
                             |
         +-------------------+-------------------+
         |                   |                   |
Notification Service  Analytics Service    Worker Service
```

## Getting Started

1.  Install dependencies: `npm install`
2.  Start the development server: `npm run dev`
3.  Open [http://localhost:3000](http://localhost:3000)

This project heavily utilizes MSW (Mock Service Worker) for offline-first development. Ensure mock handlers are enabled when developing locally without the backend microservices running.
