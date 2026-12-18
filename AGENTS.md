# Contexto do projeto

## Proposta

O projeto se chama `clone-tabnews-ai`. Sua proposta é implementar um clone do TabNews (<https://tabnews.com.br>), seguindo o <https://curso.dev> e usando agentes de IA.

## Tecnologias

- Next.js com App Router.
- React.
- JavaScript.
- Node.js.

## Referências

Consulte o `README.md` para instruções de execução e o `package.json` para versões de dependências e scripts disponíveis.

## Testes

- Toda rota precisa de teste E2E. O teste faz requisições HTTP ao servidor de verdade (o `next start` que `tests/global-setup.mjs` sobe), e o servidor fala com o PostgreSQL de verdade no Docker.
- Não use mock de banco nem chame o handler da rota direto no teste.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
