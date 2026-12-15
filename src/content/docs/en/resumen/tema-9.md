---
title: 'Topic 9. Eulerian and Hamiltonian graphs'
description: Summary of topic 9 of Graphs and Complexity for revision.
sidebar:
  label: '9. Eulerian and Hamiltonian graphs'
  order: 9
---

## Eulerian: every edge

- [[circuito-euleriano|Eulerian circuit]]: goes once along each edge and returns to the start.
- [[teorema-de-euler|Euler's theorem]]: in a connected graph, it exists if and only if all the degrees are even.
- [[itinerario-euleriano|Open trail]]: it exists if and only if there are exactly two vertices of odd degree, which are the start and the end.
- Directed: strongly connected and $g^+(v) = g^-(v)$ at each vertex.
- [[hierholzer|Hierholzer]]: form a circuit, insert another one where there are edges left and repeat. Cost $O(n + m)$.

## Hamiltonian: every vertex

[[ciclo-hamiltoniano|Hamiltonian cycle]]: goes once through each vertex and returns to the start.

| To prove that… | Use |
|---|---|
| [[condiciones-necesarias-hamiltoniano\|it is not]] | a vertex of degree $1$ or a cut vertex; removing $k$ vertices and getting more than $k$ components; bipartite with different groups |
| [[condiciones-suficientes-hamiltoniano\|it is]] | give the cycle; Dirac: $g(v) \ge \frac{n}{2}$; Ore: $g(u) + g(v) \ge n$ for non-neighbours |

## Travelling salesman

- [[viajante|TSP]]: Hamiltonian cycle of smallest weight in a complete graph. There are $\frac{(n-1)!}{2}$ cycles.
- [[aproximacion-del-viajante|Approximation]]: minimum spanning tree, preorder and return. With the triangle inequality, at most twice the
  optimum.

## Common mistakes

- Confusing edges (Eulerian) with vertices (Hamiltonian).
- Saying that a graph is not Hamiltonian because it fails Dirac's condition.
- Using Euler's theorem without checking that the graph is connected.
