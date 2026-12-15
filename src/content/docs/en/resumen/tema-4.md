---
title: 'Topic 4. Traversals'
description: Summary of topic 4 of Graphs and Complexity for revision.
sidebar:
  label: '4. Traversals'
  order: 4
---

## Ways of moving

[[recorrido|Walk]]: a list of vertices, each one a neighbour of the next. Length: number of edges.

| [[tipos-de-recorrido\|Name]] | Does not repeat | Closed? |
|---|---|---|
| Trail | edges | either way |
| Path | vertices | no |
| Circuit | edges | yes |
| Cycle | vertices, except the first and last | yes |

- If you can get from $u$ to $v$, there is a path from $u$ to $v$.
- If all the degrees are $\ge 2$, [[grado-y-ciclos|there is some cycle]].

## Searches

| | [[busqueda-en-profundidad\|Depth-first (DFS)]] | [[busqueda-en-anchura\|Breadth-first (BFS)]] |
|---|---|---|
| [[pila-y-cola\|Pending vertices]] | stack: last in, first out | queue: first in, first out |
| Moves | to a new neighbour; if none, goes back | in layers: all the neighbours |
| Cost with lists | $O(n + m)$ | $O(n + m)$ |
| Cost with a matrix | $O(n^2)$ | $O(n^2)$ |

- Both visit every vertex that can be reached from the start.
- Breadth-first search gives the paths with fewest edges.

## Common mistakes

- Counting vertices instead of edges when giving the length.
- Not marking vertices when they enter the queue: they go in repeatedly.
- In depth-first search, continuing from the first in the stack instead of the last.
