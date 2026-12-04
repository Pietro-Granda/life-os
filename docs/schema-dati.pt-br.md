# Esquema de dados: check-in e hábitos

Versão 1 · 4 de dezembro de 2026 · primeiro módulo (Fase 3)

Nomes no código: Question, Answer, CheckIn, Habit, HabitLog.

## Diagrama ER

```
pergunta ──< resposta >── check_in
                            │
habito ──< registro_habito >── check_in
```

`──<` lê-se "um para muitos": uma pergunta tem muitas respostas, mas cada resposta pertence a uma única pergunta.

## Regra fundamental: medidas e coisas

As respostas do check-in são de dois tipos:

- **Medidas do dia** (humor, energia, sono, água, estudo): vivem na tabela `resposta`.
- **Coisas que nascem** (um gasto, uma tarefa, um evento, uma pessoa com quem falei): são objetos de verdade e criam uma linha na tabela do próprio módulo (`movimentacao`, `tarefa`, `evento`...), ligada ao check-in. Esses módulos chegam em suas próprias fases.

Assim cada dado tem uma única casa.

## Tabelas

### pergunta
O catálogo de perguntas. As perguntas são dados, não código: para adicionar uma basta uma linha nova.

| Coluna | Significado |
|---|---|
| id | identificador |
| texto | a pergunta |
| area | mente, saúde, dinheiro, tarefas... |
| tipo | escala / número / sim-não / texto / lista |
| frequencia | dia / semana / mês |
| modo | rápido / noturno |
| ordem | posição no check-in |
| ativa | pode ser desligada sem apagar |

### check_in
Uma sessão de check-in.

| Coluna | Significado |
|---|---|
| id | identificador |
| data | o dia a que se refere |
| modo | rápido / noturno |
| iniciado_em, concluido_em | quando começou e terminou |
| nota_livre | diário, opcional |

### resposta
Uma linha para cada medida dada.

| Coluna | Significado |
|---|---|
| id | identificador |
| check_in_id | a qual check-in pertence |
| pergunta_id | a qual pergunta responde |
| valor | o valor dado |
| pulada | verdadeiro se não respondi (diferente de zero) |

### habito
| Coluna | Significado |
|---|---|
| id | identificador |
| nome | ex.: "ler 20 minutos" |
| ativo | pode ser desligado |
| criado_em | quando foi criado |

### registro_habito
| Coluna | Significado |
|---|---|
| id | identificador |
| habito_id | qual hábito |
| check_in_id | em qual check-in |
| data | dia |
| feito | sim/não: daqui se calcula a sequência (streak) |

## Restrições (verificações do banco de dados)

- As respostas do tipo escala devem estar entre 1 e 10.
- Uma pergunta não pode ter duas respostas no mesmo check-in.
- Um hábito não pode ter duas linhas para o mesmo dia.

## Ainda não existe

Tabelas de dinheiro, tarefas, calendário, saúde e relacionamentos: chegam em suas próprias fases, ligando-se ao `check_in`. O patrimônio líquido não tem pergunta: é calculado a partir das movimentações e dos saldos iniciais das contas.
