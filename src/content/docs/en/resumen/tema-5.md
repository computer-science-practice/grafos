---
title: 'Topic 5. Connectivity'
description: Summary of topic 5 of Graphs and Complexity for revision.
sidebar:
  label: '5. Connectivity'
  order: 5
---

## Connectivity

- [[grafo-conexo|Connected]]: there is a path between any two vertices.
- [[componente-conexa|Connected components]]: the pieces of the graph. An isolated vertex is one.
- [[test-de-conexion|Checking it]]: a search from any vertex. Connected if it visits all $n$. Cost $O(n + m)$.

## Number of edges

With $n$ vertices and $k$ [[aristas-y-componentes|components]]:

$$
n - k \le m \le \frac{(n-k)(n-k+1)}{2}.
$$

- $m < n - 1$: certainly not connected.
- $m > \frac{(n-1)(n-2)}{2}$: certainly connected.
- In between, it has to be checked.

## Weak points

- [[vertice-de-corte-y-puente|Cut vertex]]: removing it increases the number of components. **Bridge**: the same, with an
  edge.
- An edge is a bridge if and only if it lies on no cycle.

## Digraphs and bipartite graphs

- [[fuertemente-conexo|Strongly connected]]: you can get from each vertex to any other along the arcs. It is checked with two
  searches from one vertex: one with the arcs as they are and another with the arcs reversed.
- [[ciclos-impares|Bipartite]]: if and only if it has no cycles of odd length. In a breadth-first search, there can be no edges
  inside a layer.

## Common mistakes

- Thinking that $n - 1$ edges guarantee that the graph is connected.
- Forgetting isolated vertices when counting components.
- In a digraph, checking only the way out.
