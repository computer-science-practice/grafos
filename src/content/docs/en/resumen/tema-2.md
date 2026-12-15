---
title: 'Topic 2. Algorithms and their cost'
description: Summary of topic 2 of Graphs and Complexity for revision.
sidebar:
  label: '2. Algorithms and their cost'
  order: 2
---

## Measuring the cost

- [[algoritmo|Algorithm]]: finite, precise steps that work for every valid input.
- [[coste-de-un-algoritmo|Cost]] $T(n)$: number of elementary operations depending on the input size $n$. It is not
  measured in seconds.
- [[caso-peor|Worst case]]: the largest cost over the inputs of size $n$. It is the one we use.

## Big O notation

- [[notacion-o|Big O]]: $f(n)$ is $O(g(n))$ if $f(n) \le c \cdot g(n)$ from some $n_0$ on. It is a ceiling.
- [[ordenes-de-crecimiento|To find the order]]: keep the fastest-growing term and drop the constants.

$$
1 < \log n < n < n \log n < n^2 < n^3 < 2^n < n!
$$

## Working out the cost

| Structure | [[coste-de-bucles\|How it is counted]] |
|---|---|
| One piece after another | add them: the largest remains |
| Loop | passes × cost of each pass (or the sum, if it changes) |
| Conditional | the most expensive branch |
| What remains [[coste-logaritmico\|is halved]] at each pass | $O(\log n)$ |

- Comparing every pair: $\frac{n(n-1)}{2}$, which is $O(n^2)$.
- Searching a list: $O(n)$ if it is unsorted; $O(\log n)$, with binary search, if it is sorted.

## Efficient or not

- [[algoritmo-eficiente|Efficient]]: polynomial cost, $O(n^k)$.
- Trying all the subsets, $2^n$, or all the orderings, $n!$, is not.

## Common mistakes

- Multiplying two loops that run one after the other: only nested loops multiply.
- Confusing $n^2$ with $2^n$.
- Using binary search on an unsorted list.
