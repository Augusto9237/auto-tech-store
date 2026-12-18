# Project memory

## Product intent & audience

- Projeto Next.js com backend via API routes usando Prisma + PostgreSQL.

## Brand personality & voice

- Nada inferido ainda.

## Visual design & UX direction

- Nada inferido ainda.

## Decisions, constraints & rationale

- Stack Prisma: o projeto usa o padrão `prisma-client-js` (client em `node_modules/@prisma/client`); todas as imports do app vêm de `@prisma/client`.
- `src/lib/prisma.ts` instancia `PrismaClient` diretamente, sem driver adapters (não usa `@prisma/adapter-pg` / `PrismaPg`).
- `prisma7.config.ts` na raiz era um resquício de tentativa de setup com Prisma 7 (client custom output em `app/generated/prisma` + driver adapter) — nunca usado pelo app; importava um client que nunca foi gerado e quebrava toda a CLI do Prisma (auto-carregada pelo sistema de config do Prisma 7). Decisão: apagar o arquivo e manter o setup `prisma-client-js`.
- Cliente PostgreSQL gerenciado via `DATABASE_URL` em variável de ambiente segura (não armazenar valores no código).

## Open questions & assumptions

- Versão exata do Prisma em uso não confirmada; a CLI parece já se comportar como Prisma 7 (auto-load de `prisma*.config.ts`).
- Pendência: rodar `npx prisma generate` + `npx prisma migrate dev` após remover o config, para confirmar que a CLI voltou a funcionar.
- Assume-se que `postinstall`/`prepare` já gera o client; não verificado.