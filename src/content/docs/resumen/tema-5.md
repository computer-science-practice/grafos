---
title: 'Tema 5. Conectividad'
description: Resumen del tema 5 de Grafos y Complejidad para repasar.
sidebar:
  label: '5. Conectividad'
  order: 5
---

## Conexión

- [[grafo-conexo|Conexo]]: entre cada dos vértices hay un camino.
- [[componente-conexa|Componentes conexas]]: las piezas del grafo. Un vértice aislado es una.
- [[test-de-conexion|Comprobarlo]]: una búsqueda desde cualquier vértice. Conexo si visita los $n$. Coste $O(n + m)$.

## Número de aristas

Con $n$ vértices y $k$ [[aristas-y-componentes|componentes]]:

$$
n - k \le m \le \frac{(n-k)(n-k+1)}{2}.
$$

- $m < n - 1$: seguro que no es conexo.
- $m > \frac{(n-1)(n-2)}{2}$: seguro que es conexo.
- Entre medias hay que comprobarlo.

## Puntos débiles

- [[vertice-de-corte-y-puente|Vértice de corte]]: al quitarlo aumentan las componentes. **Puente**: lo mismo, con una
  arista.
- Una arista es un puente si y solo si no está en ningún ciclo.

## Digrafos y bipartitos

- [[fuertemente-conexo|Fuertemente conexo]]: se puede ir de cada vértice a cualquier otro por los arcos. Se comprueba con
  dos búsquedas desde un vértice: una con los arcos normales y otra con los arcos al revés.
- [[ciclos-impares|Bipartito]]: si y solo si no tiene ciclos de longitud impar. Con una búsqueda en anchura, no puede haber
  aristas dentro de una misma capa.

## Errores típicos

- Pensar que $n - 1$ aristas aseguran que el grafo es conexo.
- Olvidar los vértices aislados al contar componentes.
- En un digrafo, comprobar solo la ida.
