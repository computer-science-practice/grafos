---
title: 'Tema 3. Grafos'
description: Resumen del tema 3 de Grafos y Complejidad para repasar.
sidebar:
  label: '3. Grafos'
  order: 3
---

## Lo básico

- [[grafo|Grafo]] $G = (V, A)$: vértices y aristas. [[orden-y-medida|Orden]] $n = |V|$, medida $m = |A|$, con
  $m \le \frac{n(n-1)}{2}$.
- [[grado|Grado]] $g(v)$: número de aristas que llegan a $v$.
- [[lema-del-apreton-de-manos|Apretón de manos]]: $\sum g(v) = 2m$. El número de vértices de grado impar es par.

## Familias

| Grafo | Medida |
|---|---|
| [[grafos-elementales\|Nulo]] $N_n$ | $0$ |
| Trayecto $T_n$ | $n - 1$ |
| Ciclo $C_n$ | $n$ |
| Completo $K_n$ | $\frac{n(n-1)}{2}$ |
| [[grafo-bipartito\|Bipartito completo]] $K_{r,s}$ | $r \cdot s$ |
| [[grafo-regular\|Regular]] de grado $r$ | $\frac{n \cdot r}{2}$ |

- **Bipartito**: los vértices se separan en dos grupos sin aristas dentro de ninguno.
- [[subgrafo|Subgrafo inducido]]: todas las aristas entre los vértices elegidos. **Generador**: todos los vértices.

## Secuencias gráficas

- [[secuencia-grafica|Gráfica]]: es la lista de grados de algún grafo. Necesario: suma par y máximo $\le n - 1$.
- [[havel-hakimi|Havel-Hakimi]]: ordenar, quitar el mayor $d$, restar $1$ a los $d$ siguientes y repetir. Todo ceros, sí;
  un negativo o faltan números, no.

## Operaciones

| Operación | Orden | Medida |
|---|---|---|
| [[grafo-complementario\|Complementario]] | $n$ | $\frac{n(n-1)}{2} - m$ |
| [[operaciones-con-grafos\|Unión]] $G_1 \cup G_2$ | $n_1 + n_2$ | $m_1 + m_2$ |
| Suma $G_1 + G_2$ | $n_1 + n_2$ | $m_1 + m_2 + n_1 n_2$ |
| Producto $G_1 \times G_2$ | $n_1 n_2$ | $n_1 m_2 + n_2 m_1$ |

- [[isomorfismo|Isomorfos]]: hay una biyección que conserva las aristas. Orden, medida, grados o triángulos distintos
  demuestran que no lo son; que coincidan no demuestra que sí.

## Otros grafos y cómo guardarlos

- [[multigrafo|Multigrafo]]: aristas repetidas. **Pseudografo**: también lazos, que suman $2$ al grado.
- [[grafo-dirigido|Dirigido]]: arcos con sentido; $\sum g^+ = \sum g^- = m$. [[grafo-ponderado|Ponderado]]: aristas con
  peso.
- [[matriz-de-adyacencia|Matriz de adyacencia]]: espacio $O(n^2)$, para grafos densos.
  [[lista-de-adyacencia|Lista]]: espacio $O(n + m)$, para dispersos.
