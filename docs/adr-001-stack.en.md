# ADR-001: Technology stack

- **Date:** December 4, 2026
- **Status:** Accepted
- **Author:** Pietro Granda

## Context

Life OS is a personal piece of software, used only by me, that runs on my laptop. The main goal is to learn by building something serious. Zero budget. I want to use it from my PC and my iPhone with the same data.

## Decision

| Part | Choice |
|---|---|
| Development operating system | Windows |
| Runtime | Node.js |
| Language | TypeScript (from day one) |
| Backend / API | Fastify |
| Frontend | React + Vite (PWA) |
| Database | SQLite |
| ORM | Prisma |
| Data validation | Zod |
| Tests | Vitest |
| Versioning | Git + GitHub (private repository) + GitHub Actions |
| Remote access | Tailscale (free personal plan) |
| Scheduled jobs | node-cron |

## Reasons

- **Windows:** it is the system I use every day. Node.js and SQLite work the same on Windows and Linux, so this choice does not close any doors.
- **TypeScript:** types help me understand the code, and Prisma works best with TypeScript.
- **Fastify:** fast, modern, well documented.
- **React + Vite:** it is the market standard, so I learn something I can reuse. It changes the original choice in the v0.1 document (plain HTML/JS, possibly a framework later).
- **SQLite:** a single file, free, easy to back up.
- **Prisma:** I want to learn it; readable schema and migrations.

## Consequences

- I am learning TypeScript, React and Prisma at the same time: the learning curve is steeper. Mitigation: one module at a time, and the code is always explained.
- The server is my laptop, which is not always on: the phone sees the data only when the laptop is on and connected. Backups and bank synchronization catch up at startup.
- On Windows I need to pay attention to file paths and terminal commands. WSL2 is optional, not required.

## Still open

- Charts library: Chart.js or Apache ECharts (to be decided before Phase 7).
- Brokers other than Revolut and bank API coverage (to be verified before Phase 10).
