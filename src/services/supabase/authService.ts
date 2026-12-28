import { supabase, supabaseConfigurado } from './supabaseClient';
function cliente() { if (!supabaseConfigurado || !supabase) throw new Error('Configura Supabase en .env.'); return supabase; }
export async function iniciarSesion(correo: string, contrasena: string) { const { data, error } = await cliente().auth.signInWithPassword({ email: correo, password: contrasena }); if (error) throw error; return data; }
export async function registrarUsuario(correo: string, contrasena: string) { const { data, error } = await cliente().auth.signUp({ email: correo, password: contrasena }); if (error) throw error; return data; }
export async function cerrarSesion() { const { error } = await cliente().auth.signOut(); if (error) throw error; }
