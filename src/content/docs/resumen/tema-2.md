---
title: 'Tema 2. Algoritmos y su coste'
description: Resumen del tema 2 de Grafos y Complejidad para repasar.
sidebar:
  label: '2. Algoritmos y su coste'
  order: 2
---

## Medir el coste

- [[algoritmo|Algoritmo]]: pasos finitos y precisos que aciertan con cualquier entrada válida.
- [[coste-de-un-algoritmo|Coste]] $T(n)$: número de operaciones elementales según el tamaño $n$ de la entrada. No
  se mide en segundos.
- [[caso-peor|Caso peor]]: el mayor coste entre las entradas de tamaño $n$. Es el que se usa.

## Notación O

- [[notacion-o|Notación O]]: $f(n)$ es $O(g(n))$ si $f(n) \le c \cdot g(n)$ a partir de algún $n_0$. Es un tope.
- [[ordenes-de-crecimiento|Para hallar el orden]]: quedarse con el término que más crece y quitar las constantes.

$$
1 < \log n < n < n \log n < n^2 < n^3 < 2^n < n!
$$

## Calcular el coste

| Estructura | [[coste-de-bucles\|Cómo se cuenta]] |
|---|---|
| Un trozo tras otro | se suman: queda el mayor |
| Bucle | vueltas × coste de cada vuelta (o la suma, si cambia) |
| Condicional | la rama más cara |
| Lo que queda [[coste-logaritmico\|se divide por dos]] en cada vuelta | $O(\log n)$ |

- Comparar todas las parejas: $\frac{n(n-1)}{2}$, que es $O(n^2)$.
- Búsqueda en una lista: $O(n)$ si está desordenada; $O(\log n)$, con la búsqueda binaria, si está ordenada.

## Eficiente o no

- [[algoritmo-eficiente|Eficiente]]: coste polinómico, $O(n^k)$.
- Probar todos los subconjuntos, $2^n$, o todas las ordenaciones, $n!$, no lo es.

## Errores típicos

- Multiplicar dos bucles que van seguidos: se multiplican los que están uno dentro del otro.
- Confundir $n^2$ con $2^n$.
- Usar la búsqueda binaria en una lista sin ordenar.
