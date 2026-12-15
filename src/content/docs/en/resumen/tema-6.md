---
title: 'Topic 6. Shortest paths'
description: Summary of topic 6 of Graphs and Complexity for revision.
sidebar:
  label: '6. Shortest paths'
  order: 6
---

## Distances

- [[distancia|Distance]] $d(u, v)$: length of the shortest path; $\infty$ if there is no path.
- [[excentricidad|Eccentricity]]: distance to the farthest vertex. **Radius**: the smallest. **Diameter**: the largest. **Centre**:
  the vertices whose eccentricity equals the radius.
- [[camino-minimo|Shortest path]]: the one with the smallest sum of weights, not the one with fewest edges.

## Algorithms

| Algorithm | What it computes | When | Cost |
|---|---|---|---|
| [[camino-minimo-sin-pesos\|Breadth-first search]] | from one to all | no weights | $O(n + m)$ |
| [[dijkstra\|Dijkstra]] | from one to all | weights $\ge 0$ | $O(n^2)$ |
| [[floyd\|Floyd]] | between all pairs | no negative cycles | $O(n^3)$ |

**Dijkstra**, step by step:

1. $d[s] = 0$ and the rest $\infty$.
2. Settle the pending vertex with the smallest $d$, $u$.
3. For each pending neighbour $v$: if $d[u] + p(u, v) < d[v]$, update $d[v]$ and note that it comes from $u$.
4. Repeat until all are settled. Paths are read backwards.

**Floyd**: for $k = 1, \dots, n$, $d_{ij} \leftarrow \min(d_{ij}, d_{ik} + d_{kj})$.

## Common mistakes

- Using Dijkstra with negative weights.
- In Dijkstra, settling the vertex just updated instead of the one with the smallest distance.
- In Floyd, putting the loop over $k$ inside.
