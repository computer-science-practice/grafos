# Grafos y Complejidad

Asignatura de Grafos y Complejidad de **Computer Science Practice**, un proyecto con material de
refuerzo para el Grado en Ingeniería Informática. Explica la teoría de grafos, los algoritmos para
recorrerlos y encontrar caminos, y la complejidad computacional. El contenido sigue los planes de
estudio de las universidades españolas.

Web: https://computer-science-practice.github.io/grafos/

## Contenido

| Sección | Qué incluye |
|---|---|
| Temario | Explicación completa de cada tema, con ejemplos propios. |
| Conceptos | Una ficha por concepto: definiciones, propiedades, algoritmos… |
| Resumen | Versión condensada de cada tema, para repasar. |
| Ejercicios | Más de 850, de tres niveles, con pistas, corrección al momento y explicación. Unos son de tipo test; en otros se escribe el resultado: un número, un orden de vértices, un conjunto o unas aristas. Cada tema tiene además un examen. |
| Práctica rápida | Ejercicios al azar de uno en uno, de los temas y niveles que elijas. |
| Examen final | Diez preguntas al azar de los temas que elijas. |
| Recursos | Vídeos, libros abiertos y herramientas externas. |
| Referencias | De dónde sale el material, con la bibliografía de la asignatura. |

Todo está en español y en inglés. El español es la versión de referencia.

## Temario

Once temas en tres bloques:

**Fundamentos**

1. [Funciones y conteo](https://computer-science-practice.github.io/grafos/temario/tema-1/)
2. [Algoritmos y su coste](https://computer-science-practice.github.io/grafos/temario/tema-2/)

**Teoría de grafos**

3. [Grafos](https://computer-science-practice.github.io/grafos/temario/tema-3/)
4. [Recorridos](https://computer-science-practice.github.io/grafos/temario/tema-4/)
5. [Conectividad](https://computer-science-practice.github.io/grafos/temario/tema-5/)
6. [Caminos mínimos](https://computer-science-practice.github.io/grafos/temario/tema-6/)
7. [Árboles](https://computer-science-practice.github.io/grafos/temario/tema-7/)
8. [Árboles generadores mínimos](https://computer-science-practice.github.io/grafos/temario/tema-8/)
9. [Grafos eulerianos y hamiltonianos](https://computer-science-practice.github.io/grafos/temario/tema-9/)

**Complejidad computacional**

10. [Clases de complejidad](https://computer-science-practice.github.io/grafos/temario/tema-10/)
11. [Reducciones y NP-completitud](https://computer-science-practice.github.io/grafos/temario/tema-11/)

## Estructura

```
src/content/docs/        ← páginas en español
src/content/docs/en/     ← las mismas páginas en inglés
src/content/conceptos/   ← fichas de concepto (una por archivo YAML, en los dos idiomas)
src/content/ejercicios/  ← ejercicios de cada tema (uno por archivo YAML, en los dos idiomas)
src/content/temas/       ← cuántos ejercicios de cada nivel salen en la práctica y en el examen
astro.config.mjs         ← configuración de la asignatura
```

La configuración común, el encabezado, el pie, las fórmulas y el despliegue vienen del
repositorio compartido [toolkit](https://github.com/computer-science-practice/toolkit).

## Despliegue

Los cambios entran por pull request: `main` está protegida y solo se une lo que pasa las pruebas,
la compilación y las comprobaciones de la web, que se lanzan solas en cada pull request. Cada unión a
`main` publica la web en GitHub Pages automáticamente.

## Licencia

- **Contenido** (todo lo que hay en `src/content/`: temario, conceptos, resúmenes, ejercicios y
  exámenes): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)
  ([texto legal](LICENSE-CONTENT)). Puedes compartirlo y adaptarlo citando a Computer Science
  Practice, sin fines comerciales y con la misma licencia.
- **Código** (el resto): [licencia MIT](LICENSE).
