---
title: 'Tema 11. Reducciones y NP-completitud'
description: Resumen del tema 11 de Grafos y Complejidad para repasar.
sidebar:
  label: '11. Reducciones y NP-completitud'
  order: 11
---

## Reducciones

- [[reduccion-polinomica|Reducción polinómica]]: traducir en tiempo polinómico cada ejemplar de $A$ a uno de $B$ con la misma respuesta. Se escribe $A \le_p B$.
- $B$ es al menos tan difícil como $A$. Si $B$ está en P, $A$ también.

## NP-completitud

- [[np-completo|NP-difícil]]: todos los de NP se reducen a él. **NP-completo**: NP-difícil y además en NP.
- Si un NP-completo está en P, entonces $P = NP$.
- [[teorema-de-cook|Cook-Levin]]: SAT es NP-completo. 3SAT, también.
- [[demostrar-np-completitud|Para demostrarlo]]: 1) está en NP; 2) reducir **un NP-completo conocido al problema nuevo**.

## Problemas NP-completos

| Problema | Pregunta |
|---|---|
| [[clique-e-independiente\|Clique]] | ¿hay $k$ vértices unidos todos entre sí? |
| Conjunto independiente | ¿hay $k$ vértices sin ninguna arista entre ellos? |
| [[recubrimiento-de-vertices\|Recubrimiento]] | ¿tocan $k$ vértices todas las aristas? |
| [[conjunto-dominante\|Dominante]] | ¿están todos los vértices en el conjunto de $k$ o son vecinos suyos? |
| [[coloracion\|Coloración]] | ¿bastan $k$ colores? (con $k = 2$, en P) |
| [[suma-de-subconjuntos\|Suma de subconjuntos, partición]] | ¿hay números que sumen justo $s$?, ¿y la mitad del total? |
| [[mochila\|Mochila]] | ¿se llega al valor $v$ sin pasar del peso $W$? |

- Clique en $G$ ⇔ independiente en $G^c$. Independiente de $k$ ⇔ recubrimiento de $n - k$.
- [[primalidad-y-factorizacion|Primalidad]]: en P. **Factorización**: en NP, no se conoce algoritmo polinómico ni se cree NP-completa.

## Qué hacer ante uno

[[afrontar-un-problema-np-completo|Cuatro caminos]]: casos pequeños, datos especiales, aproximación con garantía o heurística.

## Errores típicos

- Hacer la reducción al revés.
- Olvidar demostrar que el problema está en NP.
- Tomar $O(n \cdot W)$ por polinómico.
