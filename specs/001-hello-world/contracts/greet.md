# Contract: `greet`

## Signature

```ts
export function greet(name: string): string
```

## Behavior

Retorna a string `` `Hello, ${name}!` `` — concatenação simples sem validação ou normalização.

## Test cases (must pass)

| Input | Output |
|-------|--------|
| `"World"` | `"Hello, World!"` |
| `""` | `"Hello, !"` |

## Non-requirements

- Não lança exceções.
- Não realiza I/O.
- Não normaliza espaços, case, ou acentos.
- Não trata `null`/`undefined` (TypeScript impede em compile time).
