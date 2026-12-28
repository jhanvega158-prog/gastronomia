import React, { createContext, useContext, useEffect, useState } from 'react';
import { AppState } from 'react-native';
import type { Session } from '@supabase/supabase-js';
import { supabase } from '../services/supabase/supabaseClient';
type AuthContexto = { session: Session | null; cargando: boolean };
const Contexto = createContext<AuthContexto>({ session: null, cargando: false });
export function AuthProvider({ children }: React.PropsWithChildren) {
 const [session, setSession] = useState<Session | null>(null);
 const [cargando, setCargando] = useState(Boolean(supabase));
 useEffect(() => {
  const cliente = supabase;
  if (!cliente) return;
  let activo = true;
  const { data: listener } = cliente.auth.onAuthStateChange((_event, nuevaSesion) => setSession(nuevaSesion));
  const actualizarAutoRefresh = (estado: string) => {
   if (estado === 'active') void cliente.auth.startAutoRefresh();
   else void cliente.auth.stopAutoRefresh();
  };
  actualizarAutoRefresh(AppState.currentState);
  const appStateListener = AppState.addEventListener('change', actualizarAutoRefresh);
  cliente.auth.getSession().then(({ data, error }) => {
   if (!activo) return;
   if (error) console.warn('No se pudo recuperar la sesión de Supabase.', error.message);
   setSession(data.session); setCargando(false);
  }).catch((error: unknown) => {
   if (!activo) return;
   console.warn('No se pudo recuperar la sesión de Supabase.', error); setCargando(false);
  });
  return () => { activo = false; listener.subscription.unsubscribe(); appStateListener.remove(); void cliente.auth.stopAutoRefresh(); };
 }, []);
 return <Contexto.Provider value={{ session, cargando }}>{children}</Contexto.Provider>;
}
export function useAuth() { return useContext(Contexto); }
