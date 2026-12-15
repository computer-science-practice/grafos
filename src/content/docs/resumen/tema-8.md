---
title: 'Tema 8. Árboles generadores mínimos'
description: Resumen del tema 8 de Grafos y Complejidad para repasar.
sidebar:
  label: '8. Árboles generadores mínimos'
  order: 8
---

## Árboles generadores

- [[arbol-generador|Árbol generador]]: árbol que contiene todos los vértices del grafo. Existe si y solo si el grafo es conexo, y
  tiene $n - 1$ aristas.
- Sin pesos, lo da cualquier búsqueda: $O(n + m)$.
- [[arbol-generador-minimo|Mínimo]]: el de menor suma de pesos. Único si los pesos son todos distintos.
- [[propiedad-del-corte|Propiedad del corte]]: al separar los vértices en dos grupos, la arista más barata entre ellos siempre se
  puede elegir.

## Algoritmos

| | [[kruskal\|Kruskal]] | [[prim\|Prim]] |
|---|---|---|
| Paso | la arista más barata que no cierre ciclo | la más barata que salga del árbol |
| Mantiene | varios trozos | un solo árbol |
| Termina | con $n - 1$ aristas | con todos los vértices dentro |
| Coste | $O(m \log m)$ | $O(n^2)$ |

- Para el árbol generador **máximo**, lo mismo con la arista más cara.

## Errores típicos

- Usar el árbol generador mínimo para hallar caminos mínimos.
- En Kruskal, descartar una arista porque no toca a las elegidas: solo se descarta si cierra un ciclo.
- En Prim, mirar solo las aristas del último vértice añadido: cuentan todas las que salen del árbol.
