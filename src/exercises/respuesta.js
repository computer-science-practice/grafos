// @ts-check
// Lee y corrige la respuesta de un ejercicio de cálculo (`tipo: calculo`). Lo usan el navegador, el
// esquema de los ejercicios y los generadores, así que no depende de nada.
//
// La respuesta es una de estas variantes:
//   numero: 12                          un número (también decimal o "inf")
//   lista: [A, C, B]                    vértices o números, en orden
//   conjunto: [A, C]                    vértices o números, en cualquier orden (los números, enteros)
//   aristas: [A-B, B-C]                 aristas, en cualquier orden (con `dirigido`, importa el sentido)
//   construir: { que: ciclo-hamiltoniano, grafo: "A-B B-C C-A", ejemplo: [A, B, C, A] }
//                                       vale cualquier respuesta que lo cumpla; las que se eligen
//                                       por su tamaño llevan además `tamano`
//
// Los vértices son siempre una letra mayúscula; al leer da igual cómo se separen y las mayúsculas.

/** @typedef {{ numero?: number | string; lista?: any[]; conjunto?: any[]; aristas?: string[]; dirigido?: boolean; construir?: { que: string; grafo: string; ejemplo: string[]; tamano?: number } }} Respuesta */
/** @typedef {{ correcta: boolean; motivo?: string; detalle?: string }} Correccion */

export const VARIANTES = /** @type {const} */ (['numero', 'lista', 'conjunto', 'aristas', 'construir']);
/** Lo que se puede construir: recorridos (importa el orden) y conjuntos de vértices. */
export const RECORRIDOS = ['camino-hamiltoniano', 'ciclo-hamiltoniano', 'itinerario-euleriano', 'circuito-euleriano'];
export const CONJUNTOS = ['independiente', 'clique', 'recubrimiento', 'dominante'];

/** @param {Respuesta} respuesta */
export const varianteDe = (respuesta) => /** @type {typeof VARIANTES[number]} */ (VARIANTES.find((v) => respuesta[v] !== undefined));

/** @param {Respuesta} respuesta Si los elementos son vértices (letras) o números. */
export function usaLetras(respuesta) {
	const elementos = respuesta.lista ?? respuesta.conjunto;
	return elementos ? elementos.every((x) => /^[A-Z]$/.test(String(x))) : respuesta.numero === undefined;
}

/** Los valores que puede tener un número escrito: "1.200" se lee como 1,2 y como mil doscientos. */
function valores(/** @type {string} */ texto) {
	const t = texto.replace(/[\s  ]/g, '').replace(/−/g, '-').toLowerCase();
	if (/^\+?(∞|inf|infinito|infinity)$/.test(t)) return [Infinity];
	if (!/^[+-]?\d+([.,]\d+)*$/.test(t)) return [];
	const lecturas = [];
	if (/^[+-]?\d+([.,]\d+)?$/.test(t)) lecturas.push(Number(t.replace(',', '.')));
	if (/^[+-]?[1-9]\d{0,2}([.,]\d{3})+$/.test(t)) lecturas.push(Number(t.replace(/[.,]/g, '')));
	return lecturas;
}
const igual = (/** @type {number} */ x, /** @type {number} */ y) => x === y || Math.abs(x - y) < 1e-9;

/** Letras de un texto, en orden, sin la "y" o el "and" que une el último elemento. */
function letras(/** @type {string} */ texto) {
	const limpio = texto.trim().replace(/\s(y|and)\s/g, ' ');
	if (/[^A-Za-z\s,;:.(){}[\]<>→–—−|/-]/.test(limpio)) return null;
	return (limpio.match(/[A-Za-z]/g) ?? []).map((x) => x.toUpperCase());
}

/** Números de un texto, separados por espacios, comas o punto y coma. */
function numeros(/** @type {string} */ texto) {
	const trozos = texto.replace(/[(){}[\]]/g, ' ').replace(/\s(y|and)\s/g, ' ').split(/[\s,;]+/).filter(Boolean);
	const lista = trozos.map((t) => valores(t)[0]);
	return lista.some((x) => x === undefined) ? null : lista;
}

const arista = (/** @type {string} */ a, /** @type {string} */ b, dirigido = false) => (dirigido || a < b ? `${a}-${b}` : `${b}-${a}`);

/** @param {string} grafo @returns {[string, string][]} */
const aristasDe = (grafo) => grafo.split(/\s+/).filter(Boolean).map((x) => /** @type {[string, string]} */ (x.split('-')));

/**
 * Corrige lo que se ha escrito; `null` si no hay nada.
 * @param {Respuesta} respuesta
 * @param {string} texto
 * @returns {Correccion | null}
 */
export function corregir(respuesta, texto) {
	if (!texto.trim()) return null;
	const mal = (/** @type {string} */ motivo, detalle = '') => ({ correcta: false, motivo, detalle });
	const variante = varianteDe(respuesta);

	if (variante === 'numero') {
		const leido = valores(texto);
		if (!leido.length) return mal('formato');
		const bien = valores(String(respuesta.numero))[0];
		return { correcta: leido.some((x) => igual(x, bien)) };
	}

	if (variante === 'aristas') {
		const leidas = letras(texto);
		if (!leidas || !leidas.length || leidas.length % 2) return mal('formato');
		const escritas = new Set();
		for (let i = 0; i < leidas.length; i += 2) escritas.add(arista(leidas[i], leidas[i + 1], respuesta.dirigido));
		return comparar(escritas, new Set(respuesta.aristas?.map((x) => arista(...aristasDe(x)[0], respuesta.dirigido))));
	}

	const leido = usaLetras(respuesta) ? letras(texto) : numeros(texto);
	if (!leido || !leido.length) return mal('formato');

	if (variante === 'conjunto') return comparar(new Set(leido.map(String)), new Set(respuesta.conjunto?.map((x) => String(usaLetras(respuesta) ? x : valores(String(x))[0]))));

	if (variante === 'lista') {
		const bien = /** @type {any[]} */ (respuesta.lista).map((x) => (usaLetras(respuesta) ? x : valores(String(x))[0]));
		const iguales = (/** @type {any} */ x, /** @type {any} */ y) => (typeof x === 'number' && typeof y === 'number' ? igual(x, y) : x === y);
		if (leido.length === bien.length && leido.every((x, i) => iguales(x, bien[i]))) return { correcta: true };
		if (leido.length !== bien.length) return mal('longitud', String(leido.length));
		const orden = (/** @type {any[]} */ l) => l.map(String).sort().join(' ');
		return mal(orden(leido) === orden(bien) ? 'orden' : 'elemento', String(leido.findIndex((x, i) => !iguales(x, bien[i])) + 1));
	}

	return construye(/** @type {any} */ (respuesta.construir), /** @type {string[]} */ (leido));
}

