// @ts-check
// Figuras de la teoría, por tema. Se usan con <Grafo de="nombre" /> en los dos idiomas.
// Formato: en `figures/grafos/` de toolkit, `grafo.js` (vértices y aristas) y `dibujo.js` (resaltar, marcar, etiquetas, pie).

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

// Tema 4. Recorridos
const red = {
	vertices: { A: [0, 1], B: [1.1, 0], C: [1.1, 1], D: [1.1, 2], E: [2.3, 0], F: [2.3, 1], G: [2.3, 2], H: [3.4, 1] },
	aristas: 'A-B A-C A-D B-E C-E C-F D-G E-F F-G F-H',
};
const tema4 = {
	'red': red,
	'pajarita': { vertices: { A: [0, 0], B: [0, 1.2], C: [1.1, 0.6], D: [2.2, 0], E: [2.2, 1.2] }, aristas: 'A-B A-C B-C C-D C-E D-E' },
	'red-dfs': {
		...red, resaltar: 'A-B B-E E-C C-F F-G G-D F-H', etiquetas: { A: '1', B: '2', E: '3', C: '4', F: '5', G: '6', D: '7', H: '8' },
		pie: { es: 'En profundidad: orden de visita', en: 'Depth-first: visiting order' },
	},
	'red-bfs': {
		...red, resaltar: 'A-B A-C A-D B-E C-F D-G F-H', etiquetas: { A: '0', B: '1', C: '1', D: '1', E: '2', F: '2', G: '2', H: '3' },
		pie: { es: 'En anchura: distancia a $A$', en: 'Breadth-first: distance from $A$' },
	},
};

// Tema 5. Conectividad
const tema5 = {
	'tres-componentes': { vertices: { A: [0, 0.6], B: [1, 0], C: [1, 1.2], D: [2.2, 0], E: [3.2, 0], F: [2.2, 1.2], G: [3.2, 1.2], H: [4.2, 0.6] }, aristas: 'A-B B-C A-C D-E E-G F-G D-F' },
	'con-puente': {
		vertices: { A: [0, 0], B: [0, 1.2], C: [1, 0.6], D: [2.1, 0.6], E: [3.1, 0], F: [3.1, 1.2] }, aristas: 'A-B A-C B-C C-D D-E D-F E-F', resaltar: 'C-D', marcar: 'C D',
		pie: { es: 'Un puente y dos vértices de corte', en: 'One bridge and two cut vertices' },
	},
	'sin-puente': {
		...tema4.pajarita, marcar: 'C',
		pie: { es: 'Un vértice de corte, pero ningún puente', en: 'One cut vertex, but no bridge' },
	},
	'dos-colores': { ...tema3.producto, marcar: 'A1 C1 B2', pie: undefined },
};

// Tema 6. Caminos mínimos
const reparto = {
	vertices: { A: [0, 1], B: [1.2, 0], C: [1.2, 2], D: [2.7, 0], E: [2.7, 2], F: [3.9, 1] },
	aristas: 'A-B:7 A-C:3 B-C:2 B-D:4 C-D:8 C-E:9 D-E:1 D-F:7 E-F:5',
};
const tema6 = {
	'excentricidades': {
		...red, marcar: 'C F', etiquetas: { A: '3', B: '3', C: '2', D: '3', E: '3', F: '2', G: '3', H: '3' },
		pie: { es: 'Excentricidad de cada vértice. El centro, relleno', en: 'Eccentricity of each vertex. The centre is filled' },
	},
	'reparto': reparto,
	'reparto-dijkstra': {
		...reparto, resaltar: 'A-C C-B B-D D-E E-F', etiquetas: { A: '0', B: '5', C: '3', D: '9', E: '10', F: '15' },
		pie: { es: 'Distancias desde $A$ y caminos mínimos', en: 'Distances from $A$ and shortest paths' },
	},
	'negativo': { vertices: { A: [0, 0.6], B: [1.8, 0], C: [1.8, 1.2] }, aristas: 'A-B:2 A-C:5 C-B:-4', dirigido: true },
	'floyd': { vertices: { 1: [0, 0], 2: [1.8, 0], 3: [1.8, 1.6], 4: [0, 1.6] }, aristas: '1-2:4 1-3:9 2-3:3 3-4:2 4-1:5 4-2:7', dirigido: true, pesosEn: { '1-3': 0.3, '4-2': 0.3 } },
};

