// @ts-check
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { corregir, problema, solucion } from '../src/exercises/respuesta.js';

const bien = (/** @type {any} */ r, /** @type {string[]} */ ...textos) => textos.forEach((t) => assert.equal(corregir(r, t)?.correcta, true, t));
const mal = (/** @type {any} */ r, /** @type {[string, string | undefined][]} */ ...casos) =>
	casos.forEach(([t, motivo]) => {
		const c = corregir(r, t);
		assert.equal(c?.correcta, false, t);
		assert.equal(c?.motivo, motivo, t);
	});

test('números', () => {
	bien({ numero: 1200 }, '1200', '1 200', '1.200', '1,200', ' 1200 ');
	bien({ numero: 2.5 }, '2,5', '2.5');
	bien({ numero: 'inf' }, 'inf', '∞', 'Infinito');
	mal({ numero: 12 }, ['13', undefined], ['doce', 'formato'], ['1,2', undefined], ['1 2 x', 'formato']);
	assert.equal(corregir({ numero: 0 }, '  '), null);
	bien({ numero: 0 }, '0');
});

test('listas de vértices y de números', () => {
	bien({ lista: ['A', 'C', 'B'] }, 'A, C, B', 'a c b', 'A-C-B', 'A → C → B', 'ACB', 'A, C y B', '(A, C, B)');
	mal({ lista: ['A', 'C', 'B'] }, ['A B C', 'orden'], ['A C', 'longitud'], ['A C D', 'elemento'], ['1 2 3', 'formato']);
	bien({ lista: [0, 3, 'inf', -2] }, '0, 3, inf, -2', '0 3 ∞ −2', '(0; 3; inf; -2)');
	mal({ lista: [3, 2, 2] }, ['2 2 3', 'orden'], ['3 2 1', 'elemento'], ['3 x 2', 'formato']);
	bien({ lista: ['Y', 'A'] }, 'Y A', 'Y, A');
});

test('conjuntos y aristas', () => {
	bien({ conjunto: ['A', 'C'] }, 'C, A', '{A, C}', 'A y C');
	mal({ conjunto: ['A', 'C'] }, ['A', 'faltan'], ['A C D', 'sobran'], ['A D', 'distinto']);
	bien({ conjunto: [2, 4] }, '4, 2');
	bien({ aristas: ['A-B', 'C-B'] }, 'B-C, A-B', 'ab bc', '{A,B}, {B,C}');
	mal({ aristas: ['A-B', 'C-B'] }, ['A-B', 'faltan'], ['A-B C', 'formato']);
	mal({ aristas: ['A-B'], dirigido: true }, ['B-A', 'distinto']);
});

test('construir: vale cualquier respuesta que lo cumpla', () => {
	const grafo = 'A-B B-C C-D D-A A-C';
	const r = (/** @type {string} */ que, /** @type {number | undefined} */ tamano = undefined) => ({ construir: { que, grafo, ejemplo: ['A'], ...(tamano && { tamano }) } });
	bien(r('ciclo-hamiltoniano'), 'A B C D A', 'C B A D C');
	mal(r('ciclo-hamiltoniano'), ['A B C D', 'sin-cerrar'], ['A B C A', 'faltan-vertices'], ['A B D A', 'sin-arista'], ['A X', 'vertice']);
	bien(r('camino-hamiltoniano'), 'A B C D', 'B A C D');
	mal(r('camino-hamiltoniano'), ['A B A C D', 'vertice-repetido']);
	bien(r('itinerario-euleriano'), 'A B C D A C', 'C A B C D A');
	mal(r('itinerario-euleriano'), ['A B C D A', 'faltan-aristas'], ['A B A', 'arista-repetida']);
	bien(r('independiente', 2), 'B D');
	mal(r('independiente', 2), ['A B', 'unidos'], ['B', 'tamano']);
	bien(r('clique', 3), 'A B C', 'D C A');
	mal(r('clique', 3), ['A B D', 'separados']);
	bien(r('recubrimiento', 2), 'A C');
	mal(r('recubrimiento', 2), ['A B', 'sin-cubrir']);
	bien(r('dominante', 1), 'A', 'C');
	mal(r('dominante', 1), ['B', 'sin-dominar']);
});

test('la definición de la respuesta se comprueba', () => {
	assert.equal(problema({ numero: 3 }), null);
	assert.match(String(problema({ numero: 3, lista: [1] })), /una de/);
	assert.match(String(problema({ construir: { que: 'circuito-euleriano', grafo: 'A-B B-C', ejemplo: ['A', 'B', 'C'] } })), /no se acepta/);
	assert.equal(solucion({ lista: [0, -2, 'inf'] }), '0, -2, ∞');
});
