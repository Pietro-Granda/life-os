# ADR-001: Stack tecnológico

- **Data:** 4 de dezembro de 2026
- **Status:** Aceita
- **Autor:** Pietro Granda

## Contexto

O Life OS é um software pessoal, usado só por mim, que roda no meu notebook. O objetivo principal é aprender construindo algo sério. Orçamento zero. Quero usá-lo no PC e no iPhone com os mesmos dados.

## Decisão

| Parte | Escolha |
|---|---|
| Sistema operacional de desenvolvimento | Windows |
| Runtime | Node.js |
| Linguagem | TypeScript (desde o início) |
| Backend / API | Fastify |
| Frontend | React + Vite (PWA) |
| Banco de dados | SQLite |
| ORM | Prisma |
| Validação de dados | Zod |
| Testes | Vitest |
| Versionamento | Git + GitHub (repositório privado) + GitHub Actions |
| Acesso remoto | Tailscale (plano pessoal gratuito) |
| Tarefas periódicas | node-cron |

## Motivos

- **Windows:** é o sistema que uso todo dia. Node.js e SQLite funcionam igual no Windows e no Linux, então essa escolha não fecha nenhum caminho.
- **TypeScript:** os tipos me ajudam a entender o código, e o Prisma funciona melhor com TypeScript.
- **Fastify:** rápido, moderno, bem documentado.
- **React + Vite:** é o padrão do mercado, então aprendo algo reaproveitável. Muda a escolha original do documento v0.1 (HTML/JS puro, depois eventualmente um framework).
- **SQLite:** um único arquivo, gratuito, fácil de fazer backup.
- **Prisma:** quero aprender; schema legível e migrações.

## Consequências

- Estou aprendendo TypeScript, React e Prisma ao mesmo tempo: a curva de aprendizado é mais íngreme. Mitigação: um módulo por vez, e o código sempre explicado.
- O servidor é o meu notebook, que nem sempre está ligado: o celular só vê os dados quando o notebook está ligado e conectado. Backup e sincronização bancária se recuperam na inicialização.
- No Windows preciso prestar atenção aos caminhos de arquivos e aos comandos do terminal. O WSL2 é opcional, não necessário.

## Ainda em aberto

- Biblioteca de gráficos: Chart.js ou Apache ECharts (decidir antes da Fase 7).
- Corretoras além da Revolut e cobertura das APIs bancárias (verificar antes da Fase 10).
