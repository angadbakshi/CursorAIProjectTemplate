# CLAUDE.md — Frontend

> Lazy-loaded context for the frontend layer.
> Only loaded when Claude Code reads files in this directory.

## Frontend Stack
- **Framework:** [e.g., Angular 17+ (standalone components) | React 18 | Vue 3]
- **Language:** TypeScript [version]
- **Styling:** [e.g., Tailwind CSS 3 | SCSS Modules | styled-components]
- **State:** [e.g., Angular Signals | Zustand | Pinia]
- **Testing:** [e.g., Jest + Testing Library | Vitest + Spectator | Playwright]
- **Build:** [e.g., Angular CLI / Vite]

## Commands
```bash
# Install
npm install

# Dev server
npm run start   # or: ng serve

# Build
npm run build   # or: ng build --configuration production

# Tests
npm run test    # unit tests
npm run test:e2e  # e2e tests

# Lint
npm run lint    # or: ng lint
```

## Component Conventions
- **Standalone components only** — no NgModules (Angular 17+)
- **File naming:** `feature-name.component.ts` (kebab-case)
- **Folder per component:** `feature/feature.component.ts`, `feature/feature.component.html`, `feature/feature.component.scss`
- **Smart/Dumb split:** Smart components inject services; dumb components use `@Input()`/`@Output()` only
- **Signal-based state:** Use `signal()`, `computed()`, `effect()` — no BehaviorSubject for local state

## Testing Approach
- Unit tests alongside component files: `feature.component.spec.ts`
- Use Spectator for Angular component tests (reduces boilerplate)
- Use Testing Library queries (`getByRole`, `getByText`) — not `querySelector`
- Mock all HTTP calls: use `HttpClientTestingModule` or MSW
- E2E tests: Playwright in `e2e/` directory

## Key Patterns
- HTTP calls go through service layer — never in components
- Forms: Reactive Forms with typed `FormGroup<T>`
- Routing: lazy-loaded feature routes
- Error handling: global `ErrorHandler` + interceptor

## Environment Files
- `src/environments/environment.ts` — local dev
- `src/environments/environment.staging.ts` — staging
- `src/environments/environment.prod.ts` — production
- Never hardcode API URLs — always use `environment.apiUrl`

## Full Context
- Architecture: @docs/ai/architecture.md
- Tech stack: @docs/ai/tech-context.md
- Coding standards: @.cursor/rules/coding-standards/RULE.md
