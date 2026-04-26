# AGENTS.md

## Project: Todo Web App

### Tech Stack
- **Backend:** Rust
- **Frontend:** Vue.js

### Development Principles
- **ATDD:** Define acceptance criteria and acceptance tests collaboratively before implementation; use them to drive development and validate user-facing behavior.
- **TDD:** Strictly follow Test-Driven Development — red, green, refactor for every feature.
- **SOLID:** Apply Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion principles.
- **DRY:** Do not repeat logic; extract shared behavior into reusable modules.
- **YAGNI:** Do not build features or abstractions that are not immediately required.

### Code Quality
- Be aware of code smells (duplication, long functions, large classes, tight coupling, primitive obsession, etc.) during development.
- Refactor proactively when smells are detected.

### CI/CD
- Include continuous integration and continuous deployment pipelines from the start.
- Automated testing, linting, formatting, and deployment must gate every change.

### Prompts
- **CRITICAL — DO NOT SKIP:** Immediately after receiving every user prompt (including follow-ups and corrections), append the exact, unmodified prompt text to `PROMPTS.md` with a new numbered entry before doing anything else.
- Treat prompt logging as the first step of any response. No exceptions, no summarizations, no omissions.
