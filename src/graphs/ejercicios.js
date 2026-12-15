// @ts-check
// Figuras de los ejercicios (campo `figura` del enunciado y de las opciones de test), con las mismas
// opciones que `dibujo.js`:
//
//   figura: { grafo: { vertices: { A: [0, 0], B: [1, 0] }, aristas: A-B } }
//   figura: { grafos: [ {…}, {…} ] }        # varios, uno al lado de otro
import { dibujarGrafo } from './dibujo.js';

/**
 * @param {any} figura
 * @param {{ lang: 'es' | 'en'; where: string }} opciones
 */
export default function dibujar(figura, { lang, where }) {
	const grafos = figura?.grafos ?? (figura?.grafo ? [figura.grafo] : null);
	if (!grafos) throw new Error(`${where}: la figura tiene que ser { grafo: … } o { grafos: […] }.`);
	try {
		const dibujos = grafos.map((/** @type {any} */ grafo) => dibujarGrafo(grafo, lang)).join('');
		return grafos.length > 1 ? `<div class="grafos not-content">${dibujos}</div>` : dibujos;
	} catch (error) {
		throw new Error(`${where}: ${/** @type {Error} */ (error).message}`);
	}
}
