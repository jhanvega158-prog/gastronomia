import type { Ciudad, RespuestaCiudades } from '../../types/ciudad';
const url = process.env.EXPO_PUBLIC_CIUDADES_API_URL ?? '';
function esCiudad(valor: unknown): valor is Ciudad {
 if (!valor || typeof valor !== 'object') return false; const c = valor as Record<string, unknown>;
 return typeof c.nombre === 'string' && typeof c.provincia === 'string' && typeof c.poblacion === 'number' && typeof c.latitud === 'number' && typeof c.longitud === 'number' && Array.isArray(c.atracciones_turisticas) && Array.isArray(c.lugares_interes) && Array.isArray(c.actividades);
}
export async function obtenerCiudades(): Promise<Ciudad[]> {
 if (!url) throw new Error('Falta configurar EXPO_PUBLIC_CIUDADES_API_URL.');
 const respuesta = await fetch(url); if (!respuesta.ok) throw new Error(`La API respondió con estado ${respuesta.status}.`);
 const datos: unknown = await respuesta.json();
 if (!datos || typeof datos !== 'object' || !Array.isArray((datos as RespuestaCiudades).ciudades)) throw new Error('La respuesta de la API no tiene la estructura esperada.');
 const ciudades = (datos as RespuestaCiudades).ciudades; if (!ciudades.every(esCiudad)) throw new Error('La respuesta contiene una ciudad con campos no reconocidos.'); return ciudades;
}
