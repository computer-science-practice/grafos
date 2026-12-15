// @ts-check
// Ejercicio de cálculo (`tipo: calculo`): se escribe un número, una lista, un conjunto o unas
// aristas, y se corrige por lo que vale (ver `respuesta.js`). Un error detiene la compilación.
import { z } from 'astro/zod';
import { exerciseFields, text } from '@computer-science-practice/toolkit/exercises';
import { problema } from './respuesta.js';

const elemento = z.union([z.number(), z.string().min(1)]);

export const calculo = z
	.object({
		tipo: z.literal('calculo'),
		...exerciseFields,
		respuesta: z
			.object({
				numero: elemento.optional(),
				lista: z.array(elemento).min(1).optional(),
				conjunto: z.array(elemento).min(1).optional(),
				aristas: z.array(z.string().regex(/^[A-Z]-[A-Z]$/)).min(1).optional(),
				dirigido: z.boolean().optional(),
				construir: z
					.object({ que: z.string(), grafo: z.string().min(1), ejemplo: z.array(z.string()).min(1), tamano: z.number().int().optional() })
					.strict()
					.optional(),
			})
			.strict(),
		/** Lo que va delante del campo, si no basta con "Respuesta". */
		etiqueta: text.optional(),
	})
	.strict()
	.superRefine((ejercicio, contexto) => {
		const error = problema(/** @type {any} */ (ejercicio.respuesta));
		if (error) contexto.addIssue({ code: 'custom', path: ['respuesta'], message: error });
	});
