// @ts-check
import { defineSubject } from '@computer-science-practice/toolkit';

export default defineSubject({
	slug: 'grafos',
	parts: [
		{ label: { es: 'Fundamentos', en: 'Foundations' }, topics: [1, 2] },
		{ label: { es: 'Teoría de grafos', en: 'Graph theory' }, topics: [3, 4, 5, 6, 7, 8, 9] },
		{ label: { es: 'Complejidad computacional', en: 'Computational complexity' }, topics: [10, 11] },
	],
	name: { es: 'Grafos y Complejidad', en: 'Graphs and Complexity' },
	exerciseTypes: { calculo: './src/components/exercises/Calculo.astro' },
	figures: '@computer-science-practice/toolkit/figures',
	starlight: { customCss: ['./src/styles/grafos.css', '@computer-science-practice/toolkit/styles/figures.css', '@computer-science-practice/toolkit/styles/grafos.css'] },
	description: {
		es: 'Redes de puntos unidos por líneas: cómo recorrerlas, encontrar el camino más corto y saber qué problemas puede resolver un ordenador en un tiempo razonable.',
		en: 'Networks of points joined by lines: how to traverse them, find the shortest path and tell which problems a computer can solve in a reasonable time.',
	},
});
