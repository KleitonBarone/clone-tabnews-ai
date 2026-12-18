# clone-tabnews-ai

Implementation of https://tabnews.com.br for https://curso.dev using AI agents

Página em Next.js 16.4.6 com App Router e JavaScript.

Requer Node.js 22.22.1 ou superior e [pnpm 10.34.9](https://pnpm.io/10.x/installation).

```bash
pnpm install
pnpm dev
```

Abra http://localhost:8000. No Codespaces, use o link da porta 8000.

O banco local é um PostgreSQL 19.0 no Docker, com as credenciais em `.env.development`. O `pnpm dev` sobe o banco antes do Next e remove o container quando o Next para, por exemplo com Ctrl+C. Para controlar o banco à parte:

```bash
pnpm services:up    # sobe o container em segundo plano
pnpm services:stop  # para o container sem apagá-lo
pnpm services:down  # remove o container e a rede
```

Fora do ambiente local, defina `DATABASE_URL` (`postgres://usuario:senha@host:porta/banco`). Se for uma URL válida, ela tem precedência sobre as variáveis `POSTGRES_*`. A conexão usa SSL e verifica o certificado do servidor, a menos que a URL diga outra coisa com `sslmode`, por exemplo `?sslmode=disable`.

Para produção, execute `pnpm build` e depois `pnpm start`.

Para rodar os testes, execute `pnpm test`. O comando faz o build, sobe o banco e o servidor de produção na porta 8001, roda o Vitest e desliga os dois no fim. Se o banco já estava rodando, por exemplo pelo `pnpm dev`, ele continua de pé.

Para verificar o código com ESLint, execute `pnpm lint`. Para formatar com Prettier, execute `pnpm format`; `pnpm format:check` só verifica.

O `pnpm install` ativa um hook de pre-commit que roda o ESLint e o Prettier nos arquivos do commit. Correções automáticas entram no commit; erros que não podem ser corrigidos bloqueiam o commit.
