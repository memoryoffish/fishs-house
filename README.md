# Fish's House

Placeholder product — MVP-specific features layer on top of this skeleton.

## Stack

| Layer      | Choice                                                                                                            |
| ---------- | ----------------------------------------------------------------------------------------------------------------- |
| Framework  | [Next.js 15](https://nextjs.org/) (App Router)                                                                    |
| Language   | TypeScript 5                                                                                                      |
| Styling    | (Tailwind or CSS Modules — TBD at feature work)                                                                   |
| Testing    | [Vitest](https://vitest.dev/) (unit) + [Playwright](https://playwright.dev/) (E2E, added when there's UI to test) |
| Linting    | ESLint + `eslint-config-next`                                                                                     |
| Formatting | Prettier                                                                                                          |
| Database   | Postgres (wired in at MVP milestone — `DATABASE_URL` env var)                                                     |
| CI         | GitHub Actions                                                                                                    |
| Deploy     | Vercel (target)                                                                                                   |

## Prerequisites

- Node ≥ 18
- npm ≥ 9

## Getting started

```bash
# install dependencies
npm install

# run dev server
npm run dev          # http://localhost:3000
```

## Dev workflow

```bash
npm run lint          # ESLint
npm run format:check  # Prettier (check only)
npm run format        # Prettier (write)
npm run typecheck     # tsc --noEmit
npm run test          # Vitest unit tests (single run)
npm run test:watch    # Vitest in watch mode
npm run test:coverage # coverage report
```

## CI

GitHub Actions runs on every push and PR:

- `format:check` (Prettier)
- `lint` (ESLint + next lint)
- `typecheck` (tsc)
- `test` (Vitest)

See `.github/workflows/ci.yml`.

## Project structure

```
app/          Next.js App Router pages and layouts
lib/          Shared utilities (no UI)
__tests__/    Unit tests (mirrors lib/ structure)
.github/      CI workflows
```
