---
title: 'Tema 6. Caminos mínimos'
description: Resumen del tema 6 de Grafos y Complejidad para repasar.
sidebar:
  label: '6. Caminos mínimos'
  order: 6
---

## Distancias

- [[distancia|Distancia]] $d(u, v)$: longitud del camino más corto; $\infty$ si no hay camino.
- [[excentricidad|Excentricidad]]: distancia al vértice más lejano. **Radio**: la menor. **Diámetro**: la mayor. **Centro**:
  los vértices con excentricidad igual al radio.
- [[camino-minimo|Camino mínimo]]: el de menor suma de pesos, no el de menos aristas.

## Algoritmos

| Algoritmo | Qué calcula | Cuándo | Coste |
|---|---|---|---|
| [[camino-minimo-sin-pesos\|Búsqueda en anchura]] | de uno a todos | sin pesos | $O(n + m)$ |
| [[dijkstra\|Dijkstra]] | de uno a todos | pesos $\ge 0$ | $O(n^2)$ |
| [[floyd\|Floyd]] | entre todas las parejas | sin ciclos negativos | $O(n^3)$ |

**Dijkstra**, paso a paso:

1. $d[s] = 0$ y el resto $\infty$.
2. Fijar el pendiente con menor $d$, $u$.
3. Para cada vecino pendiente $v$: si $d[u] + p(u, v) < d[v]$, actualizar $d[v]$ y anotar que viene de $u$.
4. Repetir hasta fijarlos todos. Los caminos se leen hacia atrás.

**Floyd**: para $k = 1, \dots, n$, $d_{ij} \leftarrow \min(d_{ij}, d_{ik} + d_{kj})$.

## Errores típicos

- Usar Dijkstra con pesos negativos.
- Fijar en Dijkstra el vértice que se acaba de actualizar en lugar del que tiene menor distancia.
- Poner en Floyd el bucle de $k$ por dentro.
