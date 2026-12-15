// @ts-check
// Figuras de la teoría, por tema. Se usan con <Grafo de="nombre" /> en los dos idiomas.
// Formato: ver `grafo.js` (vértices y aristas) y `dibujo.js` (resaltar, marcar, etiquetas, pie).

/**
 * Vértices repartidos en un círculo, desde arriba y en el sentido de las agujas del reloj.
 * @param {string} nombres separados por espacios
 * @param {number} [radio]
 * @param {number} [giro] en grados
 * @returns {Record<string, [number, number]>}
 */
const circulo = (nombres, radio = 1.1, giro = 0) => Object.fromEntries(nombres.split(' ').map((nombre, i, todos) => {
	const angulo = ((giro + (360 * i) / todos.length) * Math.PI) / 180;
	return [nombre, [radio * Math.sin(angulo), -radio * Math.cos(angulo)]];
}));

// Tema 3. Grafos
const oficina = {
	vertices: { A: [0, 0.5], B: [1, 0], C: [1, 1], D: [2.2, 0], E: [2.2, 1], F: [3.2, 1] },
	aristas: 'A-B A-C B-C B-D C-E D-E E-F',
};
const pentagono = circulo('A B C D E');
const tema3 = {
	'oficina': oficina,
	'ciclo-5': { vertices: pentagono, aristas: 'A-B B-C C-D D-E E-A', pie: { es: 'El ciclo $C_5$', en: 'The cycle $C_5$' } },
	'completo-5': { vertices: pentagono, aristas: 'A-B A-C A-D A-E B-C B-D B-E C-D C-E D-E', pie: { es: 'El completo $K_5$', en: 'The complete graph $K_5$' } },
	'trayecto-4': { vertices: { A: [0, 0], B: [0.9, 0], C: [1.8, 0], D: [2.7, 0] }, aristas: 'A-B B-C C-D', pie: { es: 'El trayecto $T_4$', en: 'The path $T_4$' } },
	'bipartito-2-3': {
		vertices: { A: [0.5, 0], B: [1.5, 0], X: [0, 1.2], Y: [1, 1.2], Z: [2, 1.2] }, aristas: 'A-X A-Y A-Z B-X B-Y B-Z', marcar: 'A B',
		pie: { es: 'El bipartito completo $K_{2,3}$', en: 'The complete bipartite graph $K_{2,3}$' },
	},
	'subgrafo-inducido': {
		vertices: { B: [1, 0], C: [1, 1], D: [2.2, 0], E: [2.2, 1] }, aristas: 'B-C B-D C-E D-E',
		pie: { es: 'Subgrafo inducido por $B, C, D, E$', en: 'Subgraph induced by $B, C, D, E$' },
	},
	'subgrafo-generador': {
		vertices: oficina.vertices, aristas: 'A-B B-C B-D C-E E-F',
		pie: { es: 'Un subgrafo generador', en: 'A spanning subgraph' },
	},
	'complementario-5': { vertices: pentagono, aristas: 'A-C C-E E-B B-D D-A', pie: { es: 'Su complementario', en: 'Its complement' } },
	'producto': {
		vertices: { A1: [0, 0], B1: [1.1, 0], C1: [2.2, 0], A2: [0, 1], B2: [1.1, 1], C2: [2.2, 1] }, aristas: 'A1-B1 B1-C1 A2-B2 B2-C2 A1-A2 B1-B2 C1-C2',
		pie: { es: 'El producto $T_3 \\times T_2$', en: 'The product $T_3 \\times T_2$' },
	},
	'cuadrado': { vertices: { A: [0, 0], B: [1.1, 0], C: [1.1, 1.1], D: [0, 1.1] }, aristas: 'A-B B-C C-D D-A', pie: { es: '$G$', en: '$G$' } },
	'lazo-cruzado': { vertices: { 1: [0, 0], 2: [1.1, 0], 3: [1.1, 1.1], 4: [0, 1.1] }, aristas: '1-3 3-2 2-4 4-1', pie: { es: '$H$', en: '$H$' } },
	'bipartito-3-3': {
		vertices: { A: [0, 0], B: [1, 0], C: [2, 0], X: [0, 1.2], Y: [1, 1.2], Z: [2, 1.2] }, aristas: 'A-X A-Y A-Z B-X B-Y B-Z C-X C-Y C-Z',
		pie: { es: 'Sin triángulos', en: 'No triangles' },
	},
	'prisma': {
		vertices: { A: [0, 0], B: [2.4, 0], C: [1.2, 0.5], D: [0, 1.3], E: [2.4, 1.3], F: [1.2, 1.8] }, aristas: 'A-B B-C A-C D-E E-F D-F A-D B-E C-F', resaltar: 'A-B B-C A-C',
		pie: { es: 'Con triángulos', en: 'With triangles' },
	},
	'pseudografo': { vertices: { A: [0, 0], B: [1.4, 0], C: [2.6, 0] }, aristas: 'A-B A-B B-C C-C', pie: { es: 'Un pseudografo', en: 'A pseudograph' } },
	'digrafo': { vertices: { A: [0, 0.6], B: [1.2, 0], C: [1.2, 1.2], D: [2.4, 0.6] }, aristas: 'A-B A-C B-C C-D D-B', dirigido: true, pie: { es: 'Un grafo dirigido', en: 'A directed graph' } },
	'ponderado': { vertices: { A: [0, 0.6], B: [1.2, 0], C: [1.2, 1.2], D: [2.4, 0.6] }, aristas: 'A-B:5 A-C:2 B-C:4 C-D:7 B-D:3', pie: { es: 'Un grafo ponderado', en: 'A weighted graph' } },
};

/** @type {Record<string, any>} */
export const figuras = { ...tema3 };
