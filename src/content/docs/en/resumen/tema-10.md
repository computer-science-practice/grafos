---
title: 'Topic 10. Complexity classes'
description: Summary of topic 10 of Graphs and Complexity for revision.
sidebar:
  label: '10. Complexity classes'
  order: 10
---

## Problems

- [[problema-computacional|Problem]]: a general question. **Instance**: the question with specific data.
- [[problema-de-decision|Decision problem]]: yes-or-no answer. An optimisation problem becomes one by adding a limit $k$.
- [[tamano-de-la-entrada|Input size]]: the room the data take. A number $N$ takes its digits, $\log N$.

## Classes

| Class | Decision problems that… |
|---|---|
| [[clase-p\|P]] | can be **solved** in polynomial time |
| [[clase-np\|NP]] | when the answer is yes, can be **checked** in polynomial time with a certificate |
| [[coste-espacial\|PSPACE]] | can be solved with polynomial memory |
| [[clase-exp\|EXP]] | can be solved in exponential time |

$$
P \subseteq NP \subseteq PSPACE \subseteq EXP, \qquad P \ne EXP.
$$

- [[p-frente-a-np|P = NP?]] Nobody knows. It is believed not.
- To prove that a problem is in NP: the certificate, that it is short and how it is checked.

## SAT

- [[satisfacibilidad|SAT]]: are there values that make the formula true? It is in NP.
- **2SAT** is in P; for **3SAT** no polynomial algorithm is known.

## No algorithm

- [[problema-indecidible|Halting problem]]: undecidable. It is not slow: there is no algorithm.

## Common mistakes

- Reading NP as "not polynomial": all of P is in NP.
- Saying a problem has no polynomial algorithm when it is just that none is known.
- Taking the value of a number as the size of the input.
