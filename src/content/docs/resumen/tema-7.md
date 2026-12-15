---
title: 'Tema 7. Árboles'
description: Resumen del tema 7 de Grafos y Complejidad para repasar.
sidebar:
  label: '7. Árboles'
  order: 7
---

## Árboles

- [[arbol|Árbol]]: conexo y sin ciclos. **Bosque**: sin ciclos.
- [[hoja|Hoja]]: vértice de grado $1$. Todo árbol con $n \ge 2$ tiene al menos dos.
- [[caracterizacion-de-arboles|Basta con dos de tres]]: conexo, sin ciclos, $m = n - 1$. Equivale a que haya un solo camino entre
  cada dos vértices.
- Bosque con $k$ árboles: $m = n - k$.

## Con raíz

- [[arbol-con-raiz|Nivel]]: distancia a la raíz, que está en el nivel $0$. **Altura**: el mayor nivel.
- [[arbol-m-ario|Árbol m-ario]]: como mucho $m$ hijos. **Completo**: $m$ hijos o ninguno. **Equilibrado**: hojas en
  los niveles $h - 1$ y $h$.
- [[altura-y-hojas|Hojas y altura]]: $t \le m^h$, así que $h \ge \lceil \log_m t \rceil$.
- Completo con $i$ internos: $n = mi + 1$ y $t = (m - 1)i + 1$.

## Recorridos de un árbol binario

| [[recorridos-de-un-arbol\|Orden]] | Cómo |
|---|---|
| Preorden | raíz, izquierdo, derecho |
| Inorden | izquierdo, raíz, derecho |
| Postorden | izquierdo, derecho, raíz |

- El preorden o el postorden, junto con el inorden, permiten reconstruir el árbol.
- [[arbol-de-expresion|Expresiones]]: el postorden es la notación polaca inversa y se calcula con una pila.

## Errores típicos

- Dar por árbol un grafo solo porque $m = n - 1$.
- Contar la raíz como nivel $1$.
- En la notación polaca inversa, restar o dividir al revés.
