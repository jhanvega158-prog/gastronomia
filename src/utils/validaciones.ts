export function correoValido(correo: string) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim()); }
export function contrasenaValida(contrasena: string) { return contrasena.length >= 6; }