// Tema 7. Árboles
const binario = {
	vertices: { A: [2.2, 0], B: [1.1, 0.9], C: [3.3, 0.9], D: [0.4, 1.8], E: [1.8, 1.8], F: [4, 1.8], G: [1.2, 2.7], H: [2.4, 2.7] },
	aristas: 'A-B A-C B-D B-E C-F E-G E-H',
};
const tema7 = {
	'arbol': { vertices: { A: [0, 0], B: [1, 0.7], C: [0, 1.4], D: [2.1, 0.7], E: [3.1, 0], F: [3.1, 1.4], G: [4.1, 0] }, aristas: 'A-B B-C B-D D-E D-F E-G', marcar: 'A C F G' },
	'binario': binario,
	'ternario': {
		vertices: { A: [2.4, 0], B: [0.9, 0.9], C: [2.4, 0.9], D: [3.9, 0.9], E: [0, 1.8], F: [0.9, 1.8], G: [1.8, 1.8], H: [3, 1.8], I: [3.9, 1.8], J: [4.8, 1.8] },
		aristas: 'A-B A-C A-D B-E B-F B-G D-H D-I D-J',
	},
	'expresion': { vertices: { '×': [1.8, 0], '+': [0.7, 0.9], '−': [2.9, 0.9], 7: [0, 1.8], 2: [1.4, 1.8], 9: [2.2, 1.8], '÷': [3.6, 1.8], 8: [3, 2.7], 4: [4.2, 2.7] }, aristas: '×-+ ×-− +-7 +-2 −-9 −-÷ ÷-8 ÷-4' },
};

// Tema 8. Árboles generadores mínimos
const fibra = {
	vertices: { A: [0, 1], B: [1.2, 0], C: [1.2, 2], D: [2.7, 0], E: [2.7, 2], F: [4, 0], G: [4, 2] },
	aristas: 'A-B:6 A-C:4 B-C:5 B-D:7 C-D:9 C-E:3 D-E:8 D-F:2 E-G:10 F-G:1',
};
const tema8 = {
	'generador-dfs': { ...red, resaltar: 'A-B B-E E-C C-F F-G G-D F-H', pie: { es: 'Con la búsqueda en profundidad', en: 'With depth-first search' } },
	'generador-bfs': { ...red, resaltar: 'A-B A-C A-D B-E C-F D-G F-H', pie: { es: 'Con la búsqueda en anchura', en: 'With breadth-first search' } },
	'fibra': fibra,
	'fibra-minimo': { ...fibra, resaltar: 'F-G D-F C-E A-C B-C B-D', pie: { es: 'El árbol generador mínimo: $22$', en: 'The minimum spanning tree: $22$' } },
	'fibra-corte': {
		...fibra, marcar: 'A B C E', resaltar: 'B-D',
		pie: { es: 'De las aristas que cruzan, la más barata es $BD$', en: 'Of the edges that cross, the cheapest is $BD$' },
	},
};

