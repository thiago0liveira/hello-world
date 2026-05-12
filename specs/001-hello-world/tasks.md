---
description: "Task list for hello-world feature"
---

# Tasks: hello-world

**Input**: Design documents from `/specs/001-hello-world/`
**Prerequisites**: plan.md, specify.md, clarify.md, research.md, data-model.md, contracts/greet.md

**Tests**: Incluídos (Vitest, conforme `clarify.md`).

**Organization**: Feature trivial com uma única user story implícita ("desenvolvedor consome `greet`"). Mantido o esqueleto de fases para conformidade com o template.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Pode rodar em paralelo (arquivos diferentes, sem dependências bloqueantes).
- **[US1]**: Única user story — expor `greet`.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Garantir dependências do Node prontas.

- [ ] T001 Verificar `package.json` em `/workspace/package.json` (já contém `vitest` e `typescript` em `devDependencies`); rodar `npm install` se `node_modules/` não existir.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Nenhuma — feature não possui base compartilhada além do `package.json` existente.

*(intencionalmente vazia)*

**Checkpoint**: Foundation ready — pode iniciar User Story 1.

---

## Phase 3: User Story 1 - Expor `greet(name)` (Priority: P1) 🎯 MVP

**Goal**: Disponibilizar `greet(name: string): string` retornando `Hello, {name}!`, conforme `contracts/greet.md`.

**Independent Test**: `npm test` deve passar com 2 testes verdes cobrindo `greet("World")` e `greet("")`.

### Tests for User Story 1 ⚠️

> Escrever testes ANTES da implementação e confirmar que falham (TDD).

- [ ] T002 [P] [US1] Criar `test/greet.test.ts` com dois `it` cobrindo `greet("World") === "Hello, World!"` e `greet("") === "Hello, !"`, importando `../src/greet`.

### Implementation for User Story 1

- [ ] T003 [US1] Implementar `export function greet(name: string): string` em `/workspace/src/greet.ts` retornando `` `Hello, ${name}!` ``.

**Checkpoint**: User Story 1 fully functional e testável independentemente.

---

## Phase N: Polish & Cross-Cutting Concerns

- [ ] T004 Rodar `npm test` na raiz `/workspace` e confirmar 2 testes verdes.
- [ ] T005 Validar `specs/001-hello-world/quickstart.md` (snippet de uso compila/lê corretamente).

---

## Dependencies & Execution Order

### Phase Dependencies

- Phase 1 (Setup) → Phase 3 (US1) → Polish.
- Phase 2 vazia, sem bloqueios.

### Within User Story 1

- T002 (teste) antes de T003 (implementação) — TDD.
- T003 antes de T004 (testes precisam da implementação para passarem).

### Parallel Opportunities

- T002 marcado `[P]` apenas formalmente (não há outra task no mesmo nível). Nada de paralelismo real útil dado o escopo.

---

## Implementation Strategy

### MVP First

1. T001 (Setup).
2. T002 (teste falhando).
3. T003 (implementação para deixar verde).
4. T004 (validar `npm test`).
5. T005 (sanity check no quickstart).

---

## Notes

- Escopo mínimo: 1 função, 2 casos de teste.
- Conforme `clarify.md`, sem dependências externas além de `vitest`.
- Commit ao final, após `npm test` verde (conforme intent).
