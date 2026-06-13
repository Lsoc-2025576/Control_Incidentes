import type { Incidente, CrearIncidenteDTO, EstadoIncidente } from './types.js';
import { listadoIncidencias } from './db.js';

// Crear con id automaticamente 
export function registrarIncidencia(datos: CrearIncidenteDTO): Incidente {
    const nuevo: Incidente = {
        id: '202557-' + Math.random().toString(36).substring(2, 9),
        ...datos,
        estado: 'abierto',
        fechaCreacion: new Date()
    };
    listadoIncidencias.push(nuevo);
    return nuevo;
}

// Actualizar solo el estado
export function actualizarEstado(id: string, nuevoEstado: EstadoIncidente): void {
    const incidencia = listadoIncidencias.find(i => i.id === id);
    if (!incidencia) throw new Error(`No se encontró el ID: ${id}`);
    incidencia.estado = nuevoEstado;
}

// Filtrar reportes (mensual)
export function obtenerReporteMensual(mes: number): Incidente[] {
    return listadoIncidencias.filter(i => i.fechaCreacion.getMonth() === mes);
}