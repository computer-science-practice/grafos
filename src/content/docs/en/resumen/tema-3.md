---
title: 'Topic 3. Graphs'
description: Summary of topic 3 of Graphs and Complexity for revision.
sidebar:
  label: '3. Graphs'
  order: 3
---

## The basics

- [[grafo|Graph]] $G = (V, A)$: vertices and edges. [[orden-y-medida|Order]] $n = |V|$, size $m = |A|$, with
  $m \le \frac{n(n-1)}{2}$.
- [[grado|Degree]] $g(v)$: number of edges that meet at $v$.
- [[lema-del-apreton-de-manos|Handshaking]]: $\sum g(v) = 2m$. The number of vertices with odd degree is even.

## Families

| Graph | Size |
|---|---|
| [[grafos-elementales\|Null]] $N_n$ | $0$ |
| Path $T_n$ | $n - 1$ |
| Cycle $C_n$ | $n$ |
| Complete $K_n$ | $\frac{n(n-1)}{2}$ |
| [[grafo-bipartito\|Complete bipartite]] $K_{r,s}$ | $r \cdot s$ |
| [[grafo-regular\|Regular]] of degree $r$ | $\frac{n \cdot r}{2}$ |

- **Bipartite**: the vertices split into two groups with no edges inside either.
- [[subgrafo|Induced subgraph]]: all the edges between the chosen vertices. **Spanning**: all the vertices.

## Graphical sequences

- [[secuencia-grafica|Graphical]]: it is the degree list of some graph. Necessary: even sum and maximum $\le n - 1$.
- [[havel-hakimi|Havel-Hakimi]]: sort, remove the largest $d$, subtract $1$ from the next $d$ and repeat. All zeros, yes; a
  negative number or not enough numbers, no.

## Operations

| Operation | Order | Size |
|---|---|---|
| [[grafo-complementario\|Complement]] | $n$ | $\frac{n(n-1)}{2} - m$ |
| [[operaciones-con-grafos\|Union]] $G_1 \cup G_2$ | $n_1 + n_2$ | $m_1 + m_2$ |
| Join $G_1 + G_2$ | $n_1 + n_2$ | $m_1 + m_2 + n_1 n_2$ |
| Product $G_1 \times G_2$ | $n_1 n_2$ | $n_1 m_2 + n_2 m_1$ |

- [[isomorfismo|Isomorphic]]: there is a bijection that preserves edges. A different order, size, degrees or number of
  triangles proves that they are not; if they match, that does not prove that they are.

## Other graphs and how to store them

- [[multigrafo|Multigraph]]: repeated edges. **Pseudograph**: loops too, which add $2$ to the degree.
- [[grafo-dirigido|Directed]]: arcs with a direction; $\sum g^+ = \sum g^- = m$. [[grafo-ponderado|Weighted]]: edges with a
  weight.
- [[matriz-de-adyacencia|Adjacency matrix]]: $O(n^2)$ space, for dense graphs.
  [[lista-de-adyacencia|List]]: $O(n + m)$ space, for sparse ones.