// Tema 9. Grafos eulerianos y hamiltonianos
const visitas = circulo('A D B C E', 1.25);
const tema9 = {
	'puentes': { vertices: { A: [0, 1.2], B: [0, 0], C: [0, 2.4], D: [1.9, 1.2] }, aristas: 'A-B A-B A-C A-C A-D B-D C-D' },
	'ronda': {
		vertices: { A: [0, 0], B: [0, 1.2], C: [1, 0.6], D: [2, 0], E: [3, 0.6], F: [4, 0], G: [4, 1.2] },
		aristas: 'A-B B-C A-C C-D D-E C-E E-F F-G E-G',
	},
	'casa': {
		vertices: { A: [0, 1.9], B: [1.4, 1.9], C: [1.4, 0.8], D: [0.7, 0], E: [0, 0.8] }, aristas: 'A-B B-C C-D D-E A-E C-E A-C B-E', marcar: 'A B',
		pie: { es: 'Los vértices de grado impar, rellenos', en: 'Vertices of odd degree are filled' },
	},
	'prisma-hamiltoniano': {
		...tema3.prisma, resaltar: 'A-B B-E D-E D-F C-F A-C', pie: { es: 'Con ciclo hamiltoniano', en: 'With a Hamiltonian cycle' },
	},
	'no-hamiltoniano': { ...tema3['bipartito-2-3'], pie: { es: '$K_{2,3}$ no tiene', en: '$K_{2,3}$ has none' } },
	'visitas-arbol': {
		vertices: visitas, aristas: 'A-E:6 C-E:7 A-D:11 B-D:12', pie: { es: 'Árbol generador mínimo: $36$', en: 'Minimum spanning tree: $36$' },
	},
	'visitas-aproximado': {
		vertices: visitas, aristas: 'A-D:11 B-D:12 B-E:16 C-E:7 A-C:10', pesosEn: { 'B-E': 0.35, 'A-C': 0.35 },
		pie: { es: 'Ciclo aproximado: $56$', en: 'Approximate cycle: $56$' },
	},
	'visitas-optimo': { vertices: visitas, aristas: 'A-D:11 B-D:12 B-C:14 C-E:7 A-E:6', pie: { es: 'Ciclo óptimo: $50$', en: 'Optimal cycle: $50$' } },
};

// Tema 10. Clases de complejidad
const tema10 = {
	'implicaciones': {
		vertices: { x: [0, 0.6], z: [1.2, 0], '¬y': [1.2, 1.2], '¬x': [2.6, 0.6], y: [3.8, 0], '¬z': [3.8, 1.2] }, aristas: 'x-z z-¬y ¬y-x ¬x-y y-¬z ¬z-¬x',
		dirigido: true,
	},
};

// Tema 11. Reducciones y NP-completitud
const hexagono = circulo('A B C D E F', 1.15, 30);
const tema11 = {
	'con-clique': { vertices: hexagono, aristas: 'A-B A-C A-D B-C B-D C-D D-E E-F', marcar: 'A B C D', pie: { es: '$G$, con un clique de $4$', en: '$G$, with a clique of $4$' } },
	'con-independiente': {
		vertices: hexagono, aristas: 'A-E A-F B-E B-F C-E C-F D-F', marcar: 'A B C D',
		pie: { es: '$G^c$: los mismos $4$ son independientes', en: '$G^c$: the same $4$ are independent' },
	},
	'con-recubrimiento': {
		vertices: hexagono, aristas: 'A-E A-F B-E B-F C-E C-F D-F', marcar: 'E F',
		pie: { es: '$G^c$: los otros $2$ lo recubren', en: '$G^c$: the other $2$ cover it' },
	},
	'formula-a-grafo': {
		vertices: { 'x1': [1, 0], 'y1': [1, 1.6], 'z1': [0, 0.8], '¬x2': [2.5, 0], '¬y2': [2.5, 1.6], 'z2': [3.5, 0.8] },
		aristas: 'x1-y1 y1-z1 x1-z1 ¬x2-¬y2 ¬y2-z2 ¬x2-z2 x1-¬x2 y1-¬y2', marcar: 'y1 ¬x2',
	},
	'dominante': { ...red, marcar: 'A F', pie: { es: '$\\{A, F\\}$ es un conjunto dominante', en: '$\\{A, F\\}$ is a dominating set' } },
	'tres-colores': {
		...red, etiquetas: { A: '1', B: '2', C: '2', D: '2', E: '1', F: '3', G: '1', H: '1' },
		pie: { es: 'Una coloración con $3$ colores', en: 'A colouring with $3$ colours' },
	},
};

/** @type {Record<string, any>} */
export const figuras = { ...tema3, ...tema4, ...tema5, ...tema6, ...tema7, ...tema8, ...tema9, ...tema10, ...tema11 };