/** @returns {Correccion} */
function comparar(/** @type {Set<string>} */ escrito, /** @type {Set<string>} */ bien) {
	const sobran = [...escrito].some((x) => !bien.has(x));
	const faltan = [...bien].some((x) => !escrito.has(x));
	if (!sobran && !faltan) return { correcta: true };
	return { correcta: false, motivo: sobran && faltan ? 'distinto' : sobran ? 'sobran' : 'faltan' };
}

/** @returns {Correccion} */
function construye(/** @type {{ que: string; grafo: string; tamano?: number }} */ { que, grafo, tamano }, /** @type {string[]} */ v) {
	const aristas = aristasDe(grafo);
	const vertices = new Set(aristas.flat());
	const claves = aristas.map(([a, b]) => arista(a, b));
	const mal = (/** @type {string} */ motivo, detalle = '') => ({ correcta: false, motivo, detalle });
	const ajeno = v.find((x) => !vertices.has(x));
	if (ajeno) return mal('vertice', ajeno);

	if (CONJUNTOS.includes(que)) {
		const s = new Set(v);
		if (tamano !== undefined && s.size !== tamano) return mal('tamano', String(s.size));
		const lista = [...s];
		const parejas = lista.flatMap((a, i) => lista.slice(i + 1).map((b) => /** @type {[string, string]} */ ([a, b])));
		if (que === 'independiente') {
			const par = parejas.find(([a, b]) => claves.includes(arista(a, b)));
			return par ? mal('unidos', par.join('-')) : { correcta: true };
		}
		if (que === 'clique') {
			const par = parejas.find(([a, b]) => !claves.includes(arista(a, b)));
			return par ? mal('separados', par.join('-')) : { correcta: true };
		}
		if (que === 'recubrimiento') {
			const libre = aristas.find(([a, b]) => !s.has(a) && !s.has(b));
			return libre ? mal('sin-cubrir', libre.join('-')) : { correcta: true };
		}
		const solo = [...vertices].find((x) => !s.has(x) && !lista.some((y) => claves.includes(arista(x, y))));
		return solo ? mal('sin-dominar', solo) : { correcta: true };
	}

	const pasos = v.slice(1).map((b, i) => arista(v[i], b));
	const falsa = pasos.findIndex((x) => !claves.includes(x));
	if (falsa >= 0) return mal('sin-arista', `${v[falsa]}-${v[falsa + 1]}`);
	const cerrado = que.startsWith('ci');
	if (cerrado && v[0] !== v[v.length - 1]) return mal('sin-cerrar', v[0]);
	if (que.endsWith('euleriano')) {
		const repetida = pasos.find((x, i) => pasos.indexOf(x) !== i);
		if (repetida) return mal('arista-repetida', repetida);
		return pasos.length === claves.length ? { correcta: true } : mal('faltan-aristas', /** @type {string} */ (claves.find((x) => !pasos.includes(x))));
	}
	const visitados = cerrado ? v.slice(0, -1) : v;
	const repetido = visitados.find((x, i) => visitados.indexOf(x) !== i);
	if (repetido) return mal('vertice-repetido', repetido);
	return visitados.length === vertices.size ? { correcta: true } : mal('faltan-vertices', /** @type {string} */ ([...vertices].find((x) => !visitados.includes(x))));
}

/** Cómo se enseña la solución en el campo. @param {Respuesta} respuesta */
export function solucion(respuesta) {
	const variante = varianteDe(respuesta);
	if (variante === 'numero') return escribeNumero(/** @type {any} */ (respuesta.numero));
	const lista = variante === 'construir' ? /** @type {any} */ (respuesta.construir).ejemplo : /** @type {any} */ (respuesta)[variante];
	return lista.map(escribeNumero).join(', ');
}
const escribeNumero = (/** @type {number | string} */ x) => (String(x).toLowerCase() === 'inf' ? '∞' : String(x).replace('.', ','));

/** Qué falla en la definición de una respuesta, o `null`. @param {Respuesta} respuesta */
export function problema(respuesta) {
	if (VARIANTES.filter((v) => respuesta[v] !== undefined).length !== 1) return `la respuesta tiene que ser una de: ${VARIANTES.join(', ')}`;
	const { construir } = respuesta;
	if (construir) {
		if (![...RECORRIDOS, ...CONJUNTOS].includes(construir.que)) return `no se sabe construir "${construir.que}"`;
		if (CONJUNTOS.includes(construir.que) !== (construir.tamano !== undefined)) return 'solo los conjuntos llevan tamano, y siempre';
	}
	const correccion = corregir(respuesta, solucion(respuesta));
	return correccion?.correcta ? null : `la propia solución no se acepta (${correccion?.motivo ?? 'vacía'})`;
}
