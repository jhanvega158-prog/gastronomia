export type Ciudad = {
 nombre: string; provincia: string; poblacion: number; latitud: number; longitud: number;
 atracciones_turisticas: string[]; lugares_interes: string[]; actividades: string[];
};
export type RespuestaCiudades = { ciudades: Ciudad[] };
