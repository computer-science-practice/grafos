---
title: 'Topic 1. Functions and counting'
description: Summary of topic 1 of Graphs and Complexity for revision.
sidebar:
  label: '1. Functions and counting'
  order: 1
---

## Functions

- [[producto-cartesiano|Cartesian product]]: all the pairs $(a, b)$; $|A \times B| = |A| \cdot |B|$.
  [[relacion-binaria|Relation]]: a subset of those pairs.
- [[funcion|Function]] $f: A \to B$: to each element of $A$, exactly one of $B$.
- [[tipos-de-funcion|Injective]]: no repeated image. **Surjective**: reaches all of $B$. **Bijective**: both, and
  then it has an inverse. It depends on the domain and the codomain, not only on the formula.

## The size of a set

- [[cardinal|Cardinality]]: with $A$ and $B$ finite, injective gives $|A| \le |B|$; surjective, $|A| \ge |B|$;
  bijective, $|A| = |B|$. A set with $n$ elements has $2^n$ subsets.
- [[conjunto-numerable|Countable]]: it can be written as a list. $\mathbb{N}$, $\mathbb{Z}$ and $\mathbb{Q}$ are;
  $\mathbb{R}$ is not.

## Counting rules

- [[regla-de-la-suma|Sum]]: one thing **or** the other. If they overlap, $|A \cup B| = |A| + |B| - |A \cap B|$.
- [[regla-del-producto|Product]]: one thing **and** then another.
- "At least one": total minus those with none.
- [[principio-del-palomar|Pigeonhole]]: $n$ objects in $m$ boxes, some box has at least $\lceil n/m \rceil$.

## Which formula to use

| Choosing $k$ out of $n$ | Without repetition | With repetition |
|---|---|---|
| **Order matters** | [[variaciones\|Arrangements]]: $\dfrac{n!}{(n-k)!}$ | $n^k$ |
| **It does not** | [[combinaciones\|Combinations]]: $\dbinom{n}{k}$ | [[combinaciones-con-repeticion\|With repetition]]: $\dbinom{n+k-1}{k}$ |

- Ordering $n$ objects: $n!$. If some are [[permutaciones-con-repeticion|identical]], divide by the factorial of each
  group.

## Counting functions

- [[numero-de-funciones|Functions]] from $n$ elements to $m$: $m^n$ in total; $\frac{m!}{(m-n)!}$ injective if $n \le m$; $n!$
  bijective if $n = m$.

## Common mistakes

- Writing $n^m$ instead of $m^n$: the base is the size of the codomain.
- Using $n^k$ to share identical objects.
- Counting the same group twice in a different order.
