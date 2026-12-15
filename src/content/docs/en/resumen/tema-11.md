---
title: 'Topic 11. Reductions and NP-completeness'
description: Summary of topic 11 of Graphs and Complexity for revision.
sidebar:
  label: '11. Reductions and NP-completeness'
  order: 11
---

## Reductions

- [[reduccion-polinomica|Polynomial reduction]]: translate in polynomial time each instance of $A$ into one of $B$ with the same answer. Written $A \le_p B$.
- $B$ is at least as hard as $A$. If $B$ is in P, so is $A$.

## NP-completeness

- [[np-completo|NP-hard]]: all those in NP reduce to it. **NP-complete**: NP-hard and also in NP.
- If an NP-complete problem is in P, then $P = NP$.
- [[teorema-de-cook|Cook-Levin]]: SAT is NP-complete. So is 3SAT.
- [[demostrar-np-completitud|To prove it]]: 1) it is in NP; 2) reduce **a known NP-complete problem to the new one**.

## NP-complete problems

| Problem | Question |
|---|---|
| [[clique-e-independiente\|Clique]] | are there $k$ vertices all joined to one another? |
| Independent set | are there $k$ vertices with no edge between them? |
| [[recubrimiento-de-vertices\|Vertex cover]] | do $k$ vertices touch every edge? |
| [[conjunto-dominante\|Dominating set]] | is every vertex in the set of $k$ or a neighbour of it? |
| [[coloracion\|Colouring]] | are $k$ colours enough? (with $k = 2$, in P) |
| [[suma-de-subconjuntos\|Subset sum, partition]] | do some numbers add up to exactly $s$? And to half the total? |
| [[mochila\|Knapsack]] | can value $v$ be reached without exceeding weight $W$? |

- Clique in $G$ ⇔ independent set in $G^c$. Independent set of $k$ ⇔ vertex cover of $n - k$.
- [[primalidad-y-factorizacion|Primality]]: in P. **Factoring**: in NP, with no known polynomial algorithm and not believed to be NP-complete.

## What to do with one

[[afrontar-un-problema-np-completo|Four ways]]: small cases, special data, approximation with a guarantee or a heuristic.

## Common mistakes

- Doing the reduction the wrong way round.
- Forgetting to prove that the problem is in NP.
- Taking $O(n \cdot W)$ as polynomial.
