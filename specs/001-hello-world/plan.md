# Plan: hello-world

## Goal
Deliver `greet(name: string): string` returning `` `Hello, ${name}!` ``, with passing Vitest tests.

## Scope
- In: `src/greet.ts`, `test/greet.test.ts`, minimal `tsconfig.json` if needed for Vitest TS resolution.
- Out: input validation, i18n, CLI, build/publish pipeline.

## Inputs (from specify.md / clarify.md)
- Language: TypeScript, Node 20.
- Runner: Vitest (already in `devDependencies`).
- Export: named — `export function greet(name: string): string`.
- Behavior: `greet("World") === "Hello, World!"`; `greet("") === "Hello, !"` (no validation).

## Design
- Single pure function. Template literal: `` `Hello, ${name}!` ``.
- No external deps beyond `vitest`.
- Tests cover the two documented cases plus a non-ASCII case to guard against accidental encoding changes.

## Verification
- `npm install` then `npm test` — all tests green.

## Risks
- None material. `tsconfig.json` may be needed so Vitest's TS loader resolves `src/greet.ts` cleanly; add only if the test run fails without it.
