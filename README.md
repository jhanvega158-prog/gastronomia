# Gu?a Tur?stica Ecuador

Aplicaci?n Expo, React Native y TypeScript.

## Ejecutar

1. Ejecuta `npm install`.
2. Las variables locales se encuentran en `.env` (no se publica en Git).
3. Ejecuta `npx expo start`.

## Integraciones

- Supabase Auth conserva la sesi?n con AsyncStorage.
- La tabla `public.gastronomia` existente se escribe con `id_platillo`, `plato_tipico`, `ciudad` y el UUID `user_id` del usuario autenticado. El id autoincremental de la tabla se deja a PostgreSQL.
- La API oficial devuelve `ciudades`, con `nombre`, `provincia`, `poblacion`, `latitud`, `longitud`, `atracciones_turisticas`, `lugares_interes` y `actividades`. Esa respuesta no tiene un campo de imagen. La lista muestra un paisaje referencial (no una foto asociada a cada ciudad) y el Alert muestra los datos adicionales reales. Si se requiere una foto distinta por ciudad, hace falta una fuente de im?genes autorizada o ampliar la API.
- La fotograf?a de Welcome se acredita en pantalla y en `assets/images/ATRIBUCION.md`.

La clave configurada es una publishable key para cliente, nunca una `service_role`. Mant?n `.env` fuera de commits.
