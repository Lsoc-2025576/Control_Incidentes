import { registrarIncidencia, actualizarEstado, obtenerReporteMensual } from './logica.js';

console.log("--- 1. Probando Crear ---");
const nuevo = registrarIncidencia({
    titulo: 'Fallo de proyector',
    descripcion: 'Parpadea mucho',
    reportadoPor: 'Profesor',
    prioridad: 'media'
});
console.log("Incidente creado:", nuevo);

console.log("\n--- 2. Probando Actualizar ---");
actualizarEstado('INAV-0001', 'resuelto');
console.log("Estado actualizado con éxito.");

console.log("\n--- 3. Reporte de Mayo ---");
const reporte = obtenerReporteMensual(4); // 4 es Mayo (Enero es 0)
console.table(reporte);