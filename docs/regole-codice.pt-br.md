# Regras do código

Versão 1 · 4 de dezembro de 2026 · Fase 0

Poucas regras, claras, que valem para o projeto inteiro. Se uma regra não serve mais, ela é mudada e anotada em uma ADR.

## 1. Idioma

- **Código em inglês:** nomes de variáveis, funções, arquivos, tabelas e mensagens de commit.
- **Comentários e documentação em italiano** (com versões em inglês e português do Brasil de cada documento).
- **Textos mostrados a mim na interface em italiano** (perguntas do check-in, botões).

Correspondência entre os nomes dos conceitos usados nos documentos e os do código:

| Conceito | Código |
|---|---|
| pergunta | Question |
| resposta | Answer |
| check-in | CheckIn |
| hábito | Habit |
| registro de hábito | HabitLog |

## 2. Nomes

| O quê | Estilo | Exemplo |
|---|---|---|
| Arquivos e pastas | kebab-case | `check-in.service.ts` |
| Variáveis e funções | camelCase | `calculateStreak` |
| Tipos e modelos do Prisma | PascalCase, singular | `CheckIn` |
| Constantes | MAIÚSCULAS_COM_UNDERSCORE | `MAX_DAILY_QUESTIONS` |

Um nome deve dizer o que a coisa faz. `calculateStreak` está bom, `calc` ou `doStuff` não.

## 3. Estrutura e camadas

Cada módulo tem três camadas, e cada uma só conversa com a de baixo:

1. **Route / controller:** recebe a requisição e valida os dados com Zod. Nenhuma lógica.
2. **Service:** contém a lógica (cálculos, regras). Não conhece o Fastify.
3. **Repository:** o único que conversa com o banco de dados através do Prisma.

Regras: o Prisma é usado **só** nos repositories; a lógica fica **só** nos services; um módulo não lê as tabelas de outro módulo, ele chama o service dele.

## 4. TypeScript

- Modo `strict` sempre ligado.
- `any` é proibido: se não sei o tipo, descubro ou uso `unknown`.
- Todo dado que entra (requisições, arquivos CSV, APIs externas) passa por uma validação com Zod.

## 5. Erros e logs

- Os erros nunca são ignorados: ou são tratados, ou sobem com uma mensagem clara.
- Os logs não contêm senhas, tokens, valores ou dados bancários.

## 6. Git

- A `main` sempre contém código funcionando.
- Um branch para cada funcionalidade: `feat/daily-checkin`, `fix/streak-bug`.
- Commits pequenos, um por ideia, com prefixo: `feat:`, `fix:`, `docs:`, `test:`, `chore:`. Exemplo: `feat: add habit streak calculation`.
- **Nunca** fazer commit de `.env`, senhas, tokens ou do arquivo do banco de dados.

## 7. Testes

- Vitest para a lógica importante: os services (sequência de hábitos, patrimônio líquido, orçamento).
- Bug encontrado = primeiro um teste que o reproduz, depois a correção.
- Não se testa tudo: testa-se aquilo que errar custaria caro.

## 8. Formatação

O ESLint e o Prettier cuidam do estilo e da formatação automaticamente. Nada de discutir vírgulas e espaços.

## 9. Explicar o porquê

Um comentário diz **por que** algo está ali, não o que faz (isso o código já diz). Toda escolha não óbvia ganha uma linha de explicação, e as importantes ganham uma ADR.

## 10. Dependências

Uma biblioteca só é adicionada se for realmente necessária. Antes de adicionar: o que ela resolve, quão bem é mantida, dá para viver sem ela? As dependências são atualizadas com regularidade.

## 11. Quando uma fase termina

Uma fase só se fecha quando funciona, tem testes mínimos e o backup está verificado.
