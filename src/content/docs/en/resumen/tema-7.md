---
title: 'Topic 7. Trees'
description: Summary of topic 7 of Graphs and Complexity for revision.
sidebar:
  label: '7. Trees'
  order: 7
---

## Trees

- [[arbol|Tree]]: connected and with no cycles. **Forest**: no cycles.
- [[hoja|Leaf]]: vertex of degree $1$. Every tree with $n \ge 2$ has at least two.
- [[caracterizacion-de-arboles|Two out of three are enough]]: connected, no cycles, $m = n - 1$. Equivalent to having a single path
  between any two vertices.
- Forest with $k$ trees: $m = n - k$.

## Rooted

- [[arbol-con-raiz|Level]]: distance to the root, which is at level $0$. **Height**: the largest level.
- [[arbol-m-ario|m-ary tree]]: at most $m$ children. **Complete**: $m$ children or none. **Balanced**: leaves at levels $h - 1$ and
  $h$.
- [[altura-y-hojas|Leaves and height]]: $t \le m^h$, so $h \ge \lceil \log_m t \rceil$.
- Complete with $i$ internal vertices: $n = mi + 1$ and $t = (m - 1)i + 1$.

## Traversals of a binary tree

| [[recorridos-de-un-arbol\|Order]] | How |
|---|---|
| Preorder | root, left, right |
| Inorder | left, root, right |
| Postorder | left, right, root |

- The preorder or the postorder, together with the inorder, allow the tree to be rebuilt.
- [[arbol-de-expresion|Expressions]]: the postorder is reverse Polish notation and is computed with a stack.

## Common mistakes

- Taking a graph for a tree just because $m = n - 1$.
- Counting the root as level $1$.
- In reverse Polish notation, subtracting or dividing the wrong way round.
