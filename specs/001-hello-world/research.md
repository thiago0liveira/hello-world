# Phase 0 Research: hello-world

## Decisions

### TypeScript em Node 20 sem `tsconfig.json`
- **Decisão**: Manter o repo sem `tsconfig.json` explícito; deixar Vitest compilar TS via esbuild integrado.
- **Rationale**: Escopo é uma função; configurar `tsc` adicionaria peso sem ganho. Vitest 2 + esbuild já entende `.ts` nativamente.
- **Alternatives considered**: Adicionar `tsconfig.json` (`strict: true`) + `tsc --noEmit` no CI — descartado por exceder o pedido do `clarify.md` ("sem dependências externas além de vitest").

### Test runner: Vitest 2
- **Decisão**: Usar `vitest run` (modo CI) via `npm test`, conforme `package.json` já configurado.
- **Rationale**: Especificado em `clarify.md`. `vitest` 2.x já está em `devDependencies`.
- **Alternatives considered**: Jest, `node --test` — explicitamente descartados pela clarificação.

### Estrutura de arquivos
- **Decisão**: `src/greet.ts` exporta nominalmente `greet`; `test/greet.test.ts` importa via path relativo `../src/greet`.
- **Rationale**: Caminhos especificados em `clarify.md`. Export nomeado evita ambiguidade de default export.
- **Alternatives considered**: Default export — rejeitado pela clarificação ("Código exportado nominalmente").

### Tratamento de input
- **Decisão**: Sem validação. `greet("")` retorna `"Hello, !"` literalmente.
- **Rationale**: `specify.md` lista esse caso como comportamento esperado; `clarify.md` reforça "sem validação".
- **Alternatives considered**: Lançar erro em string vazia / fazer trim — rejeitado pela especificação.
