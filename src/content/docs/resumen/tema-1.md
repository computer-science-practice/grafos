---
title: 'Tema 1. Funciones y conteo'
description: Resumen del tema 1 de Grafos y Complejidad para repasar.
sidebar:
  label: '1. Funciones y conteo'
  order: 1
---

## Funciones

- [[producto-cartesiano|Producto cartesiano]]: todos los pares $(a, b)$; $|A \times B| = |A| \cdot |B|$.
  [[relacion-binaria|Relación]]: un subconjunto de esos pares.
- [[funcion|Función]] $f: A \to B$: a cada elemento de $A$, exactamente uno de $B$.
- [[tipos-de-funcion|Inyectiva]]: no repite imagen. **Sobreyectiva**: llega a todo $B$. **Biyectiva**: las dos
  cosas, y entonces tiene inversa. Depende del dominio y del codominio, no solo de la fórmula.

## Tamaño de un conjunto

- [[cardinal|Cardinal]]: con $A$ y $B$ finitos, inyectiva da $|A| \le |B|$; sobreyectiva, $|A| \ge |B|$; biyectiva,
  $|A| = |B|$. Un conjunto de $n$ elementos tiene $2^n$ subconjuntos.
- [[conjunto-numerable|Numerable]]: se puede poner en una lista. $\mathbb{N}$, $\mathbb{Z}$ y $\mathbb{Q}$ lo son;
  $\mathbb{R}$, no.

## Reglas para contar

- [[regla-de-la-suma|Suma]]: una cosa **o** la otra. Si se solapan, $|A \cup B| = |A| + |B| - |A \cap B|$.
- [[regla-del-producto|Producto]]: una cosa **y** después otra.
- "Al menos uno": total menos los que no tienen ninguno.
- [[principio-del-palomar|Palomar]]: $n$ objetos en $m$ cajas, alguna tiene al menos $\lceil n/m \rceil$.

## Qué fórmula usar

| Elegir $k$ de $n$ | Sin repetir | Repitiendo |
|---|---|---|
| **Importa el orden** | [[variaciones\|Variaciones]]: $\dfrac{n!}{(n-k)!}$ | $n^k$ |
| **No importa** | [[combinaciones\|Combinaciones]]: $\dbinom{n}{k}$ | [[combinaciones-con-repeticion\|Con repetición]]: $\dbinom{n+k-1}{k}$ |

- Ordenar $n$ objetos: $n!$. Si hay [[permutaciones-con-repeticion|iguales]], se divide entre el factorial de cada
  grupo.

## Contar funciones

- [[numero-de-funciones|Funciones]] de $n$ elementos en $m$: $m^n$ en total; $\frac{m!}{(m-n)!}$ inyectivas si $n \le m$; $n!$
  biyectivas si $n = m$.

## Errores típicos

- Escribir $n^m$ en lugar de $m^n$: la base es el tamaño del codominio.
- Usar $n^k$ para repartir objetos iguales.
- Contar dos veces el mismo grupo en distinto orden.
