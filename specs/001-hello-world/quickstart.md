# Quickstart: hello-world

## Pré-requisitos

- Node.js 20+
- `npm install` executado na raiz (instala `vitest` e `typescript`).

## Uso

```ts
import { greet } from "./src/greet";

console.log(greet("World")); // "Hello, World!"
console.log(greet(""));      // "Hello, !"
```

## Rodando os testes

```bash
npm test
```

Saída esperada: 2 testes verdes em `test/greet.test.ts`.
