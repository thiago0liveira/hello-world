# Tasks: hello-world

T1. Create branch `feat/hello-world`.
T2. Install dependencies (`npm install`).
T3. Implement `src/greet.ts` with named export `greet(name: string): string` returning `` `Hello, ${name}!` ``.
T4. Write `test/greet.test.ts` (Vitest) covering:
    - `greet("World")` → `"Hello, World!"`
    - `greet("")` → `"Hello, !"`
    - one non-ASCII case (e.g. `"Ève"`).
T5. Run `npm test`; ensure all green. If the TS loader complains, add a minimal `tsconfig.json`.
T6. Stage and commit.
T7. Run code review on the diff.
