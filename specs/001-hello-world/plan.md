# Implementation Plan: hello-world

**Branch**: `feat/hello-world` | **Date**: 2026-05-12 | **Spec**: [specify.md](./specify.md), [clarify.md](./clarify.md)
**Input**: Feature specification from `/specs/001-hello-world/specify.md`

## Summary

Expor uma função pura `greet(name: string): string` em TypeScript que retorna `Hello, {name}!`. Sem validação de entrada — strings vazias produzem `"Hello, !"`. Testes via Vitest cobrindo o caso nominal e a string vazia.

## Technical Context

**Language/Version**: TypeScript (target Node.js 20)
**Primary Dependencies**: `vitest` (test runner); `typescript` (compiler)
**Storage**: N/A
**Testing**: Vitest (`npm test` → `vitest run`)
**Target Platform**: Node.js 20+
**Project Type**: Single-package library (módulo TS)
**Performance Goals**: N/A (função O(1) de concatenação)
**Constraints**: Sem dependências runtime além do stdlib; sem validação de entrada conforme `clarify.md`
**Scale/Scope**: 1 função exportada, 2 testes

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

`.specify/memory/constitution.md` ainda contém placeholders (`[PROJECT_NAME]`, `[PRINCIPLE_*]`). Sem princípios ratificados, nenhum gate é aplicável. ✅ Pass (vacuously).

## Project Structure

### Documentation (this feature)

```text
specs/001-hello-world/
├── specify.md           # Original feature description (pre-existente)
├── clarify.md           # Clarificações técnicas (pre-existente)
├── plan.md              # Este arquivo
├── research.md          # Phase 0
├── data-model.md        # Phase 1 (mínimo — sem entidades reais)
├── quickstart.md        # Phase 1
├── contracts/
│   └── greet.md         # Contrato da função
└── tasks.md             # Output de /speckit-tasks
```

### Source Code (repository root)

```text
src/
└── greet.ts             # export function greet(name: string): string

test/
└── greet.test.ts        # Vitest specs

package.json             # vitest + typescript devDeps (já presente)
```

**Structure Decision**: Projeto single-package com `src/` para código e `test/` para specs (Vitest). Sem `tsconfig.json` necessário — Vitest compila TS via esbuild integrado.

## Complexity Tracking

> Nenhuma violação. Constituição é placeholder, escopo trivial.
