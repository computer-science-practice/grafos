---
title: 'Tema 9. Grafos eulerianos y hamiltonianos'
description: Resumen del tema 9 de Grafos y Complejidad para repasar.
sidebar:
  label: '9. Grafos eulerianos y hamiltonianos'
  order: 9
---

## Eulerianos: todas las aristas

- [[circuito-euleriano|Circuito euleriano]]: pasa una vez por cada arista y vuelve al inicio.
- [[teorema-de-euler|Teorema de Euler]]: en un grafo conexo, existe si y solo si todos los grados son pares.
- [[itinerario-euleriano|Itinerario abierto]]: existe si y solo si hay exactamente dos vértices de grado impar, que son el principio y el
  final.
- Dirigidos: fuertemente conexo y $g^+(v) = g^-(v)$ en cada vértice.
- [[hierholzer|Hierholzer]]: formar un circuito, insertar otro donde queden aristas y repetir. Coste $O(n + m)$.

## Hamiltonianos: todos los vértices

[[ciclo-hamiltoniano|Ciclo hamiltoniano]]: pasa una vez por cada vértice y vuelve al inicio.

| Para demostrar que… | Se usa |
|---|---|
| [[condiciones-necesarias-hamiltoniano\|no lo es]] | un vértice de grado $1$ o de corte; quitar $k$ vértices y obtener más de $k$ componentes; bipartito con grupos distintos |
| [[condiciones-suficientes-hamiltoniano\|sí lo es]] | dar el ciclo; Dirac: $g(v) \ge \frac{n}{2}$; Ore: $g(u) + g(v) \ge n$ si no son vecinos |

## Viajante

- [[viajante|TSP]]: ciclo hamiltoniano de menor peso en un grafo completo. Hay $\frac{(n-1)!}{2}$ ciclos.
- [[aproximacion-del-viajante|Aproximación]]: árbol generador mínimo, preorden y volver. Con desigualdad triangular, como mucho el doble del
  óptimo.

## Errores típicos

- Confundir aristas (euleriano) con vértices (hamiltoniano).
- Decir que un grafo no es hamiltoniano porque no cumple Dirac.
- Usar el teorema de Euler sin comprobar que el grafo es conexo.
