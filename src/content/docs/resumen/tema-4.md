---
title: 'Tema 4. Recorridos'
description: Resumen del tema 4 de Grafos y Complejidad para repasar.
sidebar:
  label: '4. Recorridos'
  order: 4
---

## Formas de moverse

[[recorrido|Recorrido]]: lista de vértices, cada uno vecino del siguiente. Longitud: número de aristas.

| [[tipos-de-recorrido\|Nombre]] | No repite | ¿Cerrado? |
|---|---|---|
| Itinerario | aristas | da igual |
| Camino | vértices | no |
| Circuito | aristas | sí |
| Ciclo | vértices, salvo el primero y último | sí |

- Si se puede ir de $u$ a $v$, hay un camino de $u$ a $v$.
- Si todos los grados son $\ge 2$, [[grado-y-ciclos|hay algún ciclo]].

## Búsquedas

| | [[busqueda-en-profundidad\|Profundidad (DFS)]] | [[busqueda-en-anchura\|Anchura (BFS)]] |
|---|---|---|
| [[pila-y-cola\|Pendientes]] | pila: sale el último que entró | cola: sale el primero que entró |
| Avanza | a un vecino nuevo; si no hay, retrocede | por capas: todos los vecinos |
| Coste con listas | $O(n + m)$ | $O(n + m)$ |
| Coste con matriz | $O(n^2)$ | $O(n^2)$ |

- Las dos visitan todos los vértices a los que se puede llegar desde el inicio.
- La búsqueda en anchura da los caminos con menos aristas.

## Errores típicos

- Contar vértices en lugar de aristas al dar la longitud.
- No marcar los vértices al meterlos en la cola: entran repetidos.
- En la búsqueda en profundidad, seguir desde el primero de la pila en lugar del último.
