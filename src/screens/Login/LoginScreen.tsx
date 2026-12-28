import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BotonPrincipal } from '../../components/BotonPrincipal';
import { CampoTexto } from '../../components/CampoTexto';
import { colores } from '../../constants/colores';
import { iniciarSesion } from '../../services/supabase/authService';
import type { AuthStackParamList } from '../../types/navigation';
import { correoValido } from '../../utils/validaciones';
type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;
export function LoginScreen({ navigation }: Props) {
 const [correo, setCorreo] = useState(''); const [contrasena, setContrasena] = useState(''); const [cargando, setCargando] = useState(false);
 async function enviar() {
  if (!correo.trim() || !contrasena) { Alert.alert('Revisa tus datos', 'Completa el correo y la contraseña.'); return; }
  if (!correoValido(correo)) { Alert.alert('Correo inválido', 'Escribe un correo válido.'); return; }
  setCargando(true); try { await iniciarSesion(correo.trim(), contrasena); } catch (error) { Alert.alert('No se pudo iniciar sesión', error instanceof Error ? error.message : 'Intenta nuevamente.'); } finally { setCargando(false); }
 }
 return <ScrollView contentContainerStyle={styles.page}><Text style={styles.kicker}>BIENVENIDO DE VUELTA</Text><Text style={styles.titulo}>Inicia sesión</Text><Text style={styles.sub}>Ingresa para continuar tu recorrido.</Text><CampoTexto etiqueta="Correo electrónico" valor={correo} onChangeText={setCorreo} placeholder="tu@correo.com" keyboardType="email-address" autoCapitalize="none"/><CampoTexto etiqueta="Contraseña" valor={contrasena} onChangeText={setContrasena} placeholder="Tu contraseña" secureTextEntry autoCapitalize="none"/><BotonPrincipal titulo="Iniciar sesión" onPress={enviar} cargando={cargando}/><Pressable onPress={() => navigation.navigate('Registro')}><Text style={styles.link}>¿No tienes cuenta? Regístrate</Text></Pressable></ScrollView>;
}
const styles = StyleSheet.create({ page: { flexGrow: 1, justifyContent: 'center', padding: 26, gap: 18, backgroundColor: colores.fondo }, kicker: { fontSize: 12, fontWeight: '800', letterSpacing: 1.5, color: colores.verde }, titulo: { fontSize: 32, fontWeight: '800', color: colores.texto }, sub: { fontSize: 15, color: colores.secundario, marginTop: -10, marginBottom: 14 }, link: { textAlign: 'center', fontSize: 14, color: colores.azul, fontWeight: '600', padding: 10 } });
