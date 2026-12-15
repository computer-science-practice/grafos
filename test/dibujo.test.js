import assert from 'node:assert/strict';
import { test } from 'node:test';
import { dibujarGrafo } from '../src/graphs/dibujo.js';
import { leerAristas, leerGrafo } from '../src/graphs/grafo.js';
import { figuras } from '../src/graphs/figuras.js';

const vertices = { A: [0, 0], B: [1, 0], C: [1, 1] };

test('aristas: con y sin peso, lazos y errores', () => {
	assert.deepEqual(leerAristas('A-B:4 B-C C-C:2.5'), [{ de: 'A', a: 'B', peso: 4 }, { de: 'B', a: 'C' }, { de: 'C', a: 'C', peso: 2.5 }]);
	assert.deepEqual(leerAristas(''), []);
	assert.throws(() => leerAristas('A B'), /mal escrita/);
	assert.throws(() => leerGrafo({ vertices, aristas: 'A-Z' }), /no existe/);
});

test('descripción para quien no ve el dibujo', () => {
	const es = dibujarGrafo({ vertices, aristas: 'A-B:4 B-C', resaltar: 'B-A', marcar: 'C' }, 'es');
	assert.match(es, /aria-label="Grafo\. Vértices: A, B, C\. Aristas: A–B \(peso 4\), B–C\. Resaltadas: A–B\. Vértices marcados: C\."/);
	const en = dibujarGrafo({ vertices, aristas: 'A-B', dirigido: true }, 'en');
	assert.match(en, /aria-label="Directed graph\. Vertices: A, B, C\. Arcs: A to B\."/);
});

test('solo se resalta lo que existe', () => {
	assert.throws(() => dibujarGrafo({ vertices, aristas: 'A-B', resaltar: 'A-C' }, 'es'), /no existe/);
	assert.throws(() => dibujarGrafo({ vertices, aristas: 'A-B', dirigido: true, resaltar: 'B-A' }, 'es'), /no existe/);
	assert.throws(() => dibujarGrafo({ vertices, marcar: 'Z' }, 'es'), /no existe/);
	const doble = dibujarGrafo({ vertices, aristas: 'A-B A-B', resaltar: 'A-B' }, 'es');
	assert.equal(doble.match(/arista resaltada/g)?.length, 1, 'de dos iguales, solo una');
});

test('todas las figuras de la teoría se dibujan en los dos idiomas', () => {
	for (const [nombre, datos] of Object.entries(figuras)) {
		for (const lang of /** @type {const} */ (['es', 'en'])) {
			assert.doesNotThrow(() => dibujarGrafo(datos, lang), nombre);
			for (const campo of ['pie', 'descripcion']) {
				if (datos[campo]) assert.ok(datos[campo].es && datos[campo].en, `${nombre}: ${campo} en los dos idiomas`);
			}
		}
	}
});
