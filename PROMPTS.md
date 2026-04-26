# PROMPTS.md

## 1. Initial Project Setup Prompt

```
We are going to create project for Todo web app. Update @AGENTS.md for the following details. Using Rust for backend and Vue js for frontend. Strictly follow TDD, SOLID, DRY and YAGNI. Be aware of code smells during the development. Includes CI/CD.
```

## 3. Project Setup Prompt

```
Start setup the project. Use pnpm for frontend.
```

## 4. Follow-up Prompt

```
You didn't put my exact prompt to @PROMPTS.md again. Make adjustment to @AGENTS.md if it help to make sure you won't miss it in the future.
```

## 5. Planning Prompt

```
Planning a todolist app with following features add/remove items, deadlines, work/private tabs.
```

## 6. Implementation Prompt

```
Start implement.
```

## 7. E2E Page Object Model Prompt

```
Introduce e2e following Page Object Model.
```

## 8. Bug Report Prompt

```
Frontend doesn't display existing todo when refreshed.
```

## 9. Follow-up Bug Report Prompt

```
I still got error `Failed to deserialize query string: missing field \`category\``.[Image 1] [Image attachment detected. Saved to: /Users/jayakornk/odds/training/ai-for-product-developers/todo-webapp/.opencode/images/ses_2378fee86ffeqRicTBZu2QJ4FT/CleanShot_2569-04-26_at_13.23.02_2x-aa6d6e32.png Your model may not support image input. Delegate to @observer with the file path(s) above so it can read the file with its read tool.]
```

## 10. UI/UX Improvement Prompt

```
Improve UI and UX. Let's use TailwindCSS as base and you can go wild on the design.
```

11.

```
Add ATDD to @AGENTS.md Called the Read tool with the following input: {"filePath":"/Users/jayakornk/odds/training/ai-for-product-developers/todo-webapp/AGENTS.md"}<path>/Users/jayakornk/odds/training/ai-for-product-developers/todo-webapp/AGENTS.md</path>
<type>file</type>
<content>
1: # AGENTS.md
2: 
3: ## Project: Todo Web App
4: 
5: ### Tech Stack
6: - **Backend:** Rust
7: - **Frontend:** Vue.js
8: 
9: ### Development Principles
10: - **TDD:** Strictly follow Test-Driven Development — red, green, refactor for every feature.
11: - **SOLID:** Apply Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion principles.
12: - **DRY:** Do not repeat logic; extract shared behavior into reusable modules.
13: - **YAGNI:** Do not build features or abstractions that are not immediately required.
14: 
15: ### Code Quality
16: - Be aware of code smells (duplication, long functions, large classes, tight coupling, primitive obsession, etc.) during development.
17: - Refactor proactively when smells are detected.
18: 
19: ### CI/CD
20: - Include continuous integration and continuous deployment pipelines from the start.
21: - Automated testing, linting, formatting, and deployment must gate every change.
22: 
23: ### Prompts
24: - **CRITICAL — DO NOT SKIP:** Immediately after receiving every user prompt (including follow-ups and corrections), append the exact, unmodified prompt text to `PROMPTS.md` with a new numbered entry before doing anything else.
25: - Treat prompt logging as the first step of any response. No exceptions, no summarizations, no omissions.

(End of file - total 25 lines)
</content>
```
