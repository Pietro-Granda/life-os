# Data schema: check-in and habits

Version 1 · December 4, 2026 · first module (Phase 3)

## ER diagram

```
question ──< answer >── check_in
                          │
habit ──< habit_log >── check_in
```

`──<` reads as "one to many": a question has many answers, but each answer belongs to a single question.

## Fundamental rule: measurements and things

Check-in answers are of two kinds:

- **Measurements of the day** (mood, energy, sleep, water, study): they live in the `answer` table.
- **Things that come into being** (an expense, a task, an event, a person I talked to): they are real objects and create a row in the table of their own module (`transaction`, `task`, `event`...), linked to the check-in. Those modules arrive in their own phases.

This way every piece of data has a single home.

## Tables

### question
The catalog of questions. Questions are data, not code: adding one only takes a new row.

| Column | Meaning |
|---|---|
| id | identifier |
| text | the question |
| area | mind, health, money, tasks... |
| type | scale / number / yes-no / text / list |
| frequency | day / week / month |
| mode | quick / evening |
| order | position in the check-in |
| active | can be switched off without deleting |

### check_in
One check-in session.

| Column | Meaning |
|---|---|
| id | identifier |
| date | the day it refers to |
| mode | quick / evening |
| started_at, completed_at | when it started and finished |
| free_note | journal, optional |

### answer
One row for each measurement given.

| Column | Meaning |
|---|---|
| id | identifier |
| check_in_id | which check-in it belongs to |
| question_id | which question it answers |
| value | the value given |
| skipped | true if I did not answer (different from zero) |

### habit
| Column | Meaning |
|---|---|
| id | identifier |
| name | e.g. "read 20 minutes" |
| active | can be switched off |
| created_at | when it was created |

### habit_log
| Column | Meaning |
|---|---|
| id | identifier |
| habit_id | which habit |
| check_in_id | in which check-in |
| date | day |
| done | yes/no: the streak is calculated from this |

## Constraints (database checks)

- Scale answers must be between 1 and 10.
- A question cannot have two answers in the same check-in.
- A habit cannot have two rows for the same day.

## Not there yet

Tables for money, tasks, calendar, health and relationships: they arrive in their own phases, linking to `check_in`. Net worth has no question: it is calculated from transactions and the starting balances of the accounts.
