# clone-tabnews-ia

Projeto de estudos: clone do TabNews (https://www.tabnews.com.br/), feito com Next.js 16.4.5 (App Router) e React.

## Estrutura

- `app/`: rotas e layouts (App Router).
- `app/layout.js`: root layout.
- `app/page.js`: página inicial.

## Comandos

- `npm install`: instala dependências.
- `npm run dev`: servidor de desenvolvimento em http://localhost:3000.
- `npm run build`: build de produção.
- `npm start`: serve o build de produção.
- `npm test`: faz o build, sobe o servidor na porta 3100, roda os testes do Vitest (`tests/`) e desliga o servidor.
- `npm run lint`: verifica o código com ESLint.
- `npm run format`: formata os arquivos com Prettier.
- `npm run format:check`: verifica a formatação sem alterar arquivos.

## Pre-commit

O Husky roda o lint-staged antes de cada commit: ESLint (sem permitir avisos) e Prettier nos arquivos em stage, corrigindo o que for possível.

## Convenções

- JavaScript, sem TypeScript.
- Seguir as convenções do App Router do Next.js.
- Manter o código simples, com o mínimo necessário.
