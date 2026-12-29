import assert from 'node:assert/strict';
import { test } from 'node:test';
import { dibujarGrafo } from '@computer-science-practice/toolkit/figures/grafos';
import { figuras } from '../src/graphs/figuras.js';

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
