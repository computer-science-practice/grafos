---
title: 'Tema 10. Clases de complejidad'
description: Resumen del tema 10 de Grafos y Complejidad para repasar.
sidebar:
  label: '10. Clases de complejidad'
  order: 10
---

## Problemas

- [[problema-computacional|Problema]]: pregunta general. **Ejemplar**: la pregunta con datos concretos.
- [[problema-de-decision|De decisión]]: respuesta sí o no. Uno de optimización se convierte añadiendo un límite $k$.
- [[tamano-de-la-entrada|Tamaño de la entrada]]: lo que ocupan los datos. Un número $N$ ocupa sus cifras, $\log N$.

## Clases

| Clase | Problemas de decisión que… |
|---|---|
| [[clase-p\|P]] | se **resuelven** en tiempo polinómico |
| [[clase-np\|NP]] | si la respuesta es sí, se **comprueban** en tiempo polinómico con un certificado |
| [[coste-espacial\|PSPACE]] | se resuelven con memoria polinómica |
| [[clase-exp\|EXP]] | se resuelven en tiempo exponencial |

$$
P \subseteq NP \subseteq PSPACE \subseteq EXP, \qquad P \ne EXP.
$$

- [[p-frente-a-np|¿P = NP?]] No se sabe. Se cree que no.
- Para demostrar que un problema está en NP: certificado, que sea corto y cómo se comprueba.

## SAT

- [[satisfacibilidad|SAT]]: ¿hay valores que hagan verdadera la fórmula? Está en NP.
- **2SAT** está en P; para **3SAT** no se conoce algoritmo polinómico.

## Sin algoritmo

- [[problema-indecidible|Problema de la parada]]: indecidible. No es lento, es que no hay algoritmo.

## Errores típicos

- Leer NP como "no polinómico": todo P está en NP.
- Decir que un problema no tiene algoritmo polinómico cuando solo es que no se conoce.
- Tomar el valor de un número como tamaño de la entrada.
