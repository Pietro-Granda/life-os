# Code rules

Version 1 · December 4, 2026 · Phase 0

Few, clear rules that apply to the whole project. If a rule is no longer useful, it gets changed and noted in an ADR.

## 1. Language

- **Code in English:** names of variables, functions, files, tables and commit messages.
- **Comments and documentation in Italian** (with English and Brazilian Portuguese versions of every document).
- **Texts shown to me in the interface in Italian** (check-in questions, buttons).

Correspondence between the concept names used in the documents and the ones in the code:

| Concept | Code |
|---|---|
| question | Question |
| answer | Answer |
| check-in | CheckIn |
| habit | Habit |
| habit log | HabitLog |

## 2. Naming

| What | Style | Example |
|---|---|---|
| Files and folders | kebab-case | `check-in.service.ts` |
| Variables and functions | camelCase | `calculateStreak` |
| Types and Prisma models | PascalCase, singular | `CheckIn` |
| Constants | UPPER_SNAKE_CASE | `MAX_DAILY_QUESTIONS` |

A name must say what the thing does. `calculateStreak` is fine, `calc` or `doStuff` is not.

## 3. Structure and layers

Each module has three layers, and each one only talks to the one below it:

1. **Route / controller:** receives the request and validates the data with Zod. No logic.
2. **Service:** contains the logic (calculations, rules). It does not know about Fastify.
3. **Repository:** the only one that talks to the database through Prisma.

Rules: Prisma is used **only** in repositories; logic lives **only** in services; a module does not read another module's tables, it calls that module's service.

## 4. TypeScript

- `strict` mode always on.
- `any` is forbidden: if I do not know the type, I figure it out or use `unknown`.
- Every piece of incoming data (requests, CSV files, external APIs) goes through Zod validation.

## 5. Errors and logs

- Errors are never ignored: they are either handled, or allowed to bubble up with a clear message.
- Logs do not contain passwords, tokens, amounts or banking data.

## 6. Git

- `main` always contains working code.
- One branch per feature: `feat/daily-checkin`, `fix/streak-bug`.
- Small commits, one idea each, with a prefix: `feat:`, `fix:`, `docs:`, `test:`, `chore:`. Example: `feat: add habit streak calculation`.
- **Never** commit `.env`, passwords, tokens or the database file.

## 7. Tests

- Vitest for the important logic: the services (habit streaks, net worth, budget).
- A bug found = first a test that reproduces it, then the fix.
- Not everything gets tested: what gets tested is what would be costly to get wrong.

## 8. Formatting

ESLint and Prettier take care of style and formatting automatically. No debates about commas and spaces.

## 9. Explaining the why

A comment says **why** something is there, not what it does (the code says that). Every non-obvious choice gets a line of explanation, and the important ones get an ADR.

## 10. Dependencies

A library is added only if it is truly needed. Before adding it: what does it solve, how well is it maintained, can I do without it? Dependencies are updated regularly.

## 11. When a phase is finished

A phase is closed only when it works, has minimal tests and the backup is verified.
