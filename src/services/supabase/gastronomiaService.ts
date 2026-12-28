import { supabase, supabaseConfigurado } from './supabaseClient';
import type { NuevoPlatillo } from '../../types/gastronomia';
export async function guardarPlatillo(platillo: NuevoPlatillo) {
 if (!supabaseConfigurado || !supabase) throw new Error('Configura Supabase en el archivo .env.');
 const { data: { user }, error: errorUsuario } = await supabase.auth.getUser();
 if (errorUsuario) throw errorUsuario;
 if (!user) throw new Error('Debes iniciar sesión para guardar un platillo.');
 const { error } = await supabase.from('gastronomia').insert({ id_platillo: platillo.id_platillo, plato_tipico: platillo.plato_tipico, ciudad: platillo.ciudad, user_id: user.id });
 if (error) throw error;
}
