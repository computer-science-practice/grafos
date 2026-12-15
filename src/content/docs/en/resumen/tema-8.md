---
title: 'Topic 8. Minimum spanning trees'
description: Summary of topic 8 of Graphs and Complexity for revision.
sidebar:
  label: '8. Minimum spanning trees'
  order: 8
---

## Spanning trees

- [[arbol-generador|Spanning tree]]: a tree that contains all the vertices of the graph. It exists if and only if the graph is connected, and
  it has $n - 1$ edges.
- Without weights, any search gives one: $O(n + m)$.
- [[arbol-generador-minimo|Minimum]]: the one with the smallest total weight. Unique if all the weights are different.
- [[propiedad-del-corte|Cut property]]: when the vertices are separated into two groups, the cheapest edge between them can always be
  chosen.

## Algorithms

| | [[kruskal\|Kruskal]] | [[prim\|Prim]] |
|---|---|---|
| Step | the cheapest edge that closes no cycle | the cheapest one leading out of the tree |
| Maintains | several pieces | a single tree |
| Ends | with $n - 1$ edges | with all the vertices inside |
| Cost | $O(m \log m)$ | $O(n^2)$ |

- For the **maximum** spanning tree, do the same with the most expensive edge.

## Common mistakes

- Using the minimum spanning tree to find shortest paths.
- In Kruskal, discarding an edge because it does not touch those chosen: it is only discarded if it closes a cycle.
- In Prim, looking only at the edges of the last vertex added: all those leading out of the tree count.
