import type { Incidente } from './types.js';

export const listadoIncidencias: Incidente[] = [
    {
        id: "8",
        titulo: "Problema del C27",
        descripcion: "Falla la pantalla",
        reportadoPor: "Profesor Pedro Armas",
        prioridad: 'media',
        estado: 'en progreso',
        fechaCreacion: new Date('2026-05-15')
    }
];